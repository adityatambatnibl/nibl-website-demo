'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import { rowTypes, typeDrawing, TYPE_LABEL } from './typeViews';

const Bearing3DModel = dynamic(() => import('./Bearing3DModel'), { ssr: false });

const num = (v) => { const x = parseFloat(String(v ?? '').replace(/,/g, '')); return Number.isFinite(x) && x > 0 ? x : null; };

// kept for older imports
export const crbTypes = (row) => rowTypes('cylindrical-roller', row);
export { TYPE_LABEL };

// Popup for a table row: only the drawings of the types this size is made in, and a cut-open
// 3D model of each type built to the row's size.
export default function CrbModalViews({ row, types, slug = 'cylindrical-roller' }) {
  const [view, setView] = useState('drawing');
  const [active, setActive] = useState(types[0]?.type);
  const d = num(row.d), D = num(row.D), B = num(row.B);
  const has3d = d && D && B && D > d;
  const label = (t) => (slug === 'cylindrical-roller' ? TYPE_LABEL[t] || t : TYPE_LABEL[t] || t);
  return (
    <div className="bt-dim-schematic-box">
      <div className="dg-viewtabs" role="tablist" aria-label="View">
        <button type="button" className={view === 'drawing' ? 'on' : ''} onClick={() => setView('drawing')}>Catalogue drawing</button>
        {has3d && <button type="button" className={view === '3d' ? 'on' : ''} onClick={() => setView('3d')}>3D model</button>}
      </div>
      {view === 'drawing' ? (
        <div className={`crb-draw-grid n${types.length}`}>
          {types.map((t) => (
            <figure key={t.type} className="crb-draw">
              <img src={typeDrawing(slug, t.type)} alt={`${label(t.type)} drawing`} />
              <figcaption>{t.desig}</figcaption>
            </figure>
          ))}
        </div>
      ) : (
        <div style={{ padding: '6px 12px 10px' }}>
          {types.length > 1 && (
            <div className="dg-variants" role="group" aria-label="Bearing type">
              {types.map((t) => (
                <button key={t.type} type="button" className={`dg-variant${active === t.type ? ' on' : ''}`} onClick={() => setActive(t.type)}>{label(t.type)}</button>
              ))}
            </div>
          )}
          <Bearing3DModel key={active} type={slug} variant={active} d={d} D={D} B={B} cutaway />
          <p className="dg-note">{types.find((t) => t.type === active)?.desig} · cut open · built to {d} × {D} × {B} mm.</p>
        </div>
      )}
    </div>
  );
}
