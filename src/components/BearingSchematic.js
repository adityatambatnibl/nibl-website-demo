'use client';

import { useState } from 'react';

/*
  Universal parametric 2D engineering schematic.
  Renders a cross-section half-view (symmetric about the centreline) with:
    - Hatch-filled steel sections for inner and outer rings
    - Rolling elements (balls / cylinders / needles) in white with black outline
    - Cage pockets indicated schematically
    - Dimension callouts B, ØD, Ød, r in bold red with white drop-shadow
    - Variant tabs for DGBB (Open / Shield Z / 2RS)
  Covers every NIBL product family.
*/

/* ── SVG constants ─────────────────────────────────────────── */
const INK      = '#1b2430';
const RED      = '#c8102e';
const DIM_TXT  = { fontFamily: "var(--font-mono,'IBM Plex Mono',monospace)", fontSize: 13.5, fontWeight: 700 };
const HATCH_ID = 'sch-hatch';
const ARROW_ID = 'sch-arrow';

/* ── Helper: dimension text with white outline ─────────────── */
function DimLabel({ x, y, text, anchor = 'middle', rotate, dy = 0 }) {
  const style = { ...DIM_TXT, fill: RED };
  const outline = { ...DIM_TXT, fill: 'none', stroke: '#fff', strokeWidth: 5, strokeLinejoin: 'round', paintOrder: 'stroke' };
  const content = (
    <>
      <text x={x} y={y + dy} textAnchor={anchor} style={outline}>{text}</text>
      <text x={x} y={y + dy} textAnchor={anchor} style={style}>{text}</text>
    </>
  );
  if (rotate) {
    return <g transform={`translate(${x} ${y}) rotate(${rotate})`}>
      <text x={0} y={0} dy={dy} textAnchor={anchor} style={outline}>{text}</text>
      <text x={0} y={0} dy={dy} textAnchor={anchor} style={style}>{text}</text>
    </g>;
  }
  return <>{content}</>;
}

/* ── Dimension arrow line ──────────────────────────────────── */
function DimLine({ x1, y1, x2, y2, arrows = 'both' }) {
  const ms = arrows === 'both' || arrows === 'start' ? `url(#${ARROW_ID})` : undefined;
  const me = arrows === 'both' || arrows === 'end'   ? `url(#${ARROW_ID})` : undefined;
  return <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={INK} strokeWidth="1.1"
    markerStart={ms} markerEnd={me} />;
}

/* ── Extension line (thin) ─────────────────────────────────── */
function ExtLine({ x1, y1, x2, y2 }) {
  return <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={INK} strokeWidth="0.75" />;
}

/* ── Main schematic builder ────────────────────────────────── */
function SchematicSVG({ slug, d, D, B, r, variant }) {
  /* Canvas */
  const W  = 440;
  const H  = 400;
  const cx = W / 2;

  /* Scale so the bearing fills ~60% of the canvas height */
  const s  = Math.min(220 / D, 100 / B, 10);
  const hw = B * s * 0.5;   // half-width in px
  const R  = D * 0.5 * s;   // outer radius in px
  const ri = d * 0.5 * s;   // bore radius in px

  const cy = H * 0.52;        // vertical centre of bearing

  /* Ring geometry */
  const sec      = R - ri;                        // section thickness
  const wallFrac = 0.28;                          // ring wall as fraction of section
  const rOi      = R  - sec * wallFrac;           // outer ring bore (inner face)
  const rIo      = ri + sec * wallFrac;           // inner ring OD  (outer face)
  const pm       = (rOi + rIo) * 0.5;            // pitch circle radius

  /* Y helpers (top = -Y) */
  const yT = (rPx) => cy - rPx;
  const yB = (rPx) => cy + rPx;

  /* Layout anchors */
  const xl = cx - hw;    // left face
  const xr = cx + hw;   // right face

  /* Dimension rail positions */
  const xDrail  = xl - 54;  // left rail  → D callout
  const xdRail  = xr + 54;  // right rail → d callout
  const yBrail  = yT(R) - 28; // top rail → B callout

  /* Chamfer corner radius (px) */
  const ch = Math.max(1.5, Math.min(r * s, 6));

  /* ── Cross-section profile ──────────────────────────────── */
  /* outer ring top half */
  const outerTop = `
    M ${xl} ${yT(R) + ch}
    Q ${xl} ${yT(R)} ${xl + ch} ${yT(R)}
    L ${xr - ch} ${yT(R)}
    Q ${xr} ${yT(R)} ${xr} ${yT(R) + ch}
    L ${xr} ${yT(rOi) - ch}
    Q ${xr} ${yT(rOi)} ${xr - ch} ${yT(rOi)}
    L ${xl + ch} ${yT(rOi)}
    Q ${xl} ${yT(rOi)} ${xl} ${yT(rOi) - ch}
    Z
  `;
  /* inner ring top half */
  const innerTop = `
    M ${xl} ${yT(rIo) + ch}
    Q ${xl} ${yT(rIo)} ${xl + ch} ${yT(rIo)}
    L ${xr - ch} ${yT(rIo)}
    Q ${xr} ${yT(rIo)} ${xr} ${yT(rIo) + ch}
    L ${xr} ${yT(ri) - ch}
    Q ${xr} ${yT(ri)} ${xr - ch} ${yT(ri)}
    L ${xl + ch} ${yT(ri)}
    Q ${xl} ${yT(ri)} ${xl} ${yT(ri) - ch}
    Z
  `;

  /* ── Rolling elements ───────────────────────────────────── */
  const isBall     = ['deep-groove-ball','angular-contact-ball','self-aligning-ball','magneto','thrust-ball'].includes(slug);
  const isThrust   = ['needle-roller-thrust','thrust-plates'].includes(slug);
  const isStud     = slug === 'cam-follower-stud';
  const isCage     = slug === 'housed-units';

  const br  = isBall ? Math.min(0.36 * sec, 0.48 * hw) : Math.min(0.22 * sec, 0.42 * hw);
  const ey  = yT(pm);  // element Y centre

  /* one element (top half visible) */
  const Element = () => {
    if (isBall) {
      return (
        <>
          <circle cx={cx} cy={ey} r={br} fill="#fff" stroke={INK} strokeWidth="1.4" />
          {/* cage pockets – two vertical bars */}
          <rect x={cx - br - 5} y={ey - br * 0.42} width={4}  height={br * 0.84} rx="1.2" fill="#fff" stroke={INK} strokeWidth="1.1" />
          <rect x={cx + br + 1} y={ey - br * 0.42} width={4}  height={br * 0.84} rx="1.2" fill="#fff" stroke={INK} strokeWidth="1.1" />
        </>
      );
    }
    if (isThrust) {
      /* needle/roller thrust: horizontal cylinder visible face-on */
      const len = hw * 0.72;
      const rr  = Math.min(br * 0.65, 5);
      return (
        <>
          <rect x={cx - len} y={ey - rr} width={len * 2} height={rr * 2} rx={rr} fill="#fff" stroke={INK} strokeWidth="1.4" />
          <rect x={cx - len} y={ey - rr - 4} width={len * 2} height={4} rx="1" fill="url(#sch-hatch)" stroke={INK} strokeWidth="1" /> {/* cage disc */}
        </>
      );
    }
    /* roller / needle — rectangle */
    const rw = br * 0.65;
    const rl = hw * 0.56;
    return (
      <>
        <rect x={cx - rw} y={ey - rl} width={rw * 2} height={rl * 2} rx={Math.max(1, rw * 0.3)} fill="#fff" stroke={INK} strokeWidth="1.4" />
        {/* cage bars */}
        <rect x={cx - br - 4} y={ey - rl * 0.5} width={3.5} height={rl} rx="1" fill="#fff" stroke={INK} strokeWidth="1.1" />
        <rect x={cx + br + 0.5} y={ey - rl * 0.5} width={3.5} height={rl} rx="1" fill="#fff" stroke={INK} strokeWidth="1.1" />
      </>
    );
  };

  /* ── Shield / seal overlay for DGBB ───────────────────── */
  const ShieldOverlay = () => {
    if (variant === 'open' || !['deep-groove-ball'].includes(slug)) return null;
    const sH = (rOi - rIo) * 0.86;
    const sy = yT(rOi);
    if (variant === 'zz') {
      return (
        <>
          {/* left shield */}
          <rect x={xl + 1} y={sy} width={3.5} height={sH} rx="1" fill="#6b7580" stroke={INK} strokeWidth="0.8" />
          <rect x={xl + 1} y={yB(rOi) - sH} width={3.5} height={sH} rx="1" fill="#6b7580" stroke={INK} strokeWidth="0.8" />
          {/* right shield */}
          <rect x={xr - 4.5} y={sy} width={3.5} height={sH} rx="1" fill="#6b7580" stroke={INK} strokeWidth="0.8" />
          <rect x={xr - 4.5} y={yB(rOi) - sH} width={3.5} height={sH} rx="1" fill="#6b7580" stroke={INK} strokeWidth="0.8" />
        </>
      );
    }
    if (variant === 'rs') {
      const lip = sH * 0.45;
      const pathL = (topY) => `M${xl+1} ${topY} h4.5 v${lip} l2.5 ${sH-lip} h-7 z`;
      const pathR = (topY) => `M${xr-1} ${topY} h-4.5 v${lip} l-2.5 ${sH-lip} h7 z`;
      return (
        <>
          <path d={pathL(sy)} fill={INK} />
          <path d={pathR(sy)} fill={INK} />
          <path d={pathL(yB(rOi) - sH)} fill={INK} />
          <path d={pathR(yB(rOi) - sH)} fill={INK} />
        </>
      );
    }
    return null;
  };

  /* ── Stud cam follower additions ──────────────────────── */
  const StudExtras = () => {
    if (!isStud) return null;
    const studR = ri * 0.82;
    return (
      <>
        {/* stud shaft extending downward */}
        <rect x={cx - studR} y={cy} width={studR * 2} height={ri * 2.8} rx={ch} fill="url(#sch-hatch)" stroke={INK} strokeWidth="1.3" />
        {/* thread rings */}
        {[0.6, 0.8, 1.0, 1.2, 1.4, 1.6, 1.8, 2.0, 2.2, 2.4, 2.6].map((t) => (
          <line key={t} x1={cx - studR + 1} y1={cy + ri * t} x2={cx + studR - 1} y2={cy + ri * t}
            stroke={INK} strokeWidth="0.7" />
        ))}
      </>
    );
  };

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="sch-svg" role="img"
      aria-label={`Engineering section drawing: d ${d}, D ${D}, B ${B} mm`}>
      <defs>
        <pattern id={HATCH_ID} width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="5" height="5" fill="#f3f5f8" />
          <line x1="0" y1="0" x2="0" y2="5" stroke="#8e97a2" strokeWidth="0.9" />
        </pattern>
        <marker id={ARROW_ID} viewBox="0 0 10 10" refX="9" refY="5"
          markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0 1 L9 5 L0 9 z" fill={INK} />
        </marker>
      </defs>

      {/* ── Centreline ─────────────────────────────────────── */}
      <line x1={xDrail - 20} y1={cy} x2={xdRail + 20} y2={cy}
        stroke={INK} strokeWidth="0.8" strokeDasharray="14 4 2 4" />

      {/* ── Bore face lines (bore edges connect to centreline) ── */}
      <line x1={xl} y1={yT(ri)} x2={xl} y2={yB(ri)} stroke={INK} strokeWidth="1.1" />
      <line x1={xr} y1={yT(ri)} x2={xr} y2={yB(ri)} stroke={INK} strokeWidth="1.1" />

      {/* ── Steel sections (top half, then mirrored) ─────── */}
      {/* outer ring top */}
      <path d={outerTop} fill={`url(#${HATCH_ID})`} stroke={INK} strokeWidth="1.4" />
      {/* outer ring bottom (mirror) */}
      <path d={outerTop} fill={`url(#${HATCH_ID})`} stroke={INK} strokeWidth="1.4"
        transform={`translate(0 ${cy * 2}) scale(1 -1)`} />
      {/* inner ring top */}
      <path d={innerTop} fill={`url(#${HATCH_ID})`} stroke={INK} strokeWidth="1.4" />
      {/* inner ring bottom */}
      <path d={innerTop} fill={`url(#${HATCH_ID})`} stroke={INK} strokeWidth="1.4"
        transform={`translate(0 ${cy * 2}) scale(1 -1)`} />

      {/* ── Rolling elements ─────────────────────────────── */}
      <Element />
      {/* mirror bottom element */}
      <g transform={`translate(0 ${cy * 2}) scale(1 -1)`}><Element /></g>

      {/* ── Shield / seal overlays ───────────────────────── */}
      <ShieldOverlay />

      {/* ── Stud shaft for cam follower ──────────────────── */}
      <StudExtras />

      {/* ══ DIMENSION CALLOUTS ════════════════════════════ */}

      {/* B  — top horizontal */}
      <ExtLine x1={xl}  y1={yT(R) - 6}  x2={xl}  y2={yBrail - 2} />
      <ExtLine x1={xr}  y1={yT(R) - 6}  x2={xr}  y2={yBrail - 2} />
      <DimLine x1={xl} y1={yBrail} x2={xr} y2={yBrail} />
      <DimLabel x={cx} y={yBrail - 10} text={`B = ${B} mm`} anchor="middle" />

      {/* ØD — left vertical */}
      <ExtLine x1={xl - 6}  y1={yT(R)}     x2={xDrail - 2}  y2={yT(R)} />
      <ExtLine x1={xl - 6}  y1={yB(R)}     x2={xDrail - 2}  y2={yB(R)} />
      <DimLine x1={xDrail}  y1={yT(R)}     x2={xDrail}       y2={yB(R)} />
      <DimLabel x={xDrail} y={cy} text={`ØD = ${D} mm`} rotate={-90} dy={-10} />

      {/* Ød — right vertical */}
      <ExtLine x1={xr + 6}  y1={yT(ri)}    x2={xdRail + 2}  y2={yT(ri)} />
      <ExtLine x1={xr + 6}  y1={yB(ri)}    x2={xdRail + 2}  y2={yB(ri)} />
      <DimLine x1={xdRail}  y1={yT(ri)}    x2={xdRail}       y2={yB(ri)} />
      <DimLabel x={xdRail} y={cy} text={`Ød = ${d} mm`} rotate={-90} dy={12} />

      {/* r — corner chamfer labels */}
      {Number.isFinite(r) && r > 0 && (
        <>
          {/* top-right corner */}
          <text x={xr + 7} y={yT(R) + 15}
            style={{ ...DIM_TXT, fill: RED, fontSize: 12 }}>r = {r}</text>
          {/* inner top-right corner */}
          <text x={xl + 5} y={yT(ri) + 16}
            style={{ ...DIM_TXT, fill: RED, fontSize: 12 }}>r = {r}</text>
        </>
      )}

      {/* ── Light border box for clean look ──────────────── */}
      <rect x={1} y={1} width={W - 2} height={H - 2} fill="none"
        stroke={INK} strokeWidth="0.5" opacity="0.18" rx="2" />
    </svg>
  );
}

/* ═══════════════════════════════════════════════════════════════
   Exported component — wraps SchematicSVG with variant tabs,
   unit toggle, and dimension value bar
   ═══════════════════════════════════════════════════════════════ */
export default function BearingSchematic({
  slug         = 'deep-groove-ball',
  d            = 25,
  D            = 52,
  B            = 15,
  r            = 1.0,
  da           = null,
  Da           = null,
  unit         = 'mm',
  productName  = 'Bearing',
  showHead     = true,
  compact      = false,
}) {
  const [activeVariant, setActiveVariant] = useState('open');

  const fmt = (val) => {
    if (val === null || val === undefined) return '—';
    const n = Number(val);
    if (!Number.isFinite(n)) return String(val);
    return unit === 'inch' ? (n / 25.4).toFixed(3) : (Math.round(n * 10) / 10).toString();
  };
  const ul = unit === 'inch' ? 'in' : 'mm';

  const nd   = Number(d)  || 25;
  const nD   = Number(D)  || 52;
  const nB   = Number(B)  || 15;
  const nR   = Number(r)  || 1.0;
  const nDa  = Da ? Number(Da)  : null;
  const nda  = da ? Number(da)  : null;

  const isDeepGroove = slug === 'deep-groove-ball';
  const variants = isDeepGroove
    ? [{ key: 'open', label: 'Open' }, { key: 'zz', label: 'Shield Z' }, { key: 'rs', label: '2-RS' }]
    : [];

  return (
    <div className={`bschem-new${compact ? ' is-compact' : ''}`}>
      {/* ── Header ── */}
      {showHead && (
        <div className="bschem-new-head">
          <div className="bschem-new-title">
            <span className="bschem-new-badge">2D Drawing</span>
            <span className="bschem-new-name">{productName}</span>
          </div>
          <span className="bschem-new-ref">NIBL RD 1002</span>
        </div>
      )}

      {/* ── Variant tabs (DGBB only) ── */}
      {variants.length > 0 && (
        <div className="bschem-new-variants" role="tablist" aria-label="Bearing variant">
          {variants.map((v) => (
            <button key={v.key} type="button" role="tab"
              aria-selected={activeVariant === v.key}
              className={`bschem-new-vtab${activeVariant === v.key ? ' on' : ''}`}
              onClick={() => setActiveVariant(v.key)}>
              {v.label}
            </button>
          ))}
        </div>
      )}

      {/* ── SVG schematic ── */}
      <div className="bschem-new-stage">
        <SchematicSVG
          slug={slug}
          d={nd} D={nD} B={nB} r={nR}
          variant={activeVariant}
        />
      </div>

      {/* ── Dimension value bar ── */}
      <div className="bschem-new-vals">
        {[
          ['Bore (d)',      `${fmt(nd)} ${ul}`],
          ['Outside (D)',   `${fmt(nD)} ${ul}`],
          ['Width (B)',     `${fmt(nB)} ${ul}`],
          nR > 0 && ['Chamfer (r)',  `${fmt(nR)} ${ul}`],
          nda  && ['da min',         `${fmt(nda)} ${ul}`],
          nDa  && ['Da max',         `${fmt(nDa)} ${ul}`],
        ].filter(Boolean).map(([lbl, val]) => (
          <div key={lbl} className="bschem-new-val">
            <span className="bschem-new-val-lbl">{lbl}</span>
            <strong className="bschem-new-val-num">{val}</strong>
          </div>
        ))}
      </div>

      <p className="bschem-new-note">
        Drawn proportionally to this bearing. All dimensions from the NIBL catalogue.
      </p>
    </div>
  );
}
