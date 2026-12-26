'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import CrbModalViews from './CrbModalViews';
import SpecSheet, { hasSpec } from './SpecSheet';
import { rowTypes, typeMatches, typeDrawing, type3dVariant } from './typeViews';

const Bearing3DModel = dynamic(() => import('./Bearing3DModel'), { ssr: false });

// Design cards. A card with `type3d` opens a popup with only that bearing type:
// its catalogue drawing and a cut-open 3D model.
// Every catalogue size made in one bearing type (e.g. all NU bearings), grouped by series.
function typeSizes(catalogue, type, slug) {
  if (!catalogue) return [];
  const groups = catalogue.groups.length > 1 ? catalogue.groups.filter((g) => !/^all/i.test(g.id)) : catalogue.groups;
  return groups.map((g) => {
    const cols = g.columns.filter((c) => c.role !== 'designation' && !c.modalOnly && !c.hidden);
    const rows = g.rows.map((row) => ({ row, t: rowTypes(slug, row).find((x) => typeMatches(type, x.type)) })).filter((x) => x.t);
    return { id: g.id, label: g.label, cols, rows };
  }).filter((g) => g.rows.length);
}

export default function DesignCards({ designs, cols, slug, catalogue }) {
  const [open, setOpen] = useState(null);
  const [view, setView] = useState('3d');
  const [pick, setPick] = useState(null); // selected size inside the popup
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setOpen(null); };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [open]);

  return (
    <>
      <div className="pd-designs" style={{ '--cols': cols }}>
        {designs.map((x) => {
          const inner = (
            <>
              {x.image && <img className="pd-design-img" src={x.image} alt={x.name} loading="lazy" />}
              <h3>{x.name}</h3>
              <div className="pd-code mono">{x.code}</div>
              <p>{x.text}</p>
              {x.type3d && <span className="pd-design-open">View drawing &amp; 3D →</span>}
            </>
          );
          return x.type3d ? (
            <button type="button" className="pd-design pd-design--btn" key={x.name} onClick={() => { setView(catalogue ? 'sizes' : '3d'); setPick(null); setOpen(x); }}>{inner}</button>
          ) : (
            <div className="pd-design" key={x.name}>{inner}</div>
          );
        })}
      </div>

      {open && (
        <div className="bt-dim-modal-backdrop" role="dialog" aria-modal="true" aria-label={open.name} onClick={(e) => { if (e.target === e.currentTarget) setOpen(null); }}>
          <div className="bt-dim-modal design-modal">
            <div className="bt-dim-modal-head">
              <div>
                <h3 style={{ fontSize: 24, margin: '2px 0', color: 'var(--ink)' }}>{open.name}</h3>
                <span style={{ fontSize: 13, color: 'var(--red)', fontFamily: 'var(--font-mono), monospace' }}>{open.code}</span>
              </div>
              <button type="button" className="bt-dim-modal-close" onClick={() => setOpen(null)} aria-label="Close">✕</button>
            </div>
            <div className="bt-dim-modal-body">
              <p style={{ color: 'var(--ink2)', margin: '0 0 14px' }}>{open.text}</p>
              {pick ? (
                <div>
                  <button type="button" className="btn-line" style={{ marginBottom: 12 }} onClick={() => setPick(null)}>← All {open.short || open.name.replace(/ type.*/, '')} sizes</button>
                  <h4 style={{ fontSize: 20, margin: '0 0 10px' }}>{pick.t.desig} <span style={{ fontSize: 13, color: 'var(--mut)', fontWeight: 500 }}>· {pick.label}</span></h4>
                  {hasSpec(slug)
                    ? <SpecSheet key={pick.t.desig} slug={slug} row={pick.row} types={[pick.t]} />
                    : <CrbModalViews key={pick.t.desig} slug={slug} row={pick.row} types={[pick.t]} />}
                  {!hasSpec(slug) && <div className="type-spec">
                    {pick.cols.map((c) => (pick.row[c.key] && pick.row[c.key] !== '-') ? (
                      <div key={c.key}><span>{c.label}</span><b>{pick.row[c.key]}{c.unit && c.unit !== 'rpm' ? ` ${c.unit}` : ''}</b></div>
                    ) : null)}
                  </div>}
                  <a className="btn" style={{ marginTop: 14 }} href={`/contact/?product=${encodeURIComponent(pick.t.desig)}`}>Quote {pick.t.desig} →</a>
                </div>
              ) : (
              <div className="bt-dim-schematic-box">
                <div className="dg-viewtabs" role="tablist" aria-label="View">
                  {catalogue && <button type="button" className={view === 'sizes' ? 'on' : ''} onClick={() => setView('sizes')}>Sizes</button>}
                  <button type="button" className={view === '3d' ? 'on' : ''} onClick={() => setView('3d')}>3D model</button>
                  <button type="button" className={view === 'drawing' ? 'on' : ''} onClick={() => setView('drawing')}>Catalogue drawing</button>
                </div>
                {view === 'sizes' ? (
                  <div className="type-table-wrap">
                    {(() => {
                      const groups = typeSizes(catalogue, open.type3d, slug);
                      if (!groups.length) return <p style={{ padding: 16, color: 'var(--mut)' }}>No standard sizes listed for this type in the catalogue.</p>;
                      return groups.map((g) => (
                        <div key={g.id} className="type-group">
                          <div className="type-group-head">{g.label} <span>{g.rows.length} {g.rows.length === 1 ? "size" : "sizes"}</span></div>
                          <div className="type-scroll">
                            <table className="bt-table type-table">
                              <thead><tr><th className="is-desig">{open.short || open.name.replace(/ type.*/, '')}</th>{g.cols.map((c) => <th key={c.key} className="is-num">{c.label}{c.unit && c.showUnit !== false ? <small> {c.unit}</small> : null}</th>)}</tr></thead>
                              <tbody>
                                {g.rows.map(({ row, t }, i) => (
                                  <tr key={i} className="bt-data-row" onClick={() => setPick({ row, t, cols: g.cols, label: g.label })} title="Click for drawing and 3D model">
                                    <td className="is-desig"><b>{t.desig}</b></td>
                                    {g.cols.map((c) => <td key={c.key} className="is-num">{row[c.key] ?? ''}</td>)}
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      ));
                    })()}
                  </div>
                ) : view === '3d' ? (
                  <div style={{ padding: '6px 12px 10px' }}>
                    <Bearing3DModel key={open.type3d} type={slug} variant={type3dVariant(slug, open.type3d)} cutaway={slug !== 'needle-sets' && slug !== 'bottom-roller'} />
                  </div>
                ) : (
                  <div className="crb-draw-grid n1"><figure className="crb-draw"><img src={typeDrawing(slug, open.type3d)} alt={`${open.name} drawing`} /></figure></div>
                )}
              </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
