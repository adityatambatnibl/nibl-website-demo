'use client';

import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { buildBearingAssembly } from './bearing3dGeometry';

function buildHeroEnv(renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const s = new THREE.Scene();
  const mk = (c, w = 16, h = 16) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide }));
    return m;
  };
  const top = mk(0xffffff, 20, 20); top.position.set(0,10,0); top.rotation.x = Math.PI/2; s.add(top);
  const warm = mk(0xfff4ee,14,10); warm.position.set(10,6,8); warm.lookAt(0,0,0); s.add(warm);
  const cool = mk(0xd0e0f8,12,10); cool.position.set(-10,4,6); cool.lookAt(0,0,0); s.add(cool);
  // No red panel — prevents crimson reflection on chrome rings
  const back = mk(0xe8ecf4,10,8); back.position.set(-6,2,-8); back.lookAt(0,0,0); s.add(back);
  const rt = pmrem.fromScene(s, 0.03); pmrem.dispose(); return rt.texture;
}

export default function HeroScene() {
  const ref = useRef(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const el = ref.current; if (!el) return;
    let raf, disposed = false;

    const W = el.clientWidth  || 500;
    const H = el.clientHeight || 500;

    const renderer = new THREE.WebGLRenderer({ antialias:true, alpha:true, powerPreference:'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio||1, 2));
    renderer.setSize(W, H);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.3;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const env = buildHeroEnv(renderer);
    scene.environment = env;

    scene.add(new THREE.AmbientLight(0xf0f4fa, 0.4));
    const key = new THREE.DirectionalLight(0xfff8f0, 1.7); key.position.set(5,9,7); scene.add(key);
    const fill = new THREE.DirectionalLight(0xd0e0f8, 0.8); fill.position.set(-6,3,5); scene.add(fill);
    const top2 = new THREE.DirectionalLight(0xffffff, 0.5); top2.position.set(0,12,0); scene.add(top2);

    const camera = new THREE.PerspectiveCamera(34, W/H, 0.1, 100);
    camera.position.set(0, 0.3, 6.2);

    // Build cylindrical roller — clean chrome, no coloured bands
    const assembly = buildBearingAssembly(THREE, 'cylindrical-roller', { cutaway: false });
    assembly.scale.setScalar(0.9);
    scene.add(assembly);

    // Entry animation state
    let entryT   = 0;   // 0→1 over ~1.5s
    let rotY     = -0.6;
    let rotX     = 0.38;

    // Drag orbit
    let dragging = false, lastX = 0, lastY = 0;
    const dom = renderer.domElement;
    dom.style.cursor = 'grab';
    dom.style.touchAction = 'none';
    const onDown = (e) => { dragging=true; lastX=e.clientX; lastY=e.clientY; dom.style.cursor='grabbing'; if(dom.setPointerCapture) dom.setPointerCapture(e.pointerId); };
    const onMove = (e) => { if(!dragging)return; rotY+=(e.clientX-lastX)*0.012; rotX=Math.max(-1.2,Math.min(1.2,rotX+(e.clientY-lastY)*0.012)); lastX=e.clientX; lastY=e.clientY; };
    const onUp   = () => { dragging=false; dom.style.cursor='grab'; };
    dom.addEventListener('pointerdown',onDown); dom.addEventListener('pointermove',onMove); dom.addEventListener('pointerup',onUp); dom.addEventListener('pointercancel',onUp);

    const onResize = () => {
      if (!el) return;
      const w=el.clientWidth||500, h=el.clientHeight||500;
      renderer.setSize(w,h); camera.aspect=w/h; camera.updateProjectionMatrix();
    };
    window.addEventListener('resize', onResize);
    const ro = typeof ResizeObserver!=='undefined' ? new ResizeObserver(onResize) : null;
    if (ro) ro.observe(el);

    const tick = () => {
      if (disposed) return;
      raf = requestAnimationFrame(tick);

      // Entry: scale + spin in over first 90 frames (~1.5s)
      entryT = Math.min(entryT + 0.011, 1);
      const eased = 1 - Math.pow(1 - entryT, 3); // ease-out cubic
      assembly.scale.setScalar(eased * 0.9);

      // Auto slow spin
      if (!dragging) rotY += 0.004;
      assembly.rotation.x = rotX;
      assembly.rotation.y = entryT < 1 ? rotY + (1 - eased) * Math.PI * 1.5 : rotY;

      renderer.render(scene, camera);
      if (!loaded && entryT > 0.3) setLoaded(true);
    };
    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      if (ro) ro.disconnect();
      dom.removeEventListener('pointerdown',onDown); dom.removeEventListener('pointermove',onMove);
      dom.removeEventListener('pointerup',onUp); dom.removeEventListener('pointercancel',onUp);
      env.dispose(); renderer.dispose();
    };
  }, []);

  return (
    <div className="hero-scene-wrap">
      <div ref={ref} className="hero-scene-canvas" aria-hidden="true" />
      {loaded && <span className="hero-scene-hint">Drag to rotate</span>}
    </div>
  );
}
