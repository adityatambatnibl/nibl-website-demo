'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import SpecSheet from './SpecSheet';
import { housedOptions } from './housedModel';

const Bearing3DModel = dynamic(() => import('./Bearing3DModel'), { ssr: false });

const desigOf = (row) => row.q || row.c0 || '';

// Housed-unit series cards. A card opens that unit: its 3D model on top (built to the selected
// size), every catalogue size below, and the drawing and dimensions of the selected size.
export default function HousedSeries({ series, catalogue }) {
  const groups = catalogue?.groups || [];
  const [open, setOpen] = useState(null); // { x, group }
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setOpen(null); };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [open]);

  const group = open?.group;
  const row = group?.rows[idx];
  const model = row ? housedOptions(group, row, groups) : null;
  // picker columns only (the full dimensions of the chosen size are shown once, below)
  const allCols = group ? group.columns.filter((c) => !c.hidden && c.key !== 'bore_num') : [];
  const textCols = allCols.filter((c) => !c.unit && !/^unit$/i.test(c.label) && group.rows.some((r) => r[c.key] !== group.rows[0][c.key]));
  const cols = [...textCols, ...allCols.filter((c) => c.unit === 'mm').slice(0, 3)];

  return (
    <>
      <div className="pd-series">
        {series.map((x) => {
          const g = groups.find((gr) => gr.id === x.code.toLowerCase());
          const inner = (
            <>
              <img src={x.image} alt={`${x.code} ${x.name}`} loading="lazy" />
              <h3><span className="mono pd-code">{x.code}</span></h3>
              <strong>{x.name}</strong>
              <p>{x.text}</p>
              {g && <span className="pd-design-open">{g.rows.length} sizes · 3D →</span>}
            </>
          );
          return g ? (
            <button type="button" className="pd-series-card pd-series-card--btn" key={x.code} onClick={() => { setIdx(0); setOpen({ x, group: g }); }}>{inner}</button>
          ) : (
            <div className="pd-series-card" key={x.code}>{inner}</div>
          );
        })}
      </div>

      {open && (
        <div className="bt-dim-modal-backdrop" role="dialog" aria-modal="true" aria-label={`${open.x.code} ${open.x.name}`} onClick={(e) => { if (e.target === e.currentTarget) setOpen(null); }}>
          <div className="bt-dim-modal design-modal">
            <div className="bt-dim-modal-head">
              <div>
                <h3 style={{ fontSize: 24, margin: '2px 0', color: 'var(--ink)' }}>{open.x.code} · {open.x.name}</h3>
                <span style={{ fontSize: 13, color: 'var(--red)', fontFamily: 'var(--font-mono), monospace' }}>{desigOf(row)}</span>
              </div>
              <button type="button" className="bt-dim-modal-close" onClick={() => setOpen(null)} aria-label="Close">✕</button>
            </div>
            <div className="bt-dim-modal-body">
              <div className="bt-dim-schematic-box hu-top3d">
                {model ? (
                  <Bearing3DModel key={idx} type="housed-units" d={model.size.d} D={model.size.D} B={model.size.B} opts={model.opts} />
                ) : <p className="dg-note">No 3D model for this size.</p>}
                <p className="dg-note">3D built to the catalogue sizes of {desigOf(row)}. Housing shape is simplified. Pick another size below.</p>
              </div>

              <div className="type-group">
                <div className="type-group-head">All {open.x.code} sizes <span>{group.rows.length} sizes</span></div>
                <div className="type-scroll hu-list">
                  <table className="bt-table type-table">
                    <thead><tr>{cols.map((c) => <th key={c.key} className="is-num">{c.label}{c.unit ? <small> {c.unit}</small> : null}</th>)}</tr></thead>
                    <tbody>
                      {group.rows.map((r, i) => (
                        <tr key={i} className={`bt-data-row${i === idx ? ' is-selected' : ''}`} onClick={() => setIdx(i)} title="Show this size">
                          {cols.map((c) => <td key={c.key} className="is-num">{r[c.key] ?? ''}</td>)}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {row && (
                <div style={{ marginTop: 14 }}>
                  <SpecSheet key={idx} slug="housed-units" row={row} group={group} groups={groups} desig={desigOf(row)} noModel />
                </div>
              )}
              {row && <a className="btn" style={{ marginTop: 14 }} href={`/contact/?product=${encodeURIComponent(desigOf(row))}`}>Quote {desigOf(row)} →</a>}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
