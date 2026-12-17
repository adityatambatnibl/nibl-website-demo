'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import DgbbDrawing from './DgbbDrawing';

const DgbbModel3D = dynamic(() => import('./DgbbModel3D'), { ssr: false });

const num = (v) => {
  const n = parseFloat(String(v ?? '').replace(/,/g, ''));
  return Number.isFinite(n) ? n : NaN;
};

// Size popup for deep groove ball bearings: dimensioned drawing, or a 3D model built to this size.
export default function DgbbModalViews({ row, unit }) {
  const [view, setView] = useState('drawing');
  const [variant, setVariant] = useState('open');
  const d = num(row.d), D = num(row.D), B = num(row.B), r = num(row.r);
  const variants = [
    { key: 'open', label: 'Open', code: row.open },
    { key: 'zz', label: 'ZZ', code: row.zz },
    { key: '2rs', label: '2RS', code: row.rs },
  ].filter((v) => v.code && v.code !== '-');

  return (
    <div className="bt-dim-schematic-box">
      <div className="dg-viewtabs" role="tablist" aria-label="View">
        <button type="button" className={view === 'drawing' ? 'on' : ''} onClick={() => setView('drawing')}>Drawing with dimensions</button>
        <button type="button" className={view === '3d' ? 'on' : ''} onClick={() => setView('3d')}>3D model</button>
      </div>
      {view === 'drawing' ? (
        <DgbbDrawing d={d} D={D} B={B} r={r} designations={{ open: row.open, zz: row.zz, rs: row.rs }} unit={unit} />
      ) : (
        <div style={{ padding: '6px 12px 10px' }}>
          <div className="dg-variants" role="group" aria-label="Design">
            {variants.map((v) => (
              <button key={v.key} type="button" className={`dg-variant ${variant === v.key ? 'on' : ''}`} onClick={() => setVariant(v.key)}>
                {v.label} <span className="mono">{v.code}</span>
              </button>
            ))}
          </div>
          <DgbbModel3D d={d} D={D} B={B} variant={variant} />
          <p className="dg-note">Built to the size of this bearing: d {d} × D {D} × B {B} mm.</p>
        </div>
      )}
    </div>
  );
}
