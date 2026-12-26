'use client';

import { useEffect, useRef, useState } from 'react';
import { buildBearing, buildCutaway, makeMaterials, VIEW } from './bearingModels3d';

// Interactive steel 3D model for any NIBL bearing family.
// Drag to rotate, scroll / pinch to zoom. Rebuilt when the type, size or design changes.
export default function Bearing3DModel({ type = 'deep-groove-ball', d, D, B, variant = 'open', autoRotate = true, cutaway = false, opts = null }) {
  const optsKey = opts ? JSON.stringify(opts) : '';
  const mountRef = useRef(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let disposed = false;
    let cleanup = () => {};
    setReady(false);

    (async () => {
      const THREE = await import('three');
      const { OrbitControls } = await import('three/examples/jsm/controls/OrbitControls.js');
      const { RoomEnvironment } = await import('three/examples/jsm/environments/RoomEnvironment.js');
      const el = mountRef.current;
      if (!el || disposed) return;

      let renderer;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      } catch (e) {
        setFailed(true);
        return;
      }
      const w = el.clientWidth || 400;
      const h = el.clientHeight || 400;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(w, h);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.0;
      el.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const pmrem = new THREE.PMREMGenerator(renderer);
      scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.03).texture;

      const M = makeMaterials(THREE);
      const size = {};
      if (Number.isFinite(+d) && +d > 0) size.d = +d;
      if (Number.isFinite(+D) && +D > 0) size.D = +D;
      if (Number.isFinite(+B) && +B > 0) size.B = +B;
      const bearing = cutaway ? buildCutaway(THREE, M, type, { variant, ...(opts || {}) }, size) : buildBearing(THREE, M, type, size, { variant, ...(opts || {}) });
      if (!bearing) { setFailed(true); return; }

      // stand the bearing up, slightly turned like a product photo
      bearing.rotation.x = Math.PI / 2;
      const holder = new THREE.Group();
      holder.add(bearing);
      const [vy, vx] = cutaway ? [-0.8, 0.28] : VIEW[type] || [-0.55, 0.12];
      holder.rotation.y = vy;
      holder.rotation.x = vx;
      scene.add(holder);
      holder.updateMatrixWorld(true);
      const box = new THREE.Box3().setFromObject(holder);
      const centre = box.getCenter(new THREE.Vector3());
      holder.position.sub(centre);
      const radius = box.getBoundingSphere(new THREE.Sphere()).radius;

      const key = new THREE.DirectionalLight(0xffffff, 1.2); key.position.set(radius, radius * 1.3, radius * 1.6); scene.add(key);
      const rim = new THREE.DirectionalLight(0xffffff, 0.6); rim.position.set(-radius * 1.3, radius * 0.5, -radius); scene.add(rim);

      // near/far kept tight round the model: a 0.1 near plane wastes depth precision and makes close
      // surfaces flicker (z-fighting). Closest zoom is dist*0.5, so nothing comes nearer than ~0.6 radius.
      const dist = (radius / Math.sin(THREE.MathUtils.degToRad(16))) * 0.92;
      const camera = new THREE.PerspectiveCamera(32, w / h, radius * 0.25, dist * 2 + radius * 3);
      camera.position.set(0, radius * 0.25, dist);
      const controls = new OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.dampingFactor = 0.08;
      controls.enablePan = false;
      controls.minDistance = dist * 0.5;
      controls.maxDistance = dist * 2;
      controls.autoRotate = autoRotate && !cutaway;
      controls.autoRotateSpeed = 1.4;
      controls.addEventListener('start', () => { controls.autoRotate = false; });

      let raf;
      const tick = () => {
        controls.update();
        renderer.render(scene, camera);
        raf = requestAnimationFrame(tick);
      };
      tick();
      setReady(true);
      window.__bearing3d = (window.__bearing3d || 0) + 1;
      window.__dgbb3d = true;

      const onResize = () => {
        const W = el.clientWidth, H = el.clientHeight;
        if (!W || !H) return;
        renderer.setSize(W, H);
        camera.aspect = W / H;
        camera.updateProjectionMatrix();
      };
      window.addEventListener('resize', onResize);
      const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(onResize) : null;
      if (ro) ro.observe(el);

      cleanup = () => {
        cancelAnimationFrame(raf);
        window.removeEventListener('resize', onResize);
        if (ro) ro.disconnect();
        controls.dispose();
        renderer.dispose();
        pmrem.dispose();
        if (renderer.domElement.parentNode) renderer.domElement.parentNode.removeChild(renderer.domElement);
      };
    })().catch(() => setFailed(true));

    return () => {
      disposed = true;
      cleanup();
    };
  }, [type, d, D, B, variant, autoRotate, cutaway, optsKey]);

  return (
    <div className="dg3d">
      <div ref={mountRef} className="dg3d-stage" />
      {!ready && !failed && <div className="dg3d-msg">Loading 3D model…</div>}
      {failed && <div className="dg3d-msg">3D view is not supported on this device.</div>}
      {ready && <div className="dg3d-hint">Drag to rotate · scroll to zoom</div>}
    </div>
  );
}
