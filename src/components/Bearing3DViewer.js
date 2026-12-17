'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import * as THREE from 'three';
import { buildBearingAssembly } from './bearing3dGeometry';

/* ─────────────────────────────────────────────────────────────
   Studio environment — multi-panel softbox, no network requests
   ───────────────────────────────────────────────────────────── */
function createStudioEnv(renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const s     = new THREE.Scene();
  const mk    = (c, w = 16, h = 16) => {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide })
    );
    return m;
  };

  const top = mk(0xffffff, 20, 20);
  top.position.set(0, 10, 0);
  top.rotation.x = Math.PI / 2;
  s.add(top);

  const warm = mk(0xfff8f0, 14, 11);
  warm.position.set(10, 6, 9);
  warm.lookAt(0, 0, 0);
  s.add(warm);

  const cool = mk(0xd0e2f8, 13, 11);
  cool.position.set(-10, 4, 7);
  cool.lookAt(0, 0, 0);
  s.add(cool);

  const rim = mk(0xe4eaf4, 13, 9);
  rim.position.set(-8, 3, -9);
  rim.lookAt(0, 0, 0);
  s.add(rim);

  // No red panel — prevents crimson reflection on chrome
  const neutral = mk(0xe4eaf4, 8, 6);
  neutral.position.set(-5, -4, 6);
  neutral.lookAt(0, 0, 0);
  s.add(neutral);

  const floor = mk(0xaab2bc, 32, 32);
  floor.position.set(0, -8, 0);
  floor.rotation.x = -Math.PI / 2;
  s.add(floor);

  const rt = pmrem.fromScene(s, 0.03);
  pmrem.dispose();
  return rt.texture;
}

/* ─────────────────────────────────────────────────────────────
   Spring easing utility
   ───────────────────────────────────────────────────────────── */
function spring(current, target, velocity, stiffness = 0.14, damping = 0.72) {
  const force = (target - current) * stiffness;
  const newVel = (velocity + force) * damping;
  return { value: current + newVel, velocity: newVel };
}

/* ─────────────────────────────────────────────────────────────
   Orbit particle ring (subtle dust motes that orbit the bearing)
   ───────────────────────────────────────────────────────────── */
function createOrbitParticles(THREE) {
  const count = 80;
  const positions = new Float32Array(count * 3);
  const speeds    = new Float32Array(count);
  const radii     = new Float32Array(count);
  const heights   = new Float32Array(count);

  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2;
    const r = 2.2 + (Math.random() - 0.5) * 1.2;
    radii[i]   = r;
    heights[i] = (Math.random() - 0.5) * 1.4;
    speeds[i]  = 0.004 + Math.random() * 0.006;
    positions[i * 3]     = Math.cos(a) * r;
    positions[i * 3 + 1] = heights[i];
    positions[i * 3 + 2] = Math.sin(a) * r;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const mat = new THREE.PointsMaterial({
    color: 0xc8d4e4,
    size: 0.038,
    transparent: true,
    opacity: 0.55,
    sizeAttenuation: true,
    depthWrite: false,
  });
  const pts = new THREE.Points(geo, mat);
  pts.userData.speeds = speeds;
  pts.userData.radii  = radii;
  pts.userData.heights = heights;
  pts.userData.angles = new Float32Array(count).map((_, i) => (i / count) * Math.PI * 2);
  return pts;
}

function tickOrbitParticles(pts, explodeFraction) {
  const pos     = pts.geometry.attributes.position;
  const speeds  = pts.userData.speeds;
  const radii   = pts.userData.radii;
  const heights = pts.userData.heights;
  const angles  = pts.userData.angles;
  for (let i = 0; i < speeds.length; i++) {
    angles[i] += speeds[i] * (1 + explodeFraction * 0.6);
    const r = radii[i] * (1 + explodeFraction * 0.5);
    pos.setXYZ(i, Math.cos(angles[i]) * r, heights[i], Math.sin(angles[i]) * r);
  }
  pos.needsUpdate = true;
  pts.material.opacity = 0.3 + explodeFraction * 0.35;
}

/* ─────────────────────────────────────────────────────────────
   Main component
   ───────────────────────────────────────────────────────────── */
export default function Bearing3DViewer({
  slug,
  name,
  height     = 400,
  compact    = false,
  showPhotoToggle = false,
  photoSrc   = null,
}) {
  const mountRef  = useRef(null);
  const stateRef  = useRef({
    mode:        'solid',
    autoSpin:    true,
    rotX:        0.42,
    rotY:       -0.58,
    explode:     0,
    explodeVel:  0,
    entryAngle:  Math.PI * 1.6, // spins in from this angle on mount
    entryScale:  0.0,            // scales up from 0
    entryScaleVel: 0,
  });

  const [mode,      setMode]      = useState('solid');
  const [autoSpin,  setAutoSpin]  = useState(true);
  const [showPhoto, setShowPhoto] = useState(false);
  const [ready,     setReady]     = useState(false);

  // Keep stateRef in sync
  useEffect(() => { stateRef.current.mode     = mode;     }, [mode]);
  useEffect(() => { stateRef.current.autoSpin = autoSpin; }, [autoSpin]);

  // Switch mode without resetting camera
  const switchMode = useCallback((id) => {
    setShowPhoto(false);
    setMode(id);
  }, []);

  useEffect(() => {
    if (showPhoto) return undefined;
    const container = mountRef.current;
    if (!container) return undefined;

    const W = container.clientWidth  || 460;
    const H = container.clientHeight || height;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(W, H);
    renderer.toneMapping        = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.28;
    renderer.shadowMap.enabled  = true;
    renderer.shadowMap.type     = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace   = THREE.SRGBColorSpace;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene  = new THREE.Scene();
    const envTex = createStudioEnv(renderer);
    scene.environment = envTex;

    // Lights
    scene.add(new THREE.AmbientLight(0xf0f4fa, 0.42));
    const key = new THREE.DirectionalLight(0xfff8f0, 1.65);
    key.position.set(5, 9, 7);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.camera.left = key.shadow.camera.bottom = -4;
    key.shadow.camera.right = key.shadow.camera.top  =  4;
    key.shadow.bias   = -0.001;
    key.shadow.radius = 4;
    scene.add(key);
    const fill = new THREE.DirectionalLight(0xd0e4f8, 0.75);
    fill.position.set(-6, 3, 5);
    scene.add(fill);
    const topL = new THREE.DirectionalLight(0xffffff, 0.52);
    topL.position.set(0, 12, 0);
    scene.add(topL);

    // Subtle ground plane
    const groundGeo = new THREE.PlaneGeometry(10, 10);
    const groundMat = new THREE.MeshStandardMaterial({
      color: 0xc8d0d8, metalness: 0.2, roughness: 0.75,
      transparent: true, opacity: 0.28,
    });
    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -2.2;
    ground.receiveShadow = true;
    scene.add(ground);

    // Orbit particles
    const particles = createOrbitParticles(THREE);
    scene.add(particles);

    // Assembly holder
    let currentSlug    = slug;
    let currentCutaway = false;
    let assembly       = buildBearingAssembly(THREE, slug, { cutaway: false });
    scene.add(assembly);

    // Reset entry animation on mount
    stateRef.current.entryAngle   = Math.PI * 1.5;
    stateRef.current.entryScale   = 0.0;
    stateRef.current.entryScaleVel = 0;

    const camera = new THREE.PerspectiveCamera(34, W / H, 0.1, 100);
    camera.position.set(0, 0.35, 6.4);

    // ── Pointer orbit ────────────────────────────────────────
    let dragging = false, lastX = 0, lastY = 0;
    const dom = renderer.domElement;
    dom.style.cursor = 'grab';
    dom.style.touchAction = 'none';

    const onDown = (e) => {
      dragging = true;
      lastX = e.clientX; lastY = e.clientY;
      dom.style.cursor = 'grabbing';
      stateRef.current.autoSpin = false;
      setAutoSpin(false);
      if (dom.setPointerCapture) dom.setPointerCapture(e.pointerId);
    };
    const onMove = (e) => {
      if (!dragging) return;
      const dx = e.clientX - lastX, dy = e.clientY - lastY;
      lastX = e.clientX; lastY = e.clientY;
      stateRef.current.rotY += dx * 0.012;
      stateRef.current.rotX  = Math.max(-1.3, Math.min(1.3, stateRef.current.rotX + dy * 0.012));
    };
    const onUp = () => { dragging = false; dom.style.cursor = 'grab'; };
    dom.addEventListener('pointerdown', onDown);
    dom.addEventListener('pointermove', onMove);
    dom.addEventListener('pointerup',   onUp);
    dom.addEventListener('pointercancel', onUp);

    // ── Resize ───────────────────────────────────────────────
    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 460;
      const ch = container.clientHeight || height;
      camera.aspect = w / ch;
      camera.updateProjectionMatrix();
      renderer.setSize(w, ch);
    };
    window.addEventListener('resize', onResize);
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(onResize) : null;
    if (ro) ro.observe(container);

    // ── Animation loop ───────────────────────────────────────
    let rafId = 0;
    const tick = () => {
      rafId = requestAnimationFrame(tick);
      const st = stateRef.current;

      // Rebuild if slug/cutaway changed
      const wantCut = st.mode === 'cutaway';
      if (currentSlug !== slug || wantCut !== currentCutaway) {
        scene.remove(assembly);
        assembly = buildBearingAssembly(THREE, slug, { cutaway: wantCut });
        // Restart entry animation on rebuild
        st.entryAngle    = Math.PI * 1.5;
        st.entryScale    = 0.0;
        st.entryScaleVel = 0;
        scene.add(assembly);
        currentCutaway = wantCut;
        currentSlug    = slug;
      }

      // ── Entry animation (spin + scale in) ───────────────
      if (st.entryScale < 0.999) {
        const r = spring(st.entryScale, 1.0, st.entryScaleVel, 0.09, 0.78);
        st.entryScale    = r.value;
        st.entryScaleVel = r.velocity;
        st.entryAngle   -= 0.045;              // initial spin-in
        assembly.scale.setScalar(Math.max(0, st.entryScale));
      } else {
        st.entryScale = 1;
        assembly.scale.setScalar(1);
      }

      // ── Spring-physics explode ───────────────────────────
      const targetExplode = st.mode === 'exploded' ? 1 : 0;
      const ex = spring(st.explode, targetExplode, st.explodeVel, 0.055, 0.80);
      st.explode    = ex.value;
      st.explodeVel = ex.velocity;

      // Apply explode offsets to every tagged part
      assembly.traverse((child) => {
        if (child.userData.basePos && child.userData.explodeOffset) {
          const [ox, oy, oz] = child.userData.explodeOffset;
          const e = st.explode;
          child.position.set(
            child.userData.basePos.x + ox * e,
            child.userData.basePos.y + oy * e,
            child.userData.basePos.z + oz * e
          );
        }
      });

      // ── Auto-spin ────────────────────────────────────────
      if (st.autoSpin && !dragging) st.rotY += 0.006;

      // ── Entry spin-in correction ─────────────────────────
      const displayRotY = st.entryScale < 0.999
        ? st.entryAngle + st.rotY
        : st.rotY;

      assembly.rotation.x = st.rotX;
      assembly.rotation.y = displayRotY;

      // ── Particle update ──────────────────────────────────
      tickOrbitParticles(particles, st.explode);

      renderer.render(scene, camera);
    };
    tick();
    setReady(true);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      if (ro) ro.disconnect();
      dom.removeEventListener('pointerdown', onDown);
      dom.removeEventListener('pointermove', onMove);
      dom.removeEventListener('pointerup',   onUp);
      dom.removeEventListener('pointercancel', onUp);
      groundGeo.dispose();
      groundMat.dispose();
      envTex.dispose();
      renderer.dispose();
    };
  }, [slug, height, showPhoto]);

  return (
    <div className={`b3d-card${compact ? ' is-compact' : ''}`}>
      {/* ── Viewport ── */}
      <div className="b3d-stage" style={{ height }}>
        {showPhoto && photoSrc ? (
          <div className="b3d-photo"><img src={photoSrc} alt={name} /></div>
        ) : (
          <div ref={mountRef} className="b3d-canvas"
            aria-label={`Interactive 3D model of ${name}`}
          />
        )}

        <div className="b3d-top-badges">
          <span className="b3d-badge-3d">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
              <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
            </svg>
            Interactive 3D
          </span>
          {!showPhoto && ready && (
            <span className="b3d-hint">Drag · scroll</span>
          )}
        </div>
      </div>

      {/* ── Controls ── */}
      <div className="b3d-controls">
        <div className="b3d-modes" role="group" aria-label="3D view mode">
          {[
            ['solid',   'Assembled',  '◎'],
            ['cutaway', 'Cutaway',    '◑'],
            ['exploded','Exploded',   '✦'],
          ].map(([id, label, icon]) => (
            <button key={id} type="button"
              className={`b3d-btn${!showPhoto && mode === id ? ' on' : ''}`}
              onClick={() => switchMode(id)}
              title={label}
            >
              <span className="b3d-btn-icon" aria-hidden="true">{icon}</span>
              <span>{label}</span>
            </button>
          ))}
        </div>

        <div className="b3d-actions">
          {!showPhoto && (
            <button type="button"
              className={`b3d-btn b3d-spin-btn${autoSpin ? ' on' : ''}`}
              onClick={() => setAutoSpin((v) => !v)}
              title={autoSpin ? 'Pause rotation' : 'Resume rotation'}
            >
              {autoSpin ? '⏸ Spinning' : '▶ Spin'}
            </button>
          )}
          {showPhotoToggle && photoSrc && (
            <button type="button"
              className={`b3d-btn${showPhoto ? ' on' : ''}`}
              onClick={() => setShowPhoto((v) => !v)}
            >
              {showPhoto ? '3D Model' : 'Photo'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
