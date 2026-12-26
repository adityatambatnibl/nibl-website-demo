// "Associated products" for thrust bearings, as SKF and NTN list them on each product page:
// an AX / AR bearing and the CP / CPR thrust plates of the same size, found from the catalogue
// (plate bore d = bearing bore Dc1, plate outside d1 just under the bearing outside D).
import thrust from '@/data/catalogue/needle-roller-thrust.json';
import plates from '@/data/catalogue/thrust-plates.json';

const n = (v) => parseFloat(String(v ?? '').replace(/,/g, ''));
const allPlates = plates.groups.flatMap((g) => g.rows);
const allBearings = thrust.groups.filter((g) => g.id !== 'axz').flatMap((g) => g.rows);
const uniq = (list) => { const seen = new Set(); return list.filter((x) => { const k = x.des.replace(/\s+/g, '').toUpperCase(); if (seen.has(k)) return false; seen.add(k); return true; }); };
const fits = (Dc1, D, d, d1) => Dc1 === d && D - d1 >= 0 && D - d1 <= 1.5;

export function platesFor(row) {
  if (!row.Dc1) return [];
  return uniq(allPlates.filter((p) => fits(n(row.Dc1), n(row.D), n(p.d), n(p.d1)))).map((p) => `${p.des} (${p.col})`);
}
export function bearingsFor(row) {
  return uniq(allBearings.filter((b) => fits(n(b.Dc1), n(b.D), n(row.d), n(row.d1)))).map((b) => `${b.des} (${b.col})`);
}
