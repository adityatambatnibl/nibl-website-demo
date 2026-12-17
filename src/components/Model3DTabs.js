'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';

const Bearing3DModel = dynamic(() => import('./Bearing3DModel'), { ssr: false });

const n = (v) => {
  const x = parseFloat(String(v ?? '').replace(/,/g, ''));
  return Number.isFinite(x) && x > 0 ? x : null;
};

// Size of the selected row for the 3D model, per product family and table.
export function modelSize(slug, groupId, row) {
  switch (slug) {
    case 'angular-contact-ball':
    case 'self-aligning-ball':
    case 'cylindrical-roller':
    case 'spherical-roller':
    case 'bottom-roller':
    case 'cam-follower-yoke':
      return { d: n(row.d), D: n(row.D), B: n(row.B) };
    case 'needle-roller':
      if (groupId === 'nbi') return { d: n(row.Di), D: n(row.De), B: n(row.L) };
      if (groupId === 'nb') return { d: n(row.Ci), D: n(row.De), B: n(row.L) };
      return null;
    case 'full-complement-needle':
      if (groupId === 'na') return { d: n(row.d), D: n(row.D), B: n(row.B) };
      return { d: n(row.Fw), D: n(row.D), B: n(row.C_w) };
    case 'needle-bushes':
      if (groupId === 'im') return null;
      return { d: n(row.Ci), D: n(row.De), B: n(row.L) };
    case 'needle-roller-thrust':
      if (groupId === 'axz') return { d: n(row.d), D: n(row.D), B: n(row.T) };
      return { d: n(row.Dc1), D: n(row.D), B: n(row.B1) ? n(row.B1) * 2.2 : null };
    case 'thrust-plates':
      return { d: n(row.d), D: n(row.d1), B: n(row.h) };
    case 'cam-follower-stud':
      return { d: n(row.d1), D: n(row.D), B: n(row.C) || n(row.B) };
    default:
      return null;
  }
}

// Popup box: catalogue drawing, or a 3D model built to the selected size.
export default function Model3DTabs({ slug, size, drawing }) {
  const [view, setView] = useState('drawing');
  const ok = size && size.d && size.D && size.B && size.D > size.d;
  if (!ok) return drawing;
  return (
    <div className="bt-dim-schematic-box">
      <div className="dg-viewtabs" role="tablist" aria-label="View">
        <button type="button" className={view === 'drawing' ? 'on' : ''} onClick={() => setView('drawing')}>Catalogue drawing</button>
        <button type="button" className={view === '3d' ? 'on' : ''} onClick={() => setView('3d')}>3D model</button>
      </div>
      {view === 'drawing' ? (
        <div className="m3d-drawing">{drawing}</div>
      ) : (
        <div style={{ padding: '6px 12px 10px' }}>
          <Bearing3DModel type={slug} d={size.d} D={size.D} B={size.B} />
          <p className="dg-note">Built to the size of this bearing: {size.d} × {size.D} × {Math.round(size.B * 100) / 100} mm.</p>
        </div>
      )}
    </div>
  );
}
