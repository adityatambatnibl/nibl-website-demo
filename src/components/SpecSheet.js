'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import { typeDrawing, TYPE_LABEL } from './typeViews';
import { housedOptions } from './housedModel';
import { platesFor, bearingsFor } from './thrustMatch';

const Bearing3DModel = dynamic(() => import('./Bearing3DModel'), { ssr: false });

const num = (v) => { const x = parseFloat(String(v ?? '').replace(/,/g, '')); return Number.isFinite(x) && x > 0 ? x : null; };
const has = (v) => v !== undefined && v !== null && String(v).trim() !== '' && String(v).trim() !== '-';

// Specification layout used by bearing manufacturers' product pages: the drawing with
// dimension letters next to a table of the values for this bearing, the abutment drawing with
// its values, and the calculation data.
const CALC = (C, C0, extra = []) => [
  [C, 'Cr', 'kN', 'Basic dynamic load rating'],
  [C0, 'C0r', 'kN', 'Basic static load rating'],
  ...extra,
  ['grease', 'n', 'r/min', 'Limiting speed, grease lubrication'],
  ['oil', 'n', 'r/min', 'Limiting speed, oil lubrication'],
  ['mass', 'm', 'kg', 'Mass'],
];
const D3 = [
  ['d', 'd', 'mm', 'Bore diameter'],
  ['D', 'D', 'mm', 'Outside diameter'],
  ['B', 'B', 'mm', 'Width'],
];

const SPEC = {
  'deep-groove-ball': {
    dims: [...D3, ['r', 'r min', 'mm', 'Chamfer dimension']],
    calc: [
      ['C', 'C', 'kN', 'Basic dynamic load rating'],
      ['C0', 'C0', 'kN', 'Basic static load rating'],
      [(row, t) => (t.type === 'open' ? row.greaseOpen : row.grease2RS || row.greaseOpen), 'n', 'r/min', 'Limiting speed, grease lubrication'],
      [(row, t) => (t.type === 'open' ? row.oil : null), 'n', 'r/min', 'Limiting speed, oil lubrication'],
      ['mass', 'm', 'kg', 'Mass'],
    ],
  },
  'cam-follower-stud': {
    dims: [
      ['D', 'D', 'mm', 'Outside diameter (crowned, R 500)'],
      ['d1', 'd1', 'mm', 'Fit diameter of roller stud'],
      ['B', 'B', 'mm', 'Overall width'],
      ['B1', 'B1 max', 'mm', 'Maximum width over thrust washer'],
      ['B2', 'B2', 'mm', 'Effective stud length'],
      ['B3', 'B3', 'mm', 'Distance to lubrication hole'],
      ['C', 'C', 'mm', 'Width, outer ring'],
      ['C1', 'C1', 'mm', 'Protrusion of outer ring past thrust washer'],
      ['r', 'r min', 'mm', 'Chamfer dimension'],
      ['d2', 'd2', 'mm', 'Stop diameter of thrust washer'],
      ['d3', 'd3', 'mm', 'Diameter (as printed)'],
      ['G', 'G', '', 'Thread'],
      ['IG', 'IG', 'mm', 'Thread length'],
      ['W', 'W', 'mm', 'Width across flats'],
    ],
    calc: [
      ['Crw', 'Crw', 'kN', 'Basic dynamic load rating, radial (as track roller)'],
      ['C0rw', 'C0rw', 'kN', 'Basic static load rating, radial (as track roller)'],
      ['Cuw', 'Curw', 'N', 'Fatigue load limit, radial'],
      ['speed', 'nDG', 'r/min', 'Speed on permanent grease lubrication'],
      ['MA', 'MA', 'Nm', 'Tightening torque of nut'],
      ['mass', 'm', 'g', 'Mass'],
    ],
    size: (row, t) => ({ d: row.d1, D: row.D, B: row.B, opts: { C: +row.C, B1: +row.B1, d2: +row.d2, IG: +row.IG } }),
  },
  'cam-follower-yoke': {
    dims: [
      ['d', 'd', 'mm', 'Bore diameter'],
      ['D', 'D', 'mm', 'Outside diameter (crowned, R 500)'],
      ['B', 'B', 'mm', 'Width, inner ring'],
      ['C', 'C', 'mm', 'Width, outer ring'],
      ['d2', 'd2', 'mm', 'Outside diameter of thrust washer'],
      ['r', 'r min', 'mm', 'Chamfer dimension'],
    ],
    calc: [
      ['Crw', 'Crw', 'kN', 'Basic dynamic load rating, radial (as track roller)'],
      ['C0rw', 'C0rw', 'kN', 'Basic static load rating, radial (as track roller)'],
      ['Cuw', 'Curw', 'N', 'Fatigue load limit, radial'],
      ['speed', 'nDG', 'r/min', 'Speed on permanent grease lubrication'],
      [(row, t) => (t.type.endsWith('EE') ? row.m2 : row.m1), 'm', 'g', 'Mass'],
    ],
    size: (row) => ({ d: row.d, D: row.D, B: row.B, opts: { C: +row.C, d2: +row.d2 } }),
  },
  'bottom-roller': {
    dims: [
      ['journal', 'Journal', 'mm', 'Journal diameter of the bottom roller'],
      ['d', 'd', 'mm', 'Bore diameter (inner ring)'],
      ['D', 'D', 'mm', 'Outside diameter (outer ring)'],
      ['B', 'B', 'mm', 'Outer ring width'],
      ['B1', 'B1', 'mm', 'Inner ring width'],
      ['r', 'r', 'mm', 'Chamfer dimension'],
      ['B2', 'B2', 'mm', 'Width over holder side lugs (SL)'],
    ],
    calc: [
      [(row) => ({ SL: 'Side location (SL)', CL: 'Central location (CL)', PIN: 'Pin type' })[String(row.holder).toUpperCase()] || 'Special (to customer design)', 'Holder', '', 'Locating cap on the roller stand'],
      ['C', 'C', 'kN', 'Basic dynamic load rating'],
      ['C0', 'C0', 'kN', 'Basic static load rating'],
      ['note', 'Note', '', 'Catalogue footnote mark, as printed'],
    ],
    calcTitle: 'Holder and load data',
    size: (row) => ({ d: row.d, D: row.D, B: row.B, opts: { B1: +row.B1, B2: +row.B2 } }),
  },
  'needle-roller-thrust': {
    dims: [
      ['Dc1', 'Dc1', 'mm', 'Bore diameter (cage)'],
      ['d', 'd', 'mm', 'Bore diameter'],
      ['D', 'D', 'mm', 'Outside diameter (plate)'],
      ['B1', 'B1', 'mm', 'Height, bearing with plate'],
      ['T', 'T', 'mm', 'Height, bearing with both plates'],
      ['Eb', 'Eb', 'mm', 'Raceway dimension, inner (support face from Eb to Ea)'],
      ['Ea', 'Ea', 'mm', 'Raceway dimension, outer'],
    ],
    calc: [
      ['col', 'Series', '', ''],
      ['C', 'Ca', 'kN', 'Basic dynamic load rating'],
      ['C0', 'C0a', 'kN', 'Basic static load rating'],
      ['oil', 'n', 'r/min', 'Limiting speed, oil lubrication'],
      ['wt', 'm', 'kg', 'Mass'],
    ],
    size: (row) => (row.T ? { d: row.d, D: row.D, B: row.T } : { d: row.Dc1, D: row.D, B: row.B1 }),
    related: (row) => ({ title: 'Associated products', label: 'Thrust plate', items: platesFor(row) }),
  },
  'thrust-plates': {
    dims: [
      ['d', 'd', 'mm', 'Bore diameter'],
      ['d1', 'd1', 'mm', 'Outside diameter'],
      ['h', 'h', 'mm', 'Thickness'],
    ],
    calc: [['col', 'Series', '', ''], ['wt', 'm', 'kg', 'Mass']],
    calcTitle: 'Other data',
    size: (row) => ({ d: row.d, D: row.d1, B: row.h }),
    related: (row) => ({ title: 'Associated products', label: 'Thrust bearing', items: bearingsFor(row) }),
  },
  'needle-bushes': {
    dims: [
      ['Di', 'Di', 'mm', 'Bore diameter of inner ring'],
      ['Ci', 'Ci', 'mm', 'Diameter under needles'],
      ['De', 'De', 'mm', 'Outside diameter'],
      ['L', 'L', 'mm', 'Width'],
      ['fw', 'f', 'mm', 'Effective length'],
      ['r', 'r', 'mm', 'Chamfer dimension'],
    ],
    calc: [
      ['C', 'C', 'kN', 'Basic dynamic load rating'],
      ['C0', 'C0', 'kN', 'Basic static load rating'],
      ['oil', 'n', 'r/min', 'Limiting speed, oil lubrication'],
      [(row, t) => (t.type === 'IM' ? row.mass : t.type === 'FC' || t.type === 'CC' ? row.wB ?? row.wA : row.wA), 'm', 'g', 'Mass'],
      ['ring', 'Ring gauge', 'mm', 'Ring gauge bore (bush pressed in)'],
      ['go', 'GO', 'mm', 'GO plug gauge'],
      ['nogo', 'NO GO', 'mm', 'NO GO plug gauge'],
      ['ref', 'For', '', 'Reference needle bush'],
    ],
    calcTitle: 'Calculation and gauge data',
    size: (row, t) => (t.type === 'IM' ? { d: row.Di, D: row.Ci, B: row.L, opts: { Fw: +row.Ci } } : { d: row.Ci, D: row.De, B: row.L }),
  },
  'full-complement-needle': {
    dims: [
      ['d', 'd', 'mm', 'Bore diameter'],
      ['Fw', 'Fw', 'mm', 'Diameter under needles'],
      ['Ew', 'Ew', 'mm', 'Outer raceway diameter'],
      ['D', 'D', 'mm', 'Outside diameter'],
      ['B', 'B', 'mm', 'Width'],
      ['C_w', 'C', 'mm', 'Width'],
      ['rs', 'rs min', 'mm', 'Chamfer dimension'],
    ],
    calc: [
      ['C', 'C', 'kN', 'Basic dynamic load rating'],
      ['C0', 'C0', 'kN', 'Basic static load rating'],
      ['grease', 'n', 'r/min', 'Limiting speed, grease lubrication'],
      ['oil', 'n', 'r/min', 'Limiting speed, oil lubrication'],
      ['wt', 'm', 'kg', 'Mass'],
    ],
    size: (row, t) => (t.type === 'RNA' ? { d: row.Fw, D: row.D, B: row.C_w } : { d: row.d, D: row.D, B: row.B, opts: { Fw: +row.Fw } }),
  },
  'needle-roller': {
    dims: [
      ['shaft', 'd', 'mm', 'Shaft diameter (bore of inner ring)'],
      ['Di', 'Di', 'mm', 'Bore diameter of inner ring'],
      ['Ci', 'Ci', 'mm', 'Diameter under needles'],
      ['De', 'De', 'mm', 'Outside diameter'],
      ['L', 'L', 'mm', 'Width'],
      ['r', 'r min', 'mm', 'Chamfer dimension'],
      ['r1', 'r1 min', 'mm', 'Chamfer dimension, inner ring'],
    ],
    calc: [
      ['C', 'C', 'kN', 'Basic dynamic load rating'],
      ['C0', 'C0', 'kN', 'Basic static load rating'],
      ['oil', 'n', 'r/min', 'Limiting speed, oil lubrication'],
      ['wt', 'm', 'g', 'Mass'],
      ['refnb', 'For', '', 'Fits needle bearing (without inner ring)'],
      ['refrna', 'For', '', 'Fits needle bearing (RNA 49)'],
    ],
    size: (row, t) => (t.type === 'IM'
      ? { d: row.shaft, D: row.Ci, B: row.L, opts: { Fw: +row.Ci } }
      : t.type === 'NB' || t.type === 'RNA'
        ? { d: row.Ci, D: row.De, B: row.L }
        : { d: row.Di, D: row.De, B: row.L, opts: { Fw: +row.Ci } }),
  },
  'taper-roller': {
    dims: [
      ['d', 'd', 'mm', 'Bore diameter'],
      ['D', 'D', 'mm', 'Outside diameter'],
      ['T', 'T', 'mm', 'Total width'],
      ['B', 'B', 'mm', 'Inner ring (cone) width'],
      ['C', 'C', 'mm', 'Outer ring (cup) width'],
    ],
    calc: [['cage', 'Cage', '', 'Cage material']],
    calcTitle: 'Design data',
    note: 'Dimensions are the ISO 355 standard values for this designation. Load ratings and limiting speeds are not published by NIBL for taper roller bearings. Contact NIBL for the data sheet.',
    size: (row) => ({ B: row.T }),
  },
  magneto: {
    dims: [
      ['d', 'd', 'mm', 'Bore diameter'],
      ['D', 'D', 'mm', 'Outside diameter'],
      ['B', 'B', 'mm', 'Width (DIN 615 standard dimension)'],
    ],
    calc: [['cage', 'Cage', '', 'Cage material']],
    calcTitle: 'Design data',
    note: 'Load ratings and limiting speeds are not published by NIBL for magneto bearings. Contact NIBL for the data sheet.',
  },
  'self-aligning-ball': {
    dims: [...D3, ['r', 'r1,2 min', 'mm', 'Chamfer dimension']],
    calc: [
      ['C', 'Cr', 'kN', 'Basic dynamic load rating'],
      ['C0', 'C0r', 'kN', 'Basic static load rating'],
      ['e', 'e', '', 'Calculation factor'],
      ['Y1', 'Y1', '', 'Axial load factor (Fa/Fr ≤ e)'],
      ['Y2', 'Y2', '', 'Axial load factor (Fa/Fr > e)'],
      ['Yo', 'Y0', '', 'Static axial load factor'],
      ['grease', 'nG', 'r/min', 'Limiting speed, grease lubrication'],
      ['mass', 'm', 'kg', 'Mass'],
    ],
    label: { TN: 'Cylindrical bore, polyamide cage', K: 'Tapered bore 1:12', '2RS': 'Seals both sides', M: 'Machined brass cage' },
  },
  'cylindrical-roller': {
    dims: [
      ...D3,
      ['F', 'F', 'mm', 'Raceway diameter (under the rollers for NU, over the rollers for N)'],
      ['r', 'r min', 'mm', 'Chamfer dimension'],
      ['r1', 'r1 min', 'mm', 'Chamfer dimension'],
    ],
    mount: '/images/drawings/crb-mount.svg',
    abut: [
      ['daMin', 'da min', 'mm', 'Diameter of shaft abutment'],
      ['daMax', 'da max', 'mm', 'Diameter of shaft abutment'],
      ['db', 'db min', 'mm', 'Diameter of shaft abutment (rib side)'],
      ['Da', 'Da max', 'mm', 'Diameter of housing abutment'],
      ['Db', 'Db min', 'mm', 'Diameter of housing abutment'],
      ['Dc', 'Dc min', 'mm', 'Diameter of housing abutment'],
      ['ra', 'ra max', 'mm', 'Radius of fillet, housing'],
      ['ra1', 'ra1 max', 'mm', 'Radius of fillet, shaft'],
    ],
    calc: CALC('Cr', 'C0r'),
  },
  'spherical-roller': {
    dims: D3,
    mount: '/images/drawings/srb-mount.svg',
    abut: [
      ['d3', 'd3 min', 'mm', 'Diameter of shaft abutment'],
      ['D1', 'D1 max', 'mm', 'Diameter of housing abutment'],
      ['r1', 'r1 max', 'mm', 'Radius of fillet'],
    ],
    calc: CALC('Cr', 'C0r', [
      ['e', 'e', '', 'Calculation factor'],
      ['Y1', 'Y1', '', 'Axial load factor (Fa/Fr ≤ e)'],
      ['Y2', 'Y2', '', 'Axial load factor (Fa/Fr > e)'],
      ['Y0', 'Y0', '', 'Static axial load factor'],
    ]),
  },
  'angular-contact-ball': {
    dims: [
      ['d', 'd', 'mm', 'Bore diameter'],
      ['D', 'D', 'mm', 'Outside diameter'],
      ['B', 'B', 'mm', 'Width'],
      ['a', 'a', 'mm', 'Distance from side face to load centre'],
      ['r', 'r min', 'mm', 'Chamfer dimension'],
      ['r1', 'r1 min', 'mm', 'Chamfer dimension'],
      [null, 'α', '°', 'Contact angle', '40'],
    ],
    mount: '/images/drawings/acbb-mount.svg',
    abut: [
      ['D1', 'D1 min', 'mm', 'Diameter of shaft abutment'],
      ['D2', 'D2 max', 'mm', 'Diameter of housing abutment'],
      ['D3', 'D3 max', 'mm', 'Diameter of housing abutment'],
      ['r2', 'r2 max', 'mm', 'Radius of fillet'],
    ],
    calc: [
      ['C', 'Cr', 'kN', 'Basic dynamic load rating'],
      ['C0', 'C0r', 'kN', 'Basic static load rating'],
      ['grease', 'n', 'r/min', 'Limiting speed, grease lubrication'],
      ['oil', 'n', 'r/min', 'Limiting speed, oil lubrication'],
      ['mass', 'm', 'kg', 'Mass'],
    ],
  },
};

export const hasSpec = (slug) => !!SPEC[slug] || slug === 'housed-units';

// Housed units: every series has its own drawing and letters, so the tables are built from the
// series' own columns. Only letters with a fixed meaning get a description.
// Letter meanings as used for housed units by SKF, NTN and FYH (ISO 3228 housing dimensions).
// Only letters that mean the same thing on every housing of that kind are described.
const HU_COMMON = {
  d: 'Bore diameter', 'Bore (d)': 'Bore diameter', 'Bore d': 'Bore diameter', 'Bore (B)': 'Bore diameter',
  D: 'Outside diameter', 'OD (D)': 'Outside diameter', 'OD (A)': 'Outside diameter',
  'B inner': 'Inner ring width', 'E inner': 'Inner ring width', 'C outer': 'Outer ring width', 'D outer': 'Outer ring width',
  d1: 'Diameter of locking collar', d2: 'Diameter of locking collar',
  'Bearing no.': 'Bearing insert', 'Collar no.': 'Eccentric locking collar', 'Basic size': 'Basic bearing size', 'Basic brg.': 'Basic bearing size',
  Shaft: 'Shaft diameter', Setscrew: 'Set screw size', 'Bolt size': 'Bolt size', 'G bolt': 'Bolt size', 'G hole': 'Bolt hole', Unit: 'Housing series',
};
const HU_KIND = {
  pillow: { H: 'Shaft centre height (base to centre)', H1: 'Housing foot height', H2: 'Housing height', J: 'Distance between mounting holes', Jmin: 'Mounting hole distance, min', Jmax: 'Mounting hole distance, max', L: 'Housing length', A: 'Housing foot width', N: 'Mounting hole width', N1: 'Mounting hole length', B1: 'Width of insert with collar' },
  flange4: { L: 'Flange width (square)', J: 'Distance between mounting holes', A: 'Overall unit width', A1: 'Flange thickness', N: 'Mounting hole diameter', B1: 'Width of insert with collar' },
  flange2: { H: 'Flange length', J: 'Distance between mounting holes', L: 'Flange width', A: 'Overall unit width', A1: 'Flange thickness', N: 'Mounting hole diameter' },
  takeup: { A: 'Overall unit width' },
};
const HU_GROUP_KIND = { ras: 'pillow', yas: 'pillow', rcj: 'flange4', ycj: 'flange4', rcjt: 'flange2', ycjt: 'flange2', yt: 'flange2', ytu: 'takeup' };
const huDesc = (groupId, label) => HU_KIND[HU_GROUP_KIND[groupId]]?.[label] || HU_COMMON[label] || '';
const isWeight = (c) => /wt/i.test(c.label);

function HousedSpec({ row, group, groups, desig, noModel }) {
  const model = housedOptions(group, row, groups);
  const [view, setView] = useState('spec');
  const cols = group.columns.filter((c) => !c.hidden && c.key !== 'bore_num' && c.role !== 'designation');
  const norm = (v) => String(v).replace(/\s+/g, '').toUpperCase();
  const show = (v, mm) => has(v) && (mm || !norm(desig).includes(norm(v)));
  const dims = cols.filter((c) => c.unit === 'mm' && show(row[c.key], true));
  const info = cols.filter((c) => !c.unit && show(row[c.key]));
  const wt = cols.filter((c) => isWeight(c) && show(row[c.key]));
  const T = ({ title, list, mm }) => (list.length ? (
    <div className="spec-table">
      <h5>{title}</h5>
      <table><tbody>
        {list.map((c) => (
          <tr key={c.key}>
            <th>{mm ? <i>{c.label}</i> : c.label}</th>
            <td className="v">{row[c.key]}{c.unit && <span> {c.unit}</span>}{mm && has(row[c.key + '_in']) && <span className="in"> · {row[c.key + '_in']} in</span>}</td>
            <td className="dsc">{huDesc(group.id, c.label)}</td>
          </tr>
        ))}
      </tbody></table>
    </div>
  ) : null);
  return (
    <div className="bt-dim-schematic-box spec-sheet">
      <div className="dg-viewtabs" role="tablist" aria-label="View">
        <button type="button" className={view === 'spec' ? 'on' : ''} onClick={() => setView('spec')}>Technical specification</button>
        {!noModel && <button type="button" className={view === '3d' ? 'on' : ''} onClick={() => setView('3d')}>3D model</button>}
      </div>
      {view === 'spec' ? (
        <div className="spec-body">
          <div className="spec-row spec-row--wide">
            {group.drawing && <figure className="spec-fig"><img src={group.drawing} alt={`${group.label} drawing`} /></figure>}
            <T title="Dimensions" list={dims} mm />
          </div>
          <T title="Ordering data" list={[...info, ...wt]} />
        </div>
      ) : (
        <div style={{ padding: '6px 12px 10px' }}>
          {model ? <Bearing3DModel type="housed-units" d={model.size.d} D={model.size.D} B={model.size.B} opts={model.opts} /> : <p className="dg-note">No 3D model for this row.</p>}
          <p className="dg-note">{desig} · built to the catalogue sizes of this row (shaft {model ? +model.size.d.toFixed(2) : '-'} mm). Housing shape is simplified.</p>
        </div>
      )}
    </div>
  );
}

function Table({ title, rows, row, t }) {
  const val = (key) => (typeof key === 'function' ? key(row, t) : key ? row[key] : null);
  const list = rows.map(([key, sym, unit, desc, fixed]) => [sym, fixed ?? val(key), unit, desc]).filter((r) => has(r[1]));
  if (!list.length) return null;
  return (
    <div className="spec-table">
      <h5>{title}</h5>
      <table><tbody>
        {list.map(([sym, val, unit, desc]) => (
          <tr key={sym + desc}><th><i>{sym}</i></th><td className="v">{val}{unit && <span> {unit}</span>}</td><td className="dsc">{desc}</td></tr>
        ))}
      </tbody></table>
    </div>
  );
}

export default function SpecSheet({ slug, row, types, group, groups, desig, noModel }) {
  if (slug === 'housed-units') return <HousedSpec row={row} group={group} groups={groups} desig={desig} noModel={noModel} />;
  const cfg = SPEC[slug];
  const [view, setView] = useState('spec');
  const [active, setActive] = useState(types[0]?.type);
  const t = types.find((x) => x.type === active) || types[0];
  const sz = { d: row.d, D: row.D, B: row.B, ...(cfg.size ? cfg.size(row, t) : {}) };
  const d = num(sz.d), D = num(sz.D), B = num(sz.B);
  return (
    <div className="bt-dim-schematic-box spec-sheet">
      <div className="dg-viewtabs" role="tablist" aria-label="View">
        <button type="button" className={view === 'spec' ? 'on' : ''} onClick={() => setView('spec')}>Technical specification</button>
        {d && D && B && <button type="button" className={view === '3d' ? 'on' : ''} onClick={() => setView('3d')}>3D model</button>}
      </div>
      {types.length > 1 && (
        <div className="dg-variants spec-types" role="group" aria-label="Bearing type">
          {types.map((x) => (
            <button key={x.type} type="button" className={`dg-variant${t.type === x.type ? ' on' : ''}`} onClick={() => setActive(x.type)}>{x.desig}</button>
          ))}
        </div>
      )}
      {view === 'spec' ? (
        <div className="spec-body">
          <div className="spec-row">
            <figure className="spec-fig spec-fig--main"><img src={typeDrawing(slug, t.type)} alt={`${t.desig} drawing`} /></figure>
            <div className="spec-col">
              <Table title="Dimensions" rows={cfg.dims} row={row} t={t} />
              <Table title={cfg.calcTitle || 'Calculation data'} rows={cfg.calc} row={row} t={t} />
              {cfg.note && <p className="dg-note">{cfg.note}</p>}
            </div>
          </div>
          {cfg.mount && (
            <div className="spec-row">
              <figure className="spec-fig"><img src={cfg.mount} alt="Abutment dimensions drawing" /></figure>
              <Table title="Abutment dimensions" rows={cfg.abut} row={row} t={t} />
            </div>
          )}
          {cfg.related && (() => {
            const rel = cfg.related(row, t);
            return rel.items.length ? (
              <div className="spec-table">
                <h5>{rel.title}</h5>
                <table><tbody>
                  {rel.items.map((it) => <tr key={it}><th>{rel.label}</th><td className="v" colSpan={2}>{it}</td></tr>)}
                </tbody></table>
              </div>
            ) : null;
          })()}
        </div>
      ) : (
        <div style={{ padding: '6px 12px 10px' }}>
          <Bearing3DModel key={t.type} type={slug} variant={t.type} d={d} D={D} B={B} opts={sz.opts || null} cutaway={slug !== 'bottom-roller'} />
          <p className="dg-note">{t.desig} · {slug === 'bottom-roller' ? 'with holder' : 'cut open'} · built to {d} × {D} × {B} mm.</p>
        </div>
      )}
    </div>
  );
}
