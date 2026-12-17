'use client';

import { useState } from 'react';

/*
  Deep Groove Ball Bearing — dimensioned cross-section drawing.
  Matches the reference style: hatch-filled rings, white balls with
  black outline, cage pockets, red bold dimension labels with white
  drop-shadow (B top, ØD left, Ød right, r corner).

  Three variants shown as tabs: Open | Shield Z | 2-RS.
  When a row has designations (open/zz/rs) those codes appear next to the labels.
*/
export default function DgbbDrawing({ d, D, B, r, designations = {}, unit = 'mm' }) {
  const hasOpen = designations.open && designations.open !== '-';
  const hasZZ   = designations.zz   && designations.zz   !== '-';
  const hasRS   = designations.rs   && designations.rs   !== '-';

  const allVariants = [
    { key: 'open', label: 'Open',      code: designations.open, show: true },
    { key: 'zz',   label: 'Shield Z',  code: designations.zz,   show: true },
    { key: 'rs',   label: '2-RS',      code: designations.rs,   show: true },
  ];
  const [variant, setVariant] = useState('open');

  const fmt = (v) => {
    if (!Number.isFinite(v)) return '—';
    if (unit === 'inch') return (v / 25.4).toFixed(3);
    return String(Math.round(v * 100) / 100);
  };
  const u = unit === 'inch' ? ' in' : ' mm';

  /* ── Canvas & scale ─────────────────────────────────────── */
  const W = 440, H = 400;
  const s = Math.min(220 / D, 100 / B, 10);
  const hw  = B * 0.5 * s;
  const R   = D * 0.5 * s;
  const ri  = d * 0.5 * s;
  const cx  = W / 2;
  const cy  = H * 0.52;

  const sec  = R - ri;
  const rOi  = R  - sec * 0.28;
  const rIo  = ri + sec * 0.28;
  const pm   = (rOi + rIo) * 0.5;
  const br   = Math.min(0.36 * sec, 0.48 * hw);
  const ch   = Math.max(1.5, Math.min((r || 1) * s, 6));

  const xl = cx - hw;
  const xr = cx + hw;
  const yT = (rPx) => cy - rPx;
  const yB = (rPx) => cy + rPx;

  /* ── Paths ─────────────────────────────────────────────── */
  const ringPath = (rTop, rBot) => `
    M ${xl} ${yT(rTop) + ch} Q ${xl} ${yT(rTop)} ${xl+ch} ${yT(rTop)}
    L ${xr-ch} ${yT(rTop)} Q ${xr} ${yT(rTop)} ${xr} ${yT(rTop)+ch}
    L ${xr} ${yT(rBot)-ch} Q ${xr} ${yT(rBot)} ${xr-ch} ${yT(rBot)}
    L ${xl+ch} ${yT(rBot)} Q ${xl} ${yT(rBot)} ${xl} ${yT(rBot)-ch} Z
  `;
  const outerPath = ringPath(R, rOi);
  const innerPath = ringPath(rIo, ri);

  const INK  = '#1b2430';
  const RED  = '#c8102e';
  const HATCH = 'url(#dg-hatch)';
  const ARROW = 'url(#dg-arrow)';
  const dimStyle = {
    fontFamily: "var(--font-mono,'IBM Plex Mono',monospace)",
    fontSize: 13.5, fontWeight: 700,
    fill: RED,
  };
  const dimOutline = { ...dimStyle, fill: 'none', stroke: '#fff', strokeWidth: 5, strokeLinejoin: 'round', paintOrder: 'stroke' };

  /* ── Single half-section ───────────────────────────────── */
  const HalfSection = ({ mirrorY = false }) => {
    const flip = mirrorY ? `translate(0 ${cy * 2}) scale(1 -1)` : undefined;
    return (
      <g transform={flip}>
        {/* outer ring */}
        <path d={outerPath} fill={HATCH} stroke={INK} strokeWidth="1.4" />
        {/* inner ring */}
        <path d={innerPath} fill={HATCH} stroke={INK} strokeWidth="1.4" />
        {/* cage pockets */}
        <rect x={cx-br-5} y={yT(pm)-br*0.42} width={4}   height={br*0.84} rx="1.2" fill="#fff" stroke={INK} strokeWidth="1.1" />
        <rect x={cx+br+1} y={yT(pm)-br*0.42} width={4}   height={br*0.84} rx="1.2" fill="#fff" stroke={INK} strokeWidth="1.1" />
        {/* ball */}
        <circle cx={cx} cy={yT(pm)} r={br} fill="#fff" stroke={INK} strokeWidth="1.4" />

        {/* Shield (Z) */}
        {variant === 'zz' && (
          <>
            <rect x={xl+1}   y={yT(rOi)}   width={3.5} height={(rOi-rIo)*s*0.86} rx="1" fill="#6b7580" stroke={INK} strokeWidth="0.9" />
            <rect x={xr-4.5} y={yT(rOi)}   width={3.5} height={(rOi-rIo)*s*0.86} rx="1" fill="#6b7580" stroke={INK} strokeWidth="0.9" />
          </>
        )}
        {/* Rubber seal (RS) */}
        {variant === 'rs' && (() => {
          const sh = (rOi-rIo)*s;
          const lip = sh * 0.45;
          return (
            <>
              <path d={`M${xl+1} ${yT(rOi)} h4.5 v${lip} l2.5 ${sh-lip} h-7 z`} fill={INK} />
              <path d={`M${xr-1} ${yT(rOi)} h-4.5 v${lip} l-2.5 ${sh-lip} h7 z`} fill={INK} />
            </>
          );
        })()}
      </g>
    );
  };

  /* ── Dimension layout ──────────────────────────────────── */
  const xDrail  = xl - 54;
  const xdRail  = xr + 54;
  const yBrail  = yT(R) - 28;

  return (
    <div className="dg-drawing">
      {/* Variant tabs */}
      <div className="dg-variants" role="tablist" aria-label="Bearing variant">
        {allVariants.map((v) => (
          <button key={v.key} type="button" role="tab"
            aria-selected={variant === v.key}
            className={`dg-variant${variant === v.key ? ' on' : ''}`}
            onClick={() => setVariant(v.key)}>
            {v.label}
            {v.code && v.code !== '-' && <span className="mono"> {v.code}</span>}
          </button>
        ))}
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="dg-svg sch-svg" role="img"
        aria-label={`Section drawing: d ${fmt(d)}, D ${fmt(D)}, B ${fmt(B)}`}>
        <defs>
          <pattern id="dg-hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width="5" height="5" fill="#f3f5f8" />
            <line x1="0" y1="0" x2="0" y2="5" stroke="#8e97a2" strokeWidth="0.9" />
          </pattern>
          <marker id="dg-arrow" viewBox="0 0 10 10" refX="9" refY="5"
            markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0 1 L9 5 L0 9 z" fill={INK} />
          </marker>
        </defs>

        {/* Centreline */}
        <line x1={xDrail-20} y1={cy} x2={xdRail+20} y2={cy}
          stroke={INK} strokeWidth="0.8" strokeDasharray="14 4 2 4" />

        {/* Bore face inner lines */}
        <line x1={xl} y1={yT(ri)} x2={xl} y2={yB(ri)} stroke={INK} strokeWidth="1.1" />
        <line x1={xr} y1={yT(ri)} x2={xr} y2={yB(ri)} stroke={INK} strokeWidth="1.1" />

        {/* Both halves */}
        <HalfSection />
        <HalfSection mirrorY />

        {/* ── B ── */}
        <line x1={xl} y1={yT(R)-6}   x2={xl} y2={yBrail-2} stroke={INK} strokeWidth="0.75" />
        <line x1={xr} y1={yT(R)-6}   x2={xr} y2={yBrail-2} stroke={INK} strokeWidth="0.75" />
        <line x1={xl} y1={yBrail}     x2={xr} y2={yBrail}   stroke={INK} strokeWidth="1.1"
          markerStart={ARROW} markerEnd={ARROW} />
        <text x={cx} y={yBrail-13} textAnchor="middle" style={dimOutline}>B = {fmt(B)}{u}</text>
        <text x={cx} y={yBrail-13} textAnchor="middle" style={dimStyle}>B = {fmt(B)}{u}</text>

        {/* ── ØD ── */}
        <line x1={xl-6}    y1={yT(R)}    x2={xDrail-2} y2={yT(R)}    stroke={INK} strokeWidth="0.75" />
        <line x1={xl-6}    y1={yB(R)}    x2={xDrail-2} y2={yB(R)}    stroke={INK} strokeWidth="0.75" />
        <line x1={xDrail}  y1={yT(R)}    x2={xDrail}   y2={yB(R)}    stroke={INK} strokeWidth="1.1"
          markerStart={ARROW} markerEnd={ARROW} />
        <g transform={`translate(${xDrail-11} ${cy}) rotate(-90)`}>
          <text textAnchor="middle" dy="-2" style={dimOutline}>ØD = {fmt(D)}{u}</text>
          <text textAnchor="middle" dy="-2" style={dimStyle}>ØD = {fmt(D)}{u}</text>
        </g>

        {/* ── Ød ── */}
        <line x1={xr+6}    y1={yT(ri)}   x2={xdRail+2} y2={yT(ri)}   stroke={INK} strokeWidth="0.75" />
        <line x1={xr+6}    y1={yB(ri)}   x2={xdRail+2} y2={yB(ri)}   stroke={INK} strokeWidth="0.75" />
        <line x1={xdRail}  y1={yT(ri)}   x2={xdRail}   y2={yB(ri)}   stroke={INK} strokeWidth="1.1"
          markerStart={ARROW} markerEnd={ARROW} />
        <g transform={`translate(${xdRail+13} ${cy}) rotate(-90)`}>
          <text textAnchor="middle" dy="4" style={dimOutline}>Ød = {fmt(d)}{u}</text>
          <text textAnchor="middle" dy="4" style={dimStyle}>Ød = {fmt(d)}{u}</text>
        </g>

        {/* ── r chamfer labels ── */}
        {Number.isFinite(r) && r > 0 && (
          <>
            <text x={xr+8}  y={yT(R)+14}  style={{ ...dimStyle, fontSize: 12 }}>r = {fmt(r)}</text>
            <text x={xl+5}  y={yT(ri)+16} style={{ ...dimStyle, fontSize: 12 }}>r = {fmt(r)}</text>
          </>
        )}

        {/* Border */}
        <rect x={1} y={1} width={W-2} height={H-2} fill="none"
          stroke={INK} strokeWidth="0.5" opacity="0.18" rx="2" />
      </svg>

      <p className="dg-note">
        Drawn to the proportions of this bearing. Dimensions from the NIBL catalogue
        {unit === 'inch' ? ' (converted to inch)' : ''}.
      </p>
    </div>
  );
}
