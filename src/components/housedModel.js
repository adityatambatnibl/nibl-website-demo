// Builds the 3D options for a housed-unit table row: which insert (lock type, sizes) and which
// housing (type and its catalogue dimensions). Sizes come from the catalogue row; the insert of a
// housing row is looked up by its bearing number in the insert tables.

const LOCK = {
  'g-krrb': 'collar', 'gra-rrb': 'collar', rae: 'collar', gke: 'adapter',
  'gy-krrb': 'setscrew', 'gye-m': 'setscrew', gyne: 'setscrew', rye: 'setscrew', yy2: 'setscrew', ky: 'plain', ntl: 'plain', bin: 'adapter',
  ras: 'collar', rcj: 'collar', rcjt: 'collar', cycr: 'collar',
  yas: 'setscrew', ycj: 'setscrew', ycjt: 'setscrew', yt: 'setscrew', ytu: 'setscrew', ntla: 'setscrew',
};
const KIND = { ras: 'pillow', yas: 'pillow', ntla: 'tapped', rcj: 'flange4', ycj: 'flange4', rcjt: 'flange2', ycjt: 'flange2', yt: 'flange2', cycr: 'round', ytu: 'takeup' };
// insert outside diameter by basic size (62 series dimensions)
const OD = { 203: 40, 204: 47, 205: 52, 206: 62, 207: 72, 208: 80, 209: 85, 210: 90, 211: 100, 212: 110, 213: 120 };
const BORE = { 203: 17, 204: 20, 205: 25, 206: 30, 207: 35, 208: 40, 209: 45, 210: 50, 211: 55, 212: 60 };

const num = (v) => { const x = parseFloat(String(v ?? '').replace(/,/g, '')); return Number.isFinite(x) && x > 0 ? x : null; };
function byLabel(group, row) {
  const o = {};
  for (const c of group.columns) o[c.label] = row[c.key];
  return o;
}
function insertFrom(group, row) {
  const v = byLabel(group, row);
  const D = num(v['OD (D)'] ?? v['OD (A)'] ?? v.D);
  const C = num(v['C outer'] ?? v['D outer']);
  const Bi = num(v['B inner'] ?? v['E inner']);
  let d = num(row.bore_num) ?? num(v['Bore d']) ?? num(v.d);
  if (group.id === 'bin') d = null; // BIN columns are shifted in the catalogue table
  if (!D) return null;
  if (!d || d >= D * 0.75) d = D * 0.45;
  return { d, D, C: C || D * 0.28, Bi: Bi || (C || D * 0.28) * 1.6, S: num(v.S), d1: num(v.d1 ?? v.d2), B2: num(v.B2) };
}

export function housedOptions(group, row, groups = []) {
  const lock = LOCK[group.id] || 'setscrew';
  const kind = KIND[group.id] || 'insert';
  const v = byLabel(group, row);
  let ins;
  if (kind === 'insert') {
    ins = insertFrom(group, row);
  } else {
    const bno = String(v['Bearing no.'] || '').replace(/\s+/g, '').toUpperCase();
    for (const g of groups) {
      if (KIND[g.id]) continue;
      const r = g.rows.find((x) => String(x.c0 || '').replace(/\s+/g, '').toUpperCase() === bno);
      if (r) { ins = insertFrom(g, r); break; }
    }
    if (!ins) {
      const bs = parseInt(v['Basic brg.'] || v['Basic size'], 10);
      const D = OD[bs] || 52;
      ins = { d: num(row.bore_num) || BORE[bs] || D * 0.48, D, C: D * 0.3, Bi: D * 0.6 };
    }
    if (num(row.bore_num)) ins.d = num(row.bore_num);
  }
  if (!ins) return null;
  ins.lock = lock;
  const h = {};
  const take = (k, label) => { const x = num(v[label]); if (x) h[k] = x; };
  if (kind === 'pillow') { ['H', 'H1', 'H2', 'J', 'L', 'A', 'N', 'N1'].forEach((k) => take(k, k)); h.bolt = v['Bolt size']; }
  if (kind === 'tapped') { take('H', 'A'); take('J', 'B'); take('L', 'C'); take('H2', 'D'); take('A', 'H'); h.N = 10; }
  if (kind === 'flange4') { ['L', 'J', 'A', 'A1', 'N'].forEach((k) => take(k, k)); take('Dboss', 'D'); h.bolt = v['Bolt size']; }
  if (kind === 'flange2') { ['H', 'J', 'L', 'A', 'A1', 'N'].forEach((k) => take(k, k)); h.bolt = v['G bolt'] || v['G hole']; }
  if (kind === 'round') {
    take('H', 'H'); take('A', 'A'); take('t', 'B'); take('PCD', 'PCD');
    const m = String(v['Mounting holes'] || ''); h.bolt = m; h.holes = /4\s*nos/i.test(m) ? 4 : 3;
  }
  if (kind === 'takeup') { take('H', 'H'); take('L1', 'L1'); take('A', 'A'); take('A1', 'A1'); take('P', 'P'); }
  // a misprinted foot height (e.g. 1.3 mm) would make the model paper-thin
  if (h.H1 && h.H && h.H1 < h.H * 0.15) delete h.H1;
  return { size: { d: ins.d, D: ins.D, B: ins.Bi }, opts: { kind, ins, h } };
}
