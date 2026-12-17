'use client';

import { useEffect, useState } from 'react';
import * as THREE from 'three';
import { buildBearingAssembly } from './bearing3dGeometry';

// Per-slug camera angles for best product-photo composition
const ANGLES = {
  'deep-groove-ball':        [0.44, -0.52, 0.0],
  'angular-contact-ball':    [0.42, -0.60, 0.0],
  'self-aligning-ball':      [0.46, -0.55, 0.0],
  magneto:                   [0.40, -0.58, 0.0],
  'cylindrical-roller':      [0.46, -0.50, 0.0],
  'spherical-roller':        [0.44, -0.56, 0.0],
  'taper-roller':            [0.44, -0.50, 0.0],
  'needle-roller':           [0.42, -0.52, 0.0],
  'full-complement-needle':  [0.42, -0.52, 0.0],
  'needle-bushes':           [0.40, -0.56, 0.0],
  'needle-roller-thrust':    [0.72, -0.44, 0.0],
  'thrust-plates':           [0.70, -0.42, 0.0],
  combined:                  [0.44, -0.54, 0.0],
  'needle-sets':             [0.42, -0.52, 0.0],
  'bottom-roller':           [0.44, -0.52, 0.0],
  'cam-follower-stud':       [0.38, -0.50, 0.0],
  'cam-follower-yoke':       [0.42, -0.52, 0.0],
  'housed-units':            [0.36, -0.60, 0.0],
};

// All types use cutaway so internal geometry is always visible
const ALWAYS_CUTAWAY = new Set([
  'deep-groove-ball','angular-contact-ball','self-aligning-ball','magneto',
  'cylindrical-roller','spherical-roller','taper-roller','needle-roller',
  'full-complement-needle','needle-bushes','combined','bottom-roller',
  'cam-follower-yoke','housed-units',
]);

const thumbCache = new Map();
const listeners  = new Map();
const queue      = [];
let   processing = false;
// Version key — bump this whenever lighting/geometry changes to bust the in-memory cache
const CACHE_VERSION = 'v3';

function buildEnv(renderer) {
  const pmrem    = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  const geo      = new THREE.PlaneGeometry(16, 16);
  const mk       = (c) => new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide });

  // Top overhead key – pure white
  const top = new THREE.Mesh(geo, mk(0xffffff));
  top.position.set(0, 10, 0);
  top.rotation.x = Math.PI / 2;
  envScene.add(top);

  // Warm fill from front-right
  const warm = new THREE.Mesh(new THREE.PlaneGeometry(14, 10), mk(0xfff8f0));
  warm.position.set(10, 5, 9);
  warm.lookAt(0, 0, 0);
  envScene.add(warm);

  // Cool fill from left
  const cool = new THREE.Mesh(new THREE.PlaneGeometry(12, 10), mk(0xd4e4f8));
  cool.position.set(-10, 4, 7);
  cool.lookAt(0, 0, 0);
  envScene.add(cool);

  // Rim from behind
  const rim = new THREE.Mesh(new THREE.PlaneGeometry(12, 8), mk(0xe4eaf4));
  rim.position.set(-8, 2, -9);
  rim.lookAt(0, 0, 0);
  envScene.add(rim);

  // Neutral back panel — no red reflection on chrome
  const back = new THREE.Mesh(new THREE.PlaneGeometry(8, 6), mk(0xe4eaf4));
  back.position.set(-5, -4, 6);
  back.lookAt(0, 0, 0);
  envScene.add(back);

  // Floor
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), mk(0xaab2bc));
  floor.position.set(0, -8, 0);
  floor.rotation.x = -Math.PI / 2;
  envScene.add(floor);

  const rt = pmrem.fromScene(envScene, 0.03);
  pmrem.dispose();
  return rt.texture;
}

function pumpQueue() {
  if (processing || queue.length === 0) return;
  processing = true;

  requestAnimationFrame(() => {
    let renderer;
    try {
      const W = 600, H = 450;

      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        preserveDrawingBuffer: true,
        powerPreference: 'high-performance',
      });
      renderer.setPixelRatio(2); // always 2× for crisp thumbnails
      renderer.setSize(W, H);
      renderer.toneMapping        = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.22;
      renderer.outputColorSpace   = THREE.SRGBColorSpace;

      const envTex = buildEnv(renderer);

      const scene = new THREE.Scene();
      scene.environment = envTex;
      // No background — alpha:true gives transparent PNG; card CSS sets the gradient bg
      scene.add(new THREE.AmbientLight(0xf0f4fa, 0.50));

      const key = new THREE.DirectionalLight(0xffffff, 1.60);
      key.position.set(5, 8, 7);
      scene.add(key);

      const fill = new THREE.DirectionalLight(0xd0e4f8, 0.80);
      fill.position.set(-6, 3, 5);
      scene.add(fill);

      const backL = new THREE.DirectionalLight(0xe8ecf4, 0.35);
      backL.position.set(-4, -3, -6);
      scene.add(backL);

      const top2 = new THREE.DirectionalLight(0xffffff, 0.55);
      top2.position.set(0, 12, 0);
      scene.add(top2);

      const camera = new THREE.PerspectiveCamera(34, W / H, 0.1, 100);
      camera.position.set(0, 0.28, 5.80);

      while (queue.length > 0) {
        const slug = queue.shift();
        if (!slug || thumbCache.has(slug)) continue;

        const useCut = ALWAYS_CUTAWAY.has(slug);
        const mesh = buildBearingAssembly(THREE, slug, { cutaway: useCut });

        const [rx, ry, rz] = ANGLES[slug] || [0.42, -0.56, 0.0];
        mesh.rotation.set(rx, ry, rz);

        // Auto-fit: scale so it fills most of the frame
        scene.add(mesh);
        mesh.updateMatrixWorld(true);
        const box    = new THREE.Box3().setFromObject(mesh);
        const sphere = new THREE.Sphere();
        box.getBoundingSphere(sphere);
        const scale  = 2.1 / (sphere.radius || 1);
        mesh.scale.setScalar(scale);
        // Re-centre
        box.setFromObject(mesh);
        const centre = box.getCenter(new THREE.Vector3());
        mesh.position.sub(centre);

        renderer.render(scene, camera);
        const url = renderer.domElement.toDataURL('image/png');
        scene.remove(mesh);

        thumbCache.set(slug, url);
        const cbs = listeners.get(slug);
        if (cbs) { cbs.forEach((fn) => fn(url)); listeners.delete(slug); }
      }

      envTex.dispose();
    } catch (e) {
      // WebGL unavailable — fall through to fallback photo
    } finally {
      if (renderer) renderer.dispose();
      processing = false;
      if (queue.length > 0) pumpQueue(); // drain remaining
    }
  });
}

// Loading skeleton shown while the thumbnail renders
function Skeleton() {
  return (
    <div className="b3d-thumb-skeleton" aria-hidden="true">
      <svg viewBox="0 0 100 100" width="64" height="64">
        <circle cx="50" cy="50" r="40" fill="none" stroke="#d0d6de" strokeWidth="10" />
        <circle cx="50" cy="50" r="20" fill="none" stroke="#c8102e" strokeWidth="6" />
      </svg>
    </div>
  );
}

export default function Bearing3DThumbnail({ slug, alt, fallbackImg }) {
  const [src, setSrc] = useState(() => thumbCache.get(slug) || null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (thumbCache.has(slug)) { setSrc(thumbCache.get(slug)); return; }

    if (!listeners.has(slug)) listeners.set(slug, new Set());
    const cb = (url) => setSrc(url);
    listeners.get(slug).add(cb);
    if (!queue.includes(slug)) queue.push(slug);
    pumpQueue();

    return () => { listeners.get(slug)?.delete(cb); };
  }, [slug]);

  if (src) {
    return (
      <img
        src={src}
        alt={alt}
        className="b3d-thumb-img"
        onError={() => setFailed(true)}
      />
    );
  }

  if (failed && fallbackImg) {
    return <img src={fallbackImg} alt={alt} loading="lazy" className="b3d-thumb-img b3d-thumb-img--photo" />;
  }

  if (fallbackImg) {
    // Show fallback photo immediately while 3D renders in background
    return (
      <>
        <img src={fallbackImg} alt={alt} loading="lazy" className="b3d-thumb-img b3d-thumb-img--photo b3d-thumb-img--fading" />
      </>
    );
  }

  return <Skeleton />;
}
