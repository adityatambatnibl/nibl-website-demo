// Steel-only 3D bearing models, one builder per NIBL product family.
// All sizes in mm. Every builder returns a THREE.Group whose bearing axis is the Y axis.
// No text, logos or markings are modelled.

export const DEFAULT_SIZES = {
  'deep-groove-ball': { d: 40, D: 68, B: 15 },
  'angular-contact-ball': { d: 40, D: 80, B: 18 },
  'self-aligning-ball': { d: 40, D: 80, B: 18 },
  magneto: { d: 15, D: 35, B: 8 },
  'cylindrical-roller': { d: 40, D: 80, B: 18 },
  'spherical-roller': { d: 40, D: 80, B: 23 },
  'taper-roller': { d: 30, D: 62, B: 20 },
  'needle-roller': { d: 40, D: 62, B: 22 },
  'full-complement-needle': { d: 40, D: 62, B: 22 },
  'needle-bushes': { d: 20, D: 26, B: 16 },
  'needle-roller-thrust': { d: 40, D: 60, B: 8 },
  'thrust-plates': { d: 40, D: 60, B: 3 },
  combined: { d: 30, D: 47, B: 30 },
  'needle-sets': { d: 30, D: 40, B: 16 },
  'bottom-roller': { d: 19, D: 32, B: 20 },
  'cam-follower-stud': { d: 12, D: 32, B: 40 },
  'cam-follower-yoke': { d: 17, D: 40, B: 20 },
  'housed-units': { d: 25, D: 52, B: 34 },
};

export function makeMaterials(THREE) {
  const DS = THREE.DoubleSide;
  return {
    ring: new THREE.MeshPhysicalMaterial({ color: 0xc5cad0, metalness: 1, roughness: 0.3, envMapIntensity: 1.1, side: DS }),
    race: new THREE.MeshPhysicalMaterial({ color: 0xdfe3e7, metalness: 1, roughness: 0.12, envMapIntensity: 1.25, side: DS }),
    ball: new THREE.MeshPhysicalMaterial({ color: 0xeef1f4, metalness: 1, roughness: 0.04, clearcoat: 0.6, envMapIntensity: 1.4 }),
    roller: new THREE.MeshPhysicalMaterial({ color: 0xe8ebee, metalness: 1, roughness: 0.08, clearcoat: 0.4, envMapIntensity: 1.3, side: DS }),
    cage: new THREE.MeshPhysicalMaterial({ color: 0xaab0b7, metalness: 1, roughness: 0.42, envMapIntensity: 1.0, side: DS }),
    dark: new THREE.MeshPhysicalMaterial({ color: 0x7f868e, metalness: 1, roughness: 0.5, envMapIntensity: 0.9, side: DS }),
    housing: new THREE.MeshPhysicalMaterial({ color: 0x8a9098, metalness: 0.85, roughness: 0.58, envMapIntensity: 0.9, side: DS }),
    rubber: new THREE.MeshPhysicalMaterial({ color: 0x23272c, metalness: 0, roughness: 0.62, clearcoat: 0.15, side: DS }),
    brass: new THREE.MeshPhysicalMaterial({ color: 0xc8a050, metalness: 1, roughness: 0.32, envMapIntensity: 1.15, side: DS }),
    shield: new THREE.MeshPhysicalMaterial({ color: 0xcfd4d9, metalness: 1, roughness: 0.22, envMapIntensity: 1.2, side: DS }),
  };
}

/* ------------------------------------------------------------------ helpers */
/* LatheGeometry repeats the first column of vertices at 360° (and a closed profile repeats its
   first point at the end). computeVertexNormals() then shades each copy differently, which shows
   as a visible "joint" line. Average the normals of the copies so the surface is seamless. */
function sealSeams(g, nPts, seg, closedTurn) {
  const n = g.attributes.normal, pos = g.attributes.position;
  const avg = (a, b) => {
    const x = n.getX(a) + n.getX(b), y = n.getY(a) + n.getY(b), z = n.getZ(a) + n.getZ(b);
    const l = Math.hypot(x, y, z) || 1;
    n.setXYZ(a, x / l, y / l, z / l); n.setXYZ(b, x / l, y / l, z / l);
  };
  if (closedTurn) for (let j = 0; j < nPts; j++) avg(j, seg * nPts + j);
  // closed profile: first and last profile point coincide
  if (Math.hypot(pos.getX(0) - pos.getX(nPts - 1), pos.getY(0) - pos.getY(nPts - 1), pos.getZ(0) - pos.getZ(nPts - 1)) < 1e-6) {
    for (let i = 0; i <= seg; i++) avg(i * nPts, i * nPts + nPts - 1);
  }
  n.needsUpdate = true;
}
// Cutaway mode (product thumbnails): a quarter is removed and the cut faces are capped.
let CUT = null; // { start, length } of the REMOVED sector, in lathe angle phi
let ASSEMBLED = false; // true = no exploded / pulled-out parts
function capMesh(THREE, pts, mat, phi) {
  const shape = new THREE.Shape(pts.map(([r, y]) => new THREE.Vector2(r, y)));
  const m = new THREE.Mesh(new THREE.ShapeGeometry(shape), mat);
  m.rotation.y = phi - Math.PI / 2;
  m.userData.cap = true;
  return m;
}
function lathe(THREE, pts, mat, seg = 160, phiStart = 0, phiLength = Math.PI * 2) {
  if (CUT && Math.abs(phiLength - Math.PI * 2) < 1e-6) {
    const a0 = CUT.start + CUT.length, len = Math.PI * 2 - CUT.length;
    const g0 = new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), Math.round(seg * 0.75), a0, len);
    g0.computeVertexNormals();
    const grp = new THREE.Group();
    grp.add(new THREE.Mesh(g0, mat));
    grp.add(capMesh(THREE, pts, mat, a0), capMesh(THREE, pts, mat, a0 + len));
    return grp;
  }
  const g = new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), seg, phiStart, phiLength);
  g.computeVertexNormals();
  sealSeams(g, pts.length, seg, Math.abs(phiLength - Math.PI * 2) < 1e-6);
  return new THREE.Mesh(g, mat);
}
// closed rectangle-ish ring profile with chamfers (r from a to b, y from y0 to y1)
function boxRing(THREE, a, b, y0, y1, mat, ch = 0.5) {
  const c = Math.min(ch, (b - a) / 3, (y1 - y0) / 3);
  return lathe(THREE, [[a + c, y0], [b - c, y0], [b, y0 + c], [b, y1 - c], [b - c, y1], [a + c, y1], [a, y1 - c], [a, y0 + c], [a + c, y0]], mat);
}
// arc points of a circle (centre cr, cy, radius R) from angle a0 to a1 (radians, 0 = +r direction)
function arc(cr, cy, R, a0, a1, n = 24) {
  const p = [];
  for (let i = 0; i <= n; i++) {
    const a = a0 + ((a1 - a0) * i) / n;
    p.push([cr + R * Math.cos(a), cy + R * Math.sin(a)]);
  }
  return p;
}
function ringOf(THREE, count, radius, makeMesh, y = 0, phase = 0) {
  const g = new THREE.Group();
  for (let i = 0; i < count; i++) {
    const a = phase + (i / count) * Math.PI * 2;
    const m = makeMesh(i, a);
    m.position.set(radius * Math.cos(a), y, radius * Math.sin(a));
    g.add(m);
  }
  return g;
}
// cylindrical / tapered / barrel roller along its own Y axis
function rollerGeo(THREE, r0, r1, len, crown = 0, edge = 0.18) {
  const e = Math.min(edge * Math.min(r0, r1), len * 0.15);
  const pts = [[0, -len / 2], [r0 - e, -len / 2], [r0, -len / 2 + e]];
  const n = 12;
  for (let i = 1; i < n; i++) {
    const t = i / n;
    const y = -len / 2 + e + (len - 2 * e) * t;
    pts.push([r0 + (r1 - r0) * t + crown * Math.sin(Math.PI * t), y]);
  }
  pts.push([r1, len / 2 - e], [r1 - e, len / 2], [0, len / 2]);
  const g = new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), 40);
  g.computeVertexNormals();
  sealSeams(g, pts.length, 40, true);
  return g;
}
// pressed / window cage: two side rings + bars between the rolling elements
function windowCage(THREE, M, pr, z, width, thick, barW, y = 0, radial = 1.2, mat = M.cage) {
  const g = new THREE.Group();
  g.add(boxRing(THREE, pr - radial, pr + radial, y + width / 2 - thick, y + width / 2, mat, 0.2));
  g.add(boxRing(THREE, pr - radial, pr + radial, y - width / 2, y - width / 2 + thick, mat, 0.2));
  const bar = new THREE.BoxGeometry(barW, width - 2 * thick, radial * 1.6);
  for (let i = 0; i < z; i++) {
    const a = ((i + 0.5) / z) * Math.PI * 2;
    const m = new THREE.Mesh(bar, mat);
    m.position.set(pr * Math.cos(a), y, pr * Math.sin(a));
    m.rotation.y = -a;
    g.add(m);
  }
  return g;
}

/* ------------------------------------------------------------------ ball bearings */
function ballBearing(THREE, M, { d, D, B }, opts = {}) {
  const { variant = 'open', angular = false, magneto = false, cage = null } = opts;
  const g = new THREE.Group();
  const sec = (D - d) / 2;
  const Dw = Math.min(sec * (angular ? 0.6 : 0.62), B * 0.74);
  const k = Dw / 9;
  const pr = (d + D) / 4;
  const Z = Math.max(7, Math.floor((2 * Math.PI * pr) / (Dw * (angular ? 1.35 : 1.5))));
  const gR = Dw * 0.52;
  const hb = B / 2;
  const ch = Math.max(0.3, Math.min(B * 0.06, sec * 0.08));
  const rOut = D / 2, rIn = d / 2;
  const rOs = pr + Dw * 0.36, rIs = pr - Dw * 0.36;
  const yM = Math.sqrt(gR * gR - (rOs - pr) ** 2);

  // outer ring
  const lowOs = angular || magneto ? pr + Dw * 0.1 : rOs; // low shoulder on one side
  const og = arc(pr, 0, gR, Math.asin(yM / gR), -Math.asin(Math.min(1, Math.sqrt(Math.max(0, gR * gR - (lowOs - pr) ** 2)) / gR)), 28);
  const outer = [[rOut - ch, -hb], [rOut, -hb + ch], [rOut, hb - ch], [rOut - ch, hb], [rOs, hb], [rOs, yM], ...og, [lowOs, -Math.sqrt(Math.max(0, gR * gR - (lowOs - pr) ** 2))], [lowOs, -hb], [rOut - ch, -hb]];
  g.add(lathe(THREE, outer, M.ring));
  // inner ring
  const ig = arc(pr, 0, gR, Math.PI + Math.asin(yM / gR), Math.PI - Math.asin(yM / gR), 28);
  const lowIs = angular ? pr - Dw * 0.12 : rIs;
  const inner = [[rIn + ch, hb], [rIn, hb - ch], [rIn, -hb + ch], [rIn + ch, -hb], [rIs, -hb], [rIs, -yM], ...ig, [lowIs, yM], [lowIs, hb], [rIn + ch, hb]];
  g.add(lathe(THREE, inner, M.race));

  const ballGeo = new THREE.SphereGeometry(Dw / 2, 48, 36);
  g.add(ringOf(THREE, Z, pr, () => new THREE.Mesh(ballGeo, M.ball)));

  if (angular || magneto) {
    // machined window cage
    g.add(windowCage(THREE, M, pr, Z, Dw * 1.05, Dw * 0.16, Math.max(0.6, (2 * Math.PI * pr) / Z - Dw * 1.05), 0, Dw * 0.24, cage === 'polyamide' ? M.rubber : cage === 'steel' ? M.cage : M.brass));
  } else {
    // riveted pressed steel cage
    const pocketGeo = new THREE.SphereGeometry(Dw / 2 + 0.55 * k, 40, 20, 0, Math.PI * 2, 0, Math.PI * 0.32);
    const webW = (2 * Math.PI * pr) / Z - Dw * 0.95;
    const webGeo = new THREE.BoxGeometry(Math.max(webW, 0.5), 0.55 * k, Dw * 0.42);
    const rivetGeo = new THREE.CylinderGeometry(0.75 * k, 0.75 * k, 2.6 * k, 20);
    const headGeo = new THREE.SphereGeometry(0.95 * k, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2);
    const webY = Dw * 0.12;
    for (const side of [1, -1]) {
      for (let i = 0; i < Z; i++) {
        const a = (i / Z) * Math.PI * 2;
        const p = new THREE.Mesh(pocketGeo, M.cage);
        p.position.set(pr * Math.cos(a), 0, pr * Math.sin(a));
        if (side < 0) p.rotation.x = Math.PI;
        g.add(p);
        const b = a + Math.PI / Z;
        const web = new THREE.Mesh(webGeo, M.cage);
        web.position.set(pr * Math.cos(b), side * webY, pr * Math.sin(b));
        web.rotation.y = -b + Math.PI / 2;
        g.add(web);
      }
    }
    for (let i = 0; i < Z; i++) {
      const b = (i / Z) * Math.PI * 2 + Math.PI / Z;
      const x = pr * Math.cos(b), z = pr * Math.sin(b);
      const r = new THREE.Mesh(rivetGeo, M.cage); r.position.set(x, 0, z); g.add(r);
      for (const side of [1, -1]) {
        const hd = new THREE.Mesh(headGeo, M.cage);
        hd.position.set(x, side * (webY + 0.28 * k), z);
        if (side < 0) hd.rotation.x = Math.PI;
        g.add(hd);
      }
    }
  }

  if (variant === 'zz' || variant === '2rs') {
    const t = Math.max(0.35, B * 0.035);
    const r0 = rIs + Dw * 0.06, r1 = rOs + Dw * 0.12;
    for (const side of [1, -1]) {
      const y = side * (hb - t * 1.6);
      const prof = variant === 'zz'
        ? [[r0, y - t / 2], [r1, y - t / 2], [r1, y + t / 2], [r0, y + t / 2]]
        : [[r0 - Dw * 0.03, y - t], [r1, y - t * 0.8], [r1, y + t], [r0 + Dw * 0.08, y + t], [r0 - Dw * 0.03, y]];
      g.add(lathe(THREE, [...prof, prof[0]], variant === 'zz' ? M.shield : M.rubber));
    }
  }
  return g;
}

function selfAligningBall(THREE, M, { d, D, B }, opts = {}) {
  const v = String(opts.variant || '');
  const typed = !!v;
  const cageM = !typed || v === 'M' ? M.brass : M.rubber; // KM = brass, TN = glass-fibre polyamide
  const taper = v === 'K', seals = v === '2RS';
  const g = new THREE.Group();
  const sec = (D - d) / 2, hb = B / 2;
  const Dw = Math.min(sec * 0.42, B * 0.4);
  const rOut = D / 2, rIn = d / 2;
  const Rs = rOut - sec * 0.2; // spherical outer raceway radius (centred on bearing centre)
  const ang = 0.24; // row angle
  const rowY = Rs * Math.sin(ang) * 0.8;
  const pr = Math.sqrt(Math.max(1, (Rs - Dw / 2) ** 2 - rowY * rowY));
  // outer ring with spherical (concave) raceway
  const yS = Math.min(hb, Rs * 0.98);
  const sph = [];
  for (let i = 0; i <= 30; i++) { const y = yS - (2 * yS * i) / 30; sph.push([Math.sqrt(Rs * Rs - y * y), y]); }
  const ch = 0.6;
  g.add(lathe(THREE, [[rOut - ch, -hb], [rOut, -hb + ch], [rOut, hb - ch], [rOut - ch, hb], [Math.sqrt(Rs * Rs - yS * yS), hb], ...sph, [Math.sqrt(Rs * Rs - yS * yS), -hb], [rOut - ch, -hb]], M.ring));
  // inner ring with two grooves
  const rIs = pr - Dw * 0.3;
  const gR = Dw * 0.53;
  const g1 = arc(pr, -rowY, gR, Math.PI + 0.9, Math.PI - 0.9, 16);
  const g2 = arc(pr, rowY, gR, Math.PI + 0.9, Math.PI - 0.9, 16);
  const tb = taper ? B / 24 : 0; // 1:12 taper on the diameter
  g.add(lathe(THREE, [[rIn + tb + ch, hb], [rIn + tb, hb - ch], [rIn, -hb + ch], [rIn + ch, -hb], [rIs, -hb], ...g1, [rIs + 0.6, 0], ...g2, [rIs, hb], [rIn + tb + ch, hb]], M.race));
  if (seals) {
    const ro = Math.sqrt(Rs * Rs - yS * yS) + 0.2, t = Math.max(0.6, B * 0.07);
    for (const sg of [1, -1]) {
      const y0 = sg * (hb - 0.3), y1 = sg * (hb - 0.3 - t);
      g.add(lathe(THREE, [[rIs + 0.3, y0], [ro, y0], [ro, y1], [rIs + 0.3, y1], [rIs + 0.3, y0]], M.rubber));
    }
  }
  const Z = Math.max(8, Math.floor((2 * Math.PI * pr) / (Dw * 1.35)));
  const ballGeo = new THREE.SphereGeometry(Dw / 2, 40, 30);
  g.add(ringOf(THREE, Z, pr, () => new THREE.Mesh(ballGeo, M.ball), -rowY));
  g.add(ringOf(THREE, Z, pr, () => new THREE.Mesh(ballGeo, M.ball), rowY, Math.PI / Z));
  // machined brass cage: centre ring + fingers between the balls of each row (as in the photo)
  g.add(boxRing(THREE, pr - Dw * 0.22, pr + Dw * 0.12, -Dw * 0.16, Dw * 0.16, cageM, 0.15));
  const fg = new THREE.BoxGeometry(Dw * 0.28, rowY * 2 + Dw * 0.6, Dw * 0.3);
  for (let i = 0; i < Z * 2; i++) {
    const a = (i / (Z * 2)) * Math.PI * 2 + Math.PI / (Z * 4);
    const f = new THREE.Mesh(fg, cageM);
    f.position.set((pr - Dw * 0.05) * Math.cos(a), 0, (pr - Dw * 0.05) * Math.sin(a));
    f.rotation.y = -a;
    g.add(f);
  }
  return g;
}

/* ------------------------------------------------------------------ roller bearings */
// Cylindrical roller bearing. opts.variant = NU | NJ | NUP | N | NF | NH (ribs differ per type).
// No variant = product page view (NU with the inner ring pulled out so the rollers show).
const CRB_RIBS = {
  NU: { o: [1, 1], i: [0, 0] },
  NJ: { o: [1, 1], i: [1, 0] },
  NUP: { o: [1, 1], i: [1, 0], loose: true },
  NH: { o: [1, 1], i: [1, 0], hj: true },
  N: { o: [0, 0], i: [1, 1] },
  NF: { o: [1, 0], i: [1, 1] },
  WOR: { o: [0, 0], i: [1, 1], noOuter: true, full: true }, // N..WOR: without outer ring, full complement
  NCVE: { o: [1, 1], i: [1, 0], full: true }, // NC..VE: full complement, locating in one direction
};
function cylindricalRoller(THREE, M, { d, D, B }, opts = {}) {
  const g = new THREE.Group();
  const base = String(opts.variant || '').replace(/_FULL$/, '');
  const v = CRB_RIBS[base] ? base : null;
  const R = CRB_RIBS[v || 'NU'];
  const full = /_FULL$/.test(opts.variant || '') || !!R.full; // full complement: no cage
  const sec = (D - d) / 2, hb = B / 2;
  // rollers sized to the real bearing: about half the section high and two thirds of the width long
  const Dw = Math.min(sec * 0.52, B * 0.9);
  const Lw = B * 0.66;
  const pr = (d + D) / 4;
  const rO = pr + Dw / 2, rI = pr - Dw / 2;
  const rib = Dw * 0.22, e = (B - Lw) / 2 - 0.2;
  const ch = 0.7;
  // outer ring: [ribL (-y side), ribR (+y side)]
  const op = [[D / 2 - ch, -hb], [D / 2, -hb + ch], [D / 2, hb - ch], [D / 2 - ch, hb]];
  if (R.o[1]) op.push([rO - rib, hb], [rO - rib, hb - e], [rO, hb - e]); else op.push([rO, hb]);
  if (R.o[0]) op.push([rO, -hb + e], [rO - rib, -hb + e], [rO - rib, -hb]); else op.push([rO, -hb]);
  op.push([D / 2 - ch, -hb]);
  if (!R.noOuter) g.add(lathe(THREE, op, M.ring));
  // inner ring (NUP / NH: narrower, the separate rib / angle ring takes the + side)
  const sep = R.loose;
  const yT = sep ? hb - e : hb;
  const ip = [[d / 2 + ch, -hb], [d / 2, -hb + ch], [d / 2, yT - ch], [d / 2 + ch, yT]];
  if (R.i[1]) ip.push([rI + rib, yT], [rI + rib, yT - e], [rI, yT - e]); else ip.push([rI, yT]);
  if (R.i[0]) ip.push([rI, -hb + e], [rI + rib, -hb + e], [rI + rib, -hb]); else ip.push([rI, -hb]);
  ip.push([d / 2 + ch, -hb]);
  const innerRing = lathe(THREE, ip, M.race);
  innerRing.position.y = v || ASSEMBLED ? 0 : B * 1.25;
  g.add(innerRing);
  if (R.loose) {
    // NUP: loose rib washer on the inner ring
    g.add(boxRing(THREE, d / 2 + 0.2, rI + rib, hb - e + 0.15, hb, M.race, 0.25));
  }
  if (R.hj) {
    // NH = NJ + HJ angle ring: L-shaped ring sitting on the inner ring
    // leg lies on the inner ring raceway, flange sits outside the inner ring face
    const t = Math.max(0.6, rib * 0.35), f = Math.max(1, e * 0.8);
    g.add(lathe(THREE, [[rI, hb - e + 0.15], [rI + t, hb - e + 0.15], [rI + t, hb], [rI + rib, hb], [rI + rib, hb + f], [d / 2 + ch, hb + f], [d / 2 + ch, hb], [rI, hb], [rI, hb - e + 0.15]], M.race));
  }
  const Z = full ? Math.floor((2 * Math.PI * pr) / (Dw * 1.04)) : Math.max(9, Math.floor((2 * Math.PI * pr) / (Dw * 1.32)));
  const rg = rollerGeo(THREE, Dw / 2, Dw / 2, Lw);
  g.add(ringOf(THREE, Z, pr, () => new THREE.Mesh(rg, M.roller)));
  if (!full) {
    const ct = Math.max(0.5, Math.min(1.3, e * 0.45));
    g.add(windowCage(THREE, M, pr, Z, Lw + ct * 1.6, ct, Math.max(0.5, (2 * Math.PI * pr) / Z - Dw * 1.04), 0, Dw * 0.26, M.brass));
  }
  return g;
}

// Spherical roller bearing. opts.variant: EA (steel cages, flangeless inner ring + guide ring),
// EM (machined brass cage, inner ring with retaining flanges), EAK / EMK (same, tapered bore 1:12).
function sphericalRoller(THREE, M, { d, D, B }, opts = {}) {
  const g = new THREE.Group();
  const vr = String(opts.variant || '');
  const typed = /^(EA|EM|EAK|EMK)$/.test(vr);
  const brass = vr.startsWith('EM');
  const taper = vr.endsWith('K');
  const cageM = brass ? M.brass : M.cage;
  const sec = (D - d) / 2, hb = B / 2;
  const rOut = D / 2, rIn = d / 2;
  const Rs = rOut - sec * 0.22;
  const Lw = Math.min(B * 0.4, sec * 0.62);
  const Dw = Lw * 0.85;
  const alpha = 0.2; // roller tilt
  const yc = Lw * 0.55;
  const pr = Math.sqrt(Math.max(1, (Rs - Dw / 2) ** 2 - yc * yc));
  const yS = Math.min(hb, Rs * 0.98), ch = 0.7;
  const sph = [];
  for (let i = 0; i <= 30; i++) { const y = yS - (2 * yS * i) / 30; sph.push([Math.sqrt(Rs * Rs - y * y), y]); }
  g.add(lathe(THREE, [[rOut - ch, -hb], [rOut, -hb + ch], [rOut, hb - ch], [rOut - ch, hb], [Math.sqrt(Rs * Rs - yS * yS), hb], ...sph, [Math.sqrt(Rs * Rs - yS * yS), -hb], [rOut - ch, -hb]], M.ring));
  // everything inside the outer ring swivels as one unit (self-aligning), shown tilted
  const outerOnly = g;
  const inside = new THREE.Group();
  // inner ring: two inclined raceways + centre rib
  const rIr = pr - Dw / 2;
  const tb = taper ? B / 24 : 0; // 1:12 taper on the diameter = B/24 on the radius
  const fl = brass ? Dw * 0.22 : 0; // retaining flanges (brass cage design)
  inside.add(lathe(THREE, [[rIn + tb + ch, hb], [rIn + tb, hb - ch], [rIn, -hb + ch], [rIn + ch, -hb], [rIr - Dw * 0.25, -hb], [rIr - Dw * 0.25 + fl, -hb + 1.2], [rIr, -yc - Lw * 0.4], [rIr + Dw * 0.12, -yc + Lw * 0.45], [rIr + Dw * 0.28, -0.8], [rIr + Dw * 0.28, 0.8], [rIr + Dw * 0.12, yc - Lw * 0.45], [rIr, yc + Lw * 0.4], [rIr - Dw * 0.25 + fl, hb - 1.2], [rIr - Dw * 0.25, hb], [rIn + tb + ch, hb]], M.race));
  const Z = Math.max(10, Math.floor((2 * Math.PI * pr) / (Dw * 1.18)));
  const rg = rollerGeo(THREE, Dw / 2 * 0.9, Dw / 2 * 0.9, Lw, Dw * 0.08);
  for (const s of [1, -1]) {
    inside.add(ringOf(THREE, Z, pr, (i, a) => {
      const m = new THREE.Mesh(rg, M.roller);
      const tilt = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(-Math.sin(a), 0, Math.cos(a)), -s * alpha);
      m.quaternion.copy(tilt);
      return m;
    }, s * yc, s > 0 ? 0 : Math.PI / Z));
  }
  inside.add(boxRing(THREE, pr - Dw * 0.42, pr - Dw * 0.12, -Lw * 0.2, Lw * 0.2, cageM, 0.3));
  // pressed steel window cages, one per row
  const barG = new THREE.BoxGeometry(Dw * 0.16, Lw * 0.8, Dw * 0.5);
  for (const s of [1, -1]) {
    for (let i = 0; i < Z; i++) {
      const a = (i / Z) * Math.PI * 2 + (s > 0 ? Math.PI / Z : 0);
      const b = new THREE.Mesh(barG, cageM);
      b.position.set(pr * Math.cos(a), s * yc, pr * Math.sin(a));
      b.quaternion.setFromAxisAngle(new THREE.Vector3(-Math.sin(a), 0, Math.cos(a)), -s * alpha);
      b.rotateY(-a);
      inside.add(b);
    }
  }
  inside.rotation.z = ASSEMBLED || typed ? 0 : 0.55;
  outerOnly.add(inside);
  return g;
}

function taperRoller(THREE, M, { d, D, B }) {
  const g = new THREE.Group();
  const hb = B / 2, sec = (D - d) / 2;
  const Lw = B * 0.72;
  const r0 = sec * 0.16, r1 = sec * 0.21; // small / large end radius
  const alpha = 0.22; // cone half angle
  const pr = (d + D) / 4;
  const ch = 0.7;
  // cup (outer ring) with tapered raceway
  const cupIn0 = pr + r0 + Lw / 2 * Math.tan(alpha) * 0, cupR0 = pr + r1 * 0.9 - Lw / 2 * Math.tan(alpha), cupR1 = pr + r1 * 0.9 + Lw / 2 * Math.tan(alpha);
  g.add(lathe(THREE, [[D / 2 - ch, -hb + 1.2], [D / 2, -hb + 1.2 + ch], [D / 2, hb - ch], [D / 2 - ch, hb], [cupR1, hb], [cupR0, -hb + 1.2], [D / 2 - ch, -hb + 1.2]], M.ring));
  // the cone assembly (cone + rollers + cage) lifts out of the cup, shown separated like the photo
  const cone = new THREE.Group();
  const cup = g;
  // cone (inner ring) with ribs
  const coR0 = pr - r0 * 0.9 - Lw / 2 * Math.tan(alpha), coR1 = pr - r1 * 0.9 + Lw / 2 * Math.tan(alpha);
  cone.add(lathe(THREE, [[d / 2 + ch, hb], [d / 2, hb - ch], [d / 2, -hb + ch], [d / 2 + ch, -hb], [coR0 + r0 * 0.5, -hb], [coR0 + r0 * 0.5, -hb + 1.6], [coR0, -Lw / 2], [coR1, Lw / 2], [coR1 + r1 * 0.7, Lw / 2 + 0.4], [coR1 + r1 * 0.7, hb], [d / 2 + ch, hb]], M.race));
  const Z = Math.max(12, Math.floor((2 * Math.PI * pr) / (r1 * 2.55)));
  const rg = rollerGeo(THREE, r0, r1, Lw / Math.cos(alpha) * 0.96, 0, 0.12);
  cone.add(ringOf(THREE, Z, pr, (i, a) => {
    const m = new THREE.Mesh(rg, M.roller);
    m.quaternion.setFromAxisAngle(new THREE.Vector3(-Math.sin(a), 0, Math.cos(a)), -alpha);
    return m;
  }));
  // pressed window cage: two end rings joined by bars between the rollers
  cone.add(boxRing(THREE, pr + r1 * 0.85, pr + r1 * 1.15, Lw / 2 - 0.4, Lw / 2 + 0.6, M.cage, 0.2));
  cone.add(boxRing(THREE, pr + r0 * 0.3 - Lw * Math.tan(alpha) * 0.5, pr + r0 * 0.7 - Lw * Math.tan(alpha) * 0.5, -Lw / 2 - 0.6, -Lw / 2 + 0.4, M.cage, 0.2));
  const bar = new THREE.BoxGeometry(r1 * 0.35, Lw / Math.cos(alpha), r1 * 0.3);
  for (let i = 0; i < Z; i++) {
    const a = ((i + 0.5) / Z) * Math.PI * 2;
    const b = new THREE.Mesh(bar, M.cage);
    b.position.set((pr + r1 * 0.55) * Math.cos(a), 0, (pr + r1 * 0.55) * Math.sin(a));
    b.quaternion.setFromAxisAngle(new THREE.Vector3(-Math.sin(a), 0, Math.cos(a)), -alpha);
    b.rotateY(-a);
    cone.add(b);
  }
  cone.position.y = ASSEMBLED ? 0 : B * 1.05;
  cup.add(cone);
  return g;
}

/* ------------------------------------------------------------------ needle bearings */
function needleBearing(THREE, M, { d, D, B }, opts = {}) {
  const { full = false, inner = true } = opts;
  const g = new THREE.Group();
  const hb = B / 2, sec = (D - d) / 2;
  const Dw = Math.max(1.5, Math.min(((D - (opts.Fw || (inner ? d + sec * 0.62 : d))) / 2) * 0.55, 4));
  const Fw = opts.Fw && opts.Fw > d && opts.Fw < D ? opts.Fw : d + sec * (inner ? 0.62 : 0); // diameter under needles
  const rI = (inner ? Fw : d) / 2;
  const pr = rI + Dw / 2;
  const rO = pr + Dw / 2;
  const Lw = B * 0.84;
  const ch = 0.6;
  // machined outer ring with integral ribs + lubrication groove and hole
  g.add(lathe(THREE, [[D / 2 - ch, -hb], [D / 2, -hb + ch], [D / 2, -1.6], [D / 2 - 0.6, -1.2], [D / 2 - 0.6, 1.2], [D / 2, 1.6], [D / 2, hb - ch], [D / 2 - ch, hb], [rO - Dw * 0.22, hb], [rO - Dw * 0.22, Lw / 2 + 0.15], [rO, Lw / 2 + 0.15], [rO, -Lw / 2 - 0.15], [rO - Dw * 0.22, -Lw / 2 - 0.15], [rO - Dw * 0.22, -hb], [D / 2 - ch, -hb]], M.ring));
  const hole = new THREE.Mesh(new THREE.CylinderGeometry(B * 0.06, B * 0.06, (D / 2 - rO) * 1.04, 20), M.dark);
  hole.rotation.z = Math.PI / 2; hole.position.set((D / 2 + rO) / 2, 0, 0); g.add(hole);
  if (inner) {
    const ir = lathe(THREE, [[d / 2 + ch, hb], [d / 2, hb - ch], [d / 2, -hb + ch], [d / 2 + ch, -hb], [rI, -hb], [rI, hb], [d / 2 + ch, hb]], M.race);
    if (opts.showNeedles && !ASSEMBLED) ir.position.y = B * 1.15; // inner ring is separable: shown pulled out so the needles show
    g.add(ir);
  }
  const Z = Math.max(12, Math.floor((2 * Math.PI * pr) / (Dw * (full ? 1.02 : 1.38))));
  const ng = rollerGeo(THREE, Dw / 2, Dw / 2, Lw, 0, 0.35);
  g.add(ringOf(THREE, Z, pr, () => new THREE.Mesh(ng, M.roller)));
  if (!full) g.add(windowCage(THREE, M, pr, Z, Lw + 1.4, 0.7, Math.max(0.4, (2 * Math.PI * pr) / Z - Dw * 1.02), 0, Dw * 0.25));
  return g;
}

function needleBush(THREE, M, { d, D, B }, opts = {}) {
  const { full = false, closed = false } = opts;
  const g = new THREE.Group();
  const hb = B / 2, t = Math.max(0.5, (D - d) / 2 * 0.22);
  const Dw = Math.max(1.5, (D - d) / 2 - t * 1.2);
  const pr = d / 2 + Dw / 2;
  const Lw = B - 2 * t - 1;
  // drawn steel cup with turned-in lips on both ends
  if (closed) {
    // closed end: the drawn cup's bottom covers the whole end (+Y side)
    g.add(lathe(THREE, [[0.01, hb], [D / 2 - t * 0.6, hb], [D / 2, hb - t * 0.6], [D / 2, -hb + t * 0.6], [D / 2 - t * 0.6, -hb], [pr + 0.2, -hb], [pr + 0.2, -hb + t], [D / 2 - t, -hb + t], [D / 2 - t, hb - t], [0.01, hb - t], [0.01, hb]], M.ring));
  } else {
    g.add(lathe(THREE, [[pr + 0.2, hb], [D / 2 - t * 0.6, hb], [D / 2, hb - t * 0.6], [D / 2, -hb + t * 0.6], [D / 2 - t * 0.6, -hb], [pr + 0.2, -hb], [pr + 0.2, -hb + t], [D / 2 - t, -hb + t], [D / 2 - t, hb - t], [pr + 0.2, hb - t], [pr + 0.2, hb]], M.ring));
  }
  const Z = Math.max(12, Math.floor((2 * Math.PI * pr) / (Dw * (full ? 1.03 : 1.35))));
  const ng = rollerGeo(THREE, Dw / 2, Dw / 2, full ? Lw + 0.6 : Lw, 0, 0.35);
  g.add(ringOf(THREE, Z, pr, () => new THREE.Mesh(ng, M.roller)));
  if (!full) g.add(windowCage(THREE, M, pr, Z, Lw + 0.8, 0.45, Math.max(0.35, (2 * Math.PI * pr) / Z - Dw * 1.02), 0, Dw * 0.25));
  return g;
}

function thrustBearing(THREE, M, { d, D, B }, opts = {}) {
  const v = String(opts.variant || '');
  const typed = /^A[XR]Z?$/.test(v);
  const roller = v.startsWith('AR'), two = v.endsWith('Z');
  const g = new THREE.Group();
  const rIn = d / 2, rOut = D / 2;
  const tW = typed ? Math.max(0.6, B * (two ? 0.22 : 0.3)) : Math.max(1, B * 0.2); // washer thickness
  const Dw = typed ? Math.max(1.2, B - (two ? 2 : 1) * tW - 0.3) : Math.max(1.5, B - 2 * tW - 0.4);
  const yW = Dw / 2 + tW / 2 + 0.15;
  g.add(boxRing(THREE, rIn, rOut, -yW - tW / 2, -yW + tW / 2, M.ring, 0.4));
  if (!typed || two) {
    const top = boxRing(THREE, rIn, rOut, yW - tW / 2, yW + tW / 2, M.race, 0.4);
    if (!typed) top.position.y = (rOut - rIn) * 0.9; // overview: lifted so the needles can be seen
    g.add(top);
  }
  if (typed && two) g.add(boxRing(THREE, rOut - 0.1, rOut + 0.35, -yW - tW / 2, yW + tW / 2, M.cage, 0.1)); // retaining steel ring
  // radial needles (AX) or rollers (AR) in a flat cage
  const Lw = (rOut - rIn) * (roller ? 0.5 : 0.66);
  const pr = (rIn + rOut) / 2;
  const Z = Math.max(16, Math.floor((2 * Math.PI * (rIn + 1)) / (Dw * 1.25)));
  const ng = rollerGeo(THREE, Dw / 2, Dw / 2, Lw, 0, 0.35);
  g.add(ringOf(THREE, Z, pr, (i, a) => {
    const m = new THREE.Mesh(ng, M.roller);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(Math.cos(a), 0, Math.sin(a)));
    return m;
  }));
  g.add(boxRing(THREE, rIn + 0.5, rIn + (rOut - rIn) * 0.16, -Dw * 0.22, Dw * 0.22, M.cage, 0.2));
  g.add(boxRing(THREE, rOut - (rOut - rIn) * 0.16, rOut - 0.5, -Dw * 0.22, Dw * 0.22, M.cage, 0.2));
  return g;
}

function thrustPlates(THREE, M, { d, D, B }) {
  const g = new THREE.Group();
  // a thick plate with a thin plate resting on it, slightly offset to show both
  g.add(boxRing(THREE, d / 2, D / 2, -B / 2, B / 2, M.race, 0.3));
  return g;
}

function combined(THREE, M, { d, D, B }, opts = {}) {
  const v = opts.variant;
  const g = new THREE.Group();
  const radialB = B * 0.62;
  // RAX 400 / RAXPZ 500: the shaft is the raceway of the radial needles (no inner ring)
  const nb = needleBearing(THREE, M, { d, D: D * 0.86, B: radialB }, { inner: !(v === 'RAX' || v === 'RAXPZ') });
  nb.position.y = -B / 2 + radialB / 2;
  g.add(nb);
  const th = thrustBearing(THREE, M, { d: d + 2, D, B: B - radialB - 0.5 }, v === 'RAX' ? { variant: 'AXZ' } : v === 'RAXPZ' ? { variant: 'ARZ' } : {});
  th.position.y = B / 2 - (B - radialB) / 2;
  g.add(th);
  return g;
}

function needleSet(THREE, M, { d, D, B }, opts = {}) {
  const g = new THREE.Group();
  const v = opts.variant;
  if (v === 'FLAT' || v === 'ROUND') {
    // one needle roller to ISO 3096: flat end with chamfer, or rounded end
    const r = Math.max(1.5, (D - d) / 2) / 2, L = Math.max(B, r * 7);
    let geo;
    if (v === 'FLAT') geo = rollerGeo(THREE, r, r, L, 0, 0.35);
    else {
      const pts = [[0, -L / 2]];
      for (let i = 1; i <= 10; i++) { const a = -Math.PI / 2 + (Math.PI / 2) * (i / 10); pts.push([r * Math.cos(a), -L / 2 + r + r * Math.sin(a)]); }
      for (let i = 0; i <= 10; i++) { const a = (Math.PI / 2) * (i / 10); pts.push([r * Math.cos(a), L / 2 - r + r * Math.sin(a)]); }
      geo = new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(Math.max(0.001, x), y)), 40);
      geo.computeVertexNormals();
    }
    const m = new THREE.Mesh(geo, M.roller);
    m.rotation.z = Math.PI / 2;
    g.add(m);
    return g;
  }
  const Dw = (D - d) / 2;
  const pr = d / 2 + Dw / 2;
  const Z = Math.floor((2 * Math.PI * pr) / (Dw * 1.01));
  const ng = rollerGeo(THREE, Dw / 2, Dw / 2, B, 0, 0.4);
  g.add(ringOf(THREE, Z, pr, () => new THREE.Mesh(ng, M.roller)));
  return g;
}

function bottomRoller(THREE, M, { d, D, B }, opts = {}) {
  // UN bottom roller bearing (ring spinning frames): crowned outer ring with lips, caged needles,
  // inner ring wider than the outer ring (B1) with knurled flanges, holder cap with grease nipple.
  const g = new THREE.Group();
  const B1 = opts.B1 && opts.B1 > B ? opts.B1 : B * 1.3;
  const hb = B / 2, hb1 = B1 / 2, sec = (D - d) / 2, ch = 0.5;
  const holder = String(opts.variant || '').toUpperCase();
  const rIn = d / 2;
  const ri = rIn + sec * 0.3; // inner ring raceway
  const roIn = D / 2 - sec * 0.3; // outer ring bore (needle raceway)
  const Dw = roIn - ri, pr = ri + Dw / 2;
  const Lw = B * 0.74, lip = (B - Lw) / 2;
  // outer ring: crowned outside, lips at both ends retain the needles
  const od = [];
  for (let i = 0; i <= 16; i++) { const y = -hb + ch + ((B - 2 * ch) * i) / 16; od.push([D / 2 - 0.35 * (1 - Math.cos((Math.PI * (y + hb)) / B) ** 2) * 0 - 0.3 * ((2 * y) / B) ** 2, y]); }
  g.add(lathe(THREE, [[roIn - Dw * 0.38, -hb], [D / 2 - 0.3 - ch, -hb], ...od, [D / 2 - 0.3 - ch, hb], [roIn - Dw * 0.38, hb], [roIn - Dw * 0.38, hb - lip], [roIn, hb - lip], [roIn, -hb + lip], [roIn - Dw * 0.38, -hb + lip], [roIn - Dw * 0.38, -hb]], M.ring));
  // inner ring: raceway under the needles, flanges outside the outer ring with knurled OD
  const rf = roIn - Dw * 0.45; // flange OD, just inside the outer ring lip
  const fw = Math.max(0.8, hb1 - hb - 0.25);
  g.add(lathe(THREE, [[rIn + ch, -hb1], [rf - ch, -hb1], [rf, -hb1 + ch], [rf, -hb1 + fw], [ri, -hb1 + fw], [ri, hb1 - fw], [rf, hb1 - fw], [rf, hb1 - ch], [rf - ch, hb1], [rIn + ch, hb1], [rIn, hb1 - ch], [rIn, -hb1 + ch], [rIn + ch, -hb1]], M.race));
  const kg = new THREE.BoxGeometry(0.22, fw * 0.9, 0.18);
  const nk = Math.max(48, Math.round((2 * Math.PI * rf) / 0.7));
  for (const sy of [1, -1]) g.add(ringOf(THREE, nk, rf + 0.05, (i, a) => { const m = new THREE.Mesh(kg, M.dark); m.rotation.y = -a + 0.5; return m; }, sy * (hb1 - fw / 2)));
  // needles in a steel cage
  const Z = Math.max(12, Math.floor((2 * Math.PI * pr) / (Dw * 1.38)));
  const ng = rollerGeo(THREE, Dw / 2, Dw / 2, Lw - 0.6, 0, 0.35);
  g.add(ringOf(THREE, Z, pr, () => new THREE.Mesh(ng, M.roller)));
  g.add(windowCage(THREE, M, pr, Z, Lw, 0.6, Math.max(0.4, (2 * Math.PI * pr) / Z - Dw * 1.02), 0, Dw * 0.25));
  // holder cap clamped over the top of the outer ring (top = -Z in the viewer)
  const capT = 1.8, span = holder ? 1.9 : 0;
  const capY = hb + 1.2; // cap overhangs the outer ring faces so its turned-down edges clear the ring
  if (holder) {
    const r0 = D / 2 + 0.05, r1 = r0 + capT; // sits just on the crown, never inside the outer ring
    const capProfile = [[r0, -capY], [r1, -capY], [r1, capY], [r0, capY], [r0, -capY]];
    g.add(lathe(THREE, capProfile, M.rubber, 64, Math.PI - span / 2, span));
    // turned-down edges gripping the outer ring faces
    // (they stop at the cap's inner radius r0 so no surface overlaps the cap: no flicker)
    for (const sy of [1, -1]) { const ya = sy > 0 ? capY - 0.9 : -capY, yb = sy > 0 ? capY : -capY + 0.9; g.add(lathe(THREE, [[roIn + Dw * 0.2, ya], [r0, ya], [r0, yb], [roIn + Dw * 0.2, yb], [roIn + Dw * 0.2, ya]], M.rubber, 48, Math.PI - span * 0.35, span * 0.7)); }
    if (holder === 'SL') {
      // side lugs: legs at both ends of the cap
      const B2 = opts.B2 && opts.B2 > B ? opts.B2 : B + 4;
      const lh = Math.max(2.5, r1 - rf - 0.6); // legs hang beside the outer ring, down to the flange
      for (const sy of [1, -1]) { const lug = new THREE.Mesh(new THREE.BoxGeometry(D * 0.3, 1.1, lh), M.rubber); lug.position.set(0, sy * (B2 / 2 - 0.55), -(r1 - lh / 2)); g.add(lug); }
    } else if (holder === 'CL') {
      // central lug standing up from the middle of the cap (fits the recess in the roller stand)
      const lug = new THREE.Mesh(new THREE.BoxGeometry(D * 0.36, 5.9, 3.2), M.rubber); lug.position.set(D * 0.22, 0, -(r1 + 1.4)); g.add(lug);
    } else if (holder === 'PIN') {
      const pin = new THREE.Mesh(new THREE.CylinderGeometry(1.25, 1.25, 4, 18), M.race); pin.rotation.x = Math.PI / 2; pin.position.set(D * 0.22, 0, -(r1 + 2)); g.add(pin);
    }
  }
  // grease nipple through the holder into the outer ring
  const nip = new THREE.Group();
  const hex = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 2.1, 2.2, 6), M.ring);
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.2, 2.2, 20), M.ring); neck.position.y = 2.1;
  const head = new THREE.Mesh(new THREE.SphereGeometry(1.45, 20, 14), M.race); head.position.y = 3.6;
  nip.add(hex, neck, head);
  nip.position.set(0, 0, -(D / 2 + 0.9 + (holder ? capT : 0)));
  nip.rotation.x = -Math.PI / 2;
  g.add(nip);
  return g;
}

// Track roller parts shared by the yoke and stud types: thick crowned outer ring (R 500 profile,
// exaggerated slightly so it shows), needles with cage or full complement, lip seals (-EE).
function trackRoller(THREE, M, { D, C, rr, y0 = 0 }, { full = false, sealed = false } = {}) {
  const g = new THREE.Group();
  const hc = C / 2, ch = Math.min(0.8, C / 12);
  const rb = D / 2 - D * 0.13; // outer ring bore (thick-walled ring)
  const crown = [];
  for (let i = 0; i <= 18; i++) { const y = -hc + ch + ((C - 2 * ch) * i) / 18; crown.push([D / 2 - D * 0.012 * ((2 * y) / C) ** 2, y0 + y]); }
  g.add(lathe(THREE, [[rb, y0 - hc], [D / 2 - D * 0.012 - ch, y0 - hc], ...crown, [D / 2 - D * 0.012 - ch, y0 + hc], [rb, y0 + hc], [rb, y0 - hc]], M.ring));
  const Dw = rb - rr, pr = rr + Dw / 2, Lw = C - (sealed ? 2.4 : 1.4);
  const Z = Math.max(12, Math.floor((2 * Math.PI * pr) / (Dw * (full ? 1.03 : 1.38))));
  const ng = rollerGeo(THREE, Dw / 2 * 0.97, Dw / 2 * 0.97, full ? Lw : Lw - 1, 0, 0.35);
  const ring = ringOf(THREE, Z, pr, () => new THREE.Mesh(ng, M.roller)); ring.position.y = y0; g.add(ring);
  if (!full) { const cg = windowCage(THREE, M, pr, Z, Lw, 0.5, Math.max(0.35, (2 * Math.PI * pr) / Z - Dw * 1.02), 0, Dw * 0.25); cg.position.y = y0; g.add(cg); }
  if (sealed) for (const sy of [1, -1]) g.add(boxRing(THREE, rr + 0.1, rb + 0.05, y0 + sy * hc - (sy > 0 ? 0.9 : 0), y0 + sy * hc + (sy > 0 ? 0 : 0.9), M.rubber, 0.2));
  return { g, rb, hc };
}

// Yoke type track roller NATR / NATV (-EE): inner ring (width B), thrust washers both sides (OD d2).
function camYoke(THREE, M, { d, D, B }, opts = {}) {
  const v = String(opts.variant || '');
  const full = v.startsWith('NATV'), sealed = v.endsWith('EE');
  const C = opts.C && opts.C < B ? opts.C : B - 1;
  const d2 = opts.d2 && opts.d2 > d ? opts.d2 : D * 0.78;
  const g = new THREE.Group();
  const hb = B / 2, ch = 0.5;
  const rr = d / 2 + (D - d) * 0.16; // inner ring raceway
  const tr = trackRoller(THREE, M, { D, C, rr }, { full, sealed });
  g.add(tr.g);
  g.add(lathe(THREE, [[d / 2 + ch, hb], [d / 2, hb - ch], [d / 2, -hb + ch], [d / 2 + ch, -hb], [rr, -hb], [rr, hb], [d / 2 + ch, hb]], M.race));
  const tw = Math.max(0.4, (B - C) / 2 - 0.1);
  for (const sy of [1, -1]) g.add(boxRing(THREE, rr, d2 / 2, sy > 0 ? hb - tw : -hb, sy > 0 ? hb : -hb + tw, M.ring, 0.15));
  return g;
}

// Stud type track roller KR / KR-EE / KRV-EE: heavy stud (fit diameter d1) with head flange and
// mounting slot, roller (width C), thrust washer (OD d2), shank with thread G over length IG.
function camStud(THREE, M, { d, D, B }, opts = {}) {
  const v = String(opts.variant || '');
  const full = v.startsWith('KRV'), sealed = /EE/.test(v);
  const d1 = d, C = opts.C || Math.min(D * 0.44, B * 0.36), B1 = opts.B1 && opts.B1 > C ? opts.B1 : C + 1.2;
  const d2 = opts.d2 && opts.d2 > d1 ? opts.d2 : D * 0.78, IG = opts.IG || (B - B1) * 0.5;
  const g = new THREE.Group();
  const top = B / 2; // head face
  const lip = (B1 - C) / 2; // head flange / washer thickness
  const rr = d1 / 2 + (D - d1) * 0.12; // raceway on the stud
  const yc = top - lip - C / 2; // roller centre
  const tr = trackRoller(THREE, M, { D, C, rr, y0: yc }, { full, sealed });
  g.add(tr.g);
  const ch = 0.5, rs = d1 / 2;
  const yw = top - B1; // washer outer face
  // stud body: head flange (d2) + raceway + shank to the end
  g.add(lathe(THREE, [[0.01, top], [d2 / 2 - ch, top], [d2 / 2, top - ch], [d2 / 2, top - lip], [rr, top - lip], [rr, yw + lip * 0.4], [rs, yw + lip * 0.4], [rs, -top + ch], [rs - ch, -top], [0.01, -top]], M.race));
  // thrust washer
  g.add(boxRing(THREE, rs + 0.05, d2 / 2, yw, yw + lip * 0.95, M.ring, 0.15));
  // mounting slot and lubrication hole in the head face
  const slot = new THREE.Mesh(new THREE.BoxGeometry(d2 * 0.62, 0.8, Math.max(0.8, d1 * 0.16)), M.rubber); slot.position.y = top - 0.36; if (!CUT) g.add(slot);
  const lh = new THREE.Mesh(new THREE.CylinderGeometry(d1 * 0.12, d1 * 0.12, 0.3, 20), M.dark); lh.position.y = top + 0.12; g.add(lh);
  // thread: fine rings over IG
  const pitch = Math.max(0.6, d1 * 0.15), nT = Math.max(4, Math.floor((IG - 0.6) / pitch));
  const tg = new THREE.TorusGeometry(rs - pitch * 0.1, pitch * 0.22, 6, 40);
  for (let i = 0; i < nT; i++) { const m = new THREE.Mesh(tg, M.ring); m.rotation.x = Math.PI / 2; m.position.y = -top + 0.6 + pitch / 2 + i * pitch; g.add(m); }
  return g;
}

/* ------------------------------------------------------------------ housed units (insert + housing) */
// Insert bearing: spherical OD outer ring, wide inner ring, seals with flingers, and the shaft lock
// (set screws, eccentric locking collar or adapter sleeve). Axis = Y, bearing centre at the origin.
function insertBearing(THREE, M, ins) {
  const g = new THREE.Group();
  const d = ins.d, D = ins.D, C = ins.C || D * 0.3;
  const sec = (D - d) / 2;
  const hc = C / 2;
  const roIn = D / 2 - sec * 0.24; // outer ring bore
  const riOut = d / 2 + sec * 0.26; // inner ring OD
  // outer ring, spherical outside diameter
  const od = [];
  for (let i = 0; i <= 24; i++) { const y = hc - (C * i) / 24; od.push([Math.sqrt((D / 2) ** 2 - y * y), y]); }
  const ch = Math.min(0.8, C / 12);
  g.add(lathe(THREE, [[roIn, hc], ...od, [roIn, -hc], [roIn, hc]], M.ring));
  // balls (hidden behind the seals, seen from an angle through the gap)
  const pr = (roIn + riOut) / 2, Dw = (roIn - riOut) * 0.95;
  const Z = Math.max(7, Math.floor((2 * Math.PI * pr) / (Dw * 1.4)));
  const ballGeo = new THREE.SphereGeometry(Dw / 2, 28, 20);
  g.add(ringOf(THREE, Z, pr, () => new THREE.Mesh(ballGeo, M.ball), 0));
  // seals + flingers on both faces
  for (const s of [1, -1]) {
    const y = s * (hc - 0.5);
    g.add(boxRing(THREE, riOut + 0.4, roIn + 0.1, Math.min(y, y - s * 1.2), Math.max(y, y - s * 1.2), M.rubber, 0.3));
    const yf = s * (hc + 0.25);
    g.add(boxRing(THREE, riOut + 0.2, roIn - sec * 0.08, Math.min(yf, yf + s * 0.45), Math.max(yf, yf + s * 0.45), M.shield, 0.15));
  }
  // inner ring: short side S, long side S1 (or symmetric B/2)
  const Bi = ins.Bi || C * 1.6;
  const sShort = ins.S && ins.S < Bi ? ins.S : Bi / 2;
  const sLong = Bi - sShort;
  const taper = ins.lock === 'adapter';
  const tb = taper ? Bi / 24 : 0;
  g.add(lathe(THREE, [[d / 2 + tb + ch, sLong], [riOut - ch, sLong], [riOut, sLong - ch], [riOut, -sShort + ch], [riOut - ch, -sShort], [d / 2 + ch, -sShort], [d / 2, -sShort + ch], [d / 2 + tb, sLong - ch], [d / 2 + tb + ch, sLong]], M.race));
  const socket = (r, y, a, size) => {
    const ss = new THREE.Group();
    const body = new THREE.Mesh(new THREE.CylinderGeometry(size, size, 1.2, 20), M.dark);
    const hex = new THREE.Mesh(new THREE.CylinderGeometry(size * 0.5, size * 0.5, 1.4, 6), M.rubber);
    ss.add(body, hex);
    ss.position.set(r * Math.cos(a), y, r * Math.sin(a));
    ss.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(Math.cos(a), 0, Math.sin(a)));
    return ss;
  };
  if (ins.lock === 'setscrew') {
    // two set screws, 120° apart, in the long side of the inner ring
    const y = hc + (sLong - hc) / 2;
    const sz = Math.max(1.8, d * 0.14);
    for (const a of [-Math.PI / 2 - 1.05, -Math.PI / 2 + 1.05]) g.add(socket(riOut - 0.4, y, a, sz));
  } else if (ins.lock === 'collar') {
    // eccentric locking collar on the extended inner ring, with one set screw
    const B2 = ins.B2 || Bi * 0.45, d1 = ins.d1 || riOut * 2 + sec * 0.7;
    const y0 = sLong - 0.2, y1 = y0 + B2 * 0.92;
    const coll = new THREE.Group();
    coll.add(boxRing(THREE, riOut - sec * 0.02, d1 / 2, y0, y1, M.ring, 0.7));
    coll.position.x = sec * 0.03; // eccentric
    g.add(coll);
    g.add(socket(d1 / 2 - 0.3, (y0 + y1) / 2, -Math.PI / 2, Math.max(1.8, d * 0.12)));
    // shaft-side bore of the collar
    g.add(lathe(THREE, [[d / 2, y0], [riOut - sec * 0.02, y0], [riOut - sec * 0.02, y1], [d / 2, y1], [d / 2, y0]], M.race));
  } else if (taper) {
    // adapter sleeve through the bore and lock nut on the long side
    const t = Math.max(1.2, d * 0.05);
    const ys = sLong + Bi * 0.45;
    g.add(lathe(THREE, [[d / 2 - t, -sShort - 2], [d / 2, -sShort - 2], [d / 2 + tb, sLong], [d / 2 + t * 0.4, ys], [d / 2 - t, ys], [d / 2 - t, -sShort - 2]], M.ring));
    const nutR = riOut + sec * 0.35;
    g.add(boxRing(THREE, d / 2 + t * 0.4, nutR, sLong + 0.3, sLong + Bi * 0.4, M.dark, 0.6));
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2;
      const slot = new THREE.Mesh(new THREE.BoxGeometry(1.2, Bi * 0.4 + 0.2, 2.2), M.rubber);
      slot.position.set((nutR - 0.5) * Math.cos(a), sLong + 0.3 + Bi * 0.2, (nutR - 0.5) * Math.sin(a));
      slot.rotation.y = -a;
      g.add(slot);
    }
  }
  return g;
}

// Housing parts are modelled in a natural frame (X right, Y up, Z = shaft axis) and turned so the
// shaft axis becomes the group's Y axis like every other bearing model.
function natural(THREE) { const n = new THREE.Group(); n.rotation.x = -Math.PI / 2; return n; }
function ext(THREE, shape, depth, mat, z0 = 0, bevel = 0.8) {
  const geo = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 2, curveSegments: 48 });
  geo.translate(0, 0, z0);
  return new THREE.Mesh(geo, mat);
}
const circlePath = (THREE, x, y, r) => { const p = new THREE.Path(); p.absarc(x, y, r, 0, Math.PI * 2, true); return p; };
function hullShape(THREE, circles) {
  // convex outline around several circles [x, y, r]
  const pts = [];
  for (const [x, y, r] of circles) for (let i = 0; i < 72; i++) { const a = (i / 72) * Math.PI * 2; pts.push([x + r * Math.cos(a), y + r * Math.sin(a)]); }
  pts.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lower = [], upper = [];
  for (const p of pts) { while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], p) <= 0) lower.pop(); lower.push(p); }
  for (const p of pts.slice().reverse()) { while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], p) <= 0) upper.pop(); upper.push(p); }
  const hull = lower.slice(0, -1).concat(upper.slice(0, -1));
  const s = new THREE.Shape(); s.moveTo(hull[0][0], hull[0][1]); for (const p of hull.slice(1)) s.lineTo(p[0], p[1]); s.closePath();
  return s;
}
function nipple(THREE, M, x, y, z, dir = [0, 1, 0]) {
  const n = new THREE.Group();
  const hex = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 2.6, 3, 6), M.ring); hex.position.y = 1.5;
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 1.3, 3, 16), M.race); neck.position.y = 4;
  const head = new THREE.Mesh(new THREE.SphereGeometry(2, 20, 14), M.race); head.position.y = 6;
  n.add(hex, neck, head);
  n.position.set(x, y, z);
  n.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(...dir).normalize());
  return n;
}
const boltHole = (txt) => { const m = String(txt || '').match(/[MN]\s*(\d+)/i) || String(txt || '').match(/^(\d+)/); return m ? +m[1] + 1.5 : null; };

function housedUnit(THREE, M, size, opts = {}) {
  const kind = opts.kind;
  const ins = { d: size.d, D: size.D, C: size.B * 0.42, Bi: size.B, lock: 'setscrew', ...(opts.ins || {}) };
  const h = opts.h || {};
  const g = new THREE.Group();
  if (!kind) { // product page overview: set screw insert in a pillow block
    return housedUnit(THREE, M, size, { kind: 'pillow', ins, h: {} });
  }
  g.add(insertBearing(THREE, M, ins));
  if (kind === 'insert') return g;
  const D = ins.D, Rb = D / 2 + 0.15; // housing bore (spherical seat)
  const n = natural(THREE);
  const boss = (R, z0, z1) => { const b = lathe(THREE, [[Rb, z0], [R - 1, z0], [R, z0 + 1], [R, z1 - 1], [R - 1, z1], [Rb, z1], [Rb, z0]], M.housing); b.rotation.x = Math.PI / 2; return b; };
  if (kind === 'pillow' || kind === 'tapped') {
    const H = h.H || D * 0.6, L = h.L || D * 2.5, A = h.A || ins.C * 2.4, H1 = h.H1 || H * 0.4, H2 = h.H2 || H + D * 0.62;
    const J = h.J || L * 0.75, N = h.N || A * 0.36, N1 = h.N1 || N * 1.6;
    const R = Math.max(H2 - H, Rb + 3);
    const W = Math.min(A, ins.C * 1.9 + 4); // body (boss) width
    // foot: top-view outline with the bolt slots, extruded upward
    const foot = new THREE.Shape();
    const rr = A * 0.18;
    foot.moveTo(-L / 2 + rr, -A / 2); foot.lineTo(L / 2 - rr, -A / 2); foot.quadraticCurveTo(L / 2, -A / 2, L / 2, -A / 2 + rr);
    foot.lineTo(L / 2, A / 2 - rr); foot.quadraticCurveTo(L / 2, A / 2, L / 2 - rr, A / 2); foot.lineTo(-L / 2 + rr, A / 2);
    foot.quadraticCurveTo(-L / 2, A / 2, -L / 2, A / 2 - rr); foot.lineTo(-L / 2, -A / 2 + rr); foot.quadraticCurveTo(-L / 2, -A / 2, -L / 2 + rr, -A / 2);
    if (kind === 'pillow') {
      for (const sx of [-1, 1]) {
        const p = new THREE.Path(), cx = sx * J / 2, hl = Math.max(0, (N1 - N) / 2), r = N / 2 + 0.6;
        p.moveTo(cx - hl, -r); p.absarc(cx - hl, 0, r, -Math.PI / 2, Math.PI / 2, true); p.lineTo(cx + hl, r); p.absarc(cx + hl, 0, r, Math.PI / 2, -Math.PI / 2, true); p.closePath();
        foot.holes.push(p);
      }
    }
    const fm = ext(THREE, foot, H1 - 1.2, M.housing, 0, 0.6);
    fm.rotation.x = -Math.PI / 2; fm.position.y = -H + 0.6; // extrude along +Y
    n.add(fm);
    // body: side profile from the foot up round the bearing
    const bw = Math.min(L * 0.36, R * 1.25);
    const body = new THREE.Shape();
    const yb = -H + H1 - 0.6;
    body.moveTo(-bw, yb); body.lineTo(bw, yb);
    body.quadraticCurveTo(R * 0.95, yb + (H - H1) * 0.35, R * Math.cos(-0.35), R * Math.sin(-0.35));
    body.absarc(0, 0, R, -0.35, Math.PI + 0.35, false);
    body.quadraticCurveTo(-R * 0.95, yb + (H - H1) * 0.35, -bw, yb);
    body.holes.push(circlePath(THREE, 0, 0, Rb + 0.8)); // + bevel: ExtrudeGeometry bevel shrinks holes
    n.add(ext(THREE, body, W - 1.6, M.housing, -W / 2 + 0.8, 0.8));
    // ribs from the body down to the foot ends
    for (const sx of [-1, 1]) {
      const rib = new THREE.Shape();
      rib.moveTo(sx * bw * 0.9, yb); rib.lineTo(sx * (J / 2 - N1 / 2 - 1), yb); rib.lineTo(sx * bw * 0.9, yb + (H - H1) * 0.45); rib.closePath();
      n.add(ext(THREE, rib, 2.4, M.housing, -1.2, 0.4));
    }
    if (kind === 'tapped') {
      for (const sx of [-1, 1]) { const th = new THREE.Mesh(new THREE.CylinderGeometry(N / 2, N / 2, 0.6, 24), M.rubber); th.position.set(sx * J / 2, -H - 0.05, 0); n.add(th); }
    }
    n.add(nipple(THREE, M, 0, R - 0.5, 0, [0, 1, 0]));
  } else if (kind === 'flange4') {
    const L = h.L || D * 1.9, J = h.J || L * 0.71, A = h.A || ins.C * 2.4, A1 = h.A1 || A * 0.42, N = h.N || boltHole(h.bolt) || L * 0.13;
    const rc = L * 0.16, s = new THREE.Shape();
    s.moveTo(-L / 2 + rc, -L / 2); s.lineTo(L / 2 - rc, -L / 2); s.quadraticCurveTo(L / 2, -L / 2, L / 2, -L / 2 + rc); s.lineTo(L / 2, L / 2 - rc);
    s.quadraticCurveTo(L / 2, L / 2, L / 2 - rc, L / 2); s.lineTo(-L / 2 + rc, L / 2); s.quadraticCurveTo(-L / 2, L / 2, -L / 2, L / 2 - rc); s.lineTo(-L / 2, -L / 2 + rc); s.quadraticCurveTo(-L / 2, -L / 2, -L / 2 + rc, -L / 2);
    for (const [x, y] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) s.holes.push(circlePath(THREE, x * J / 2, y * J / 2, N / 2 + 0.6));
    const Rbo = h.Dboss ? h.Dboss / 2 : Rb + Math.max(4, D * 0.14);
    // plate stops 0.5 inside the boss wall: no plate face ever lies on a boss face (no flicker)
    s.holes.push(circlePath(THREE, 0, 0, Rbo - 0.5 + 0.6));
    const z0 = -A / 2;
    n.add(ext(THREE, s, A1 - 1.4, M.housing, z0 + 0.7, 0.6));
    n.add(boss(Rbo, z0, z0 + A));
    n.add(nipple(THREE, M, 0, Rbo - 0.5, z0 + A * 0.62, [0, 1, 0]));
  } else if (kind === 'flange2') {
    const H = h.H || D * 2.4, J = h.J || H * 0.76, L = h.L || D * 1.45, A = h.A || ins.C * 2.3, A1 = h.A1 || A * 0.42;
    const re = Math.max((H - J) / 2, 5), N = h.N || boltHole(h.bolt) || re * 0.9;
    const s = hullShape(THREE, [[-J / 2, 0, re], [J / 2, 0, re], [0, 0, L / 2]]);
    for (const sx of [-1, 1]) s.holes.push(circlePath(THREE, sx * J / 2, 0, N / 2 + 0.6));
    const Rbo = Math.min(L / 2 - 1, Rb + Math.max(4, D * 0.14));
    s.holes.push(circlePath(THREE, 0, 0, Rbo - 0.5 + 0.6));
    const z0 = -A / 2;
    n.add(ext(THREE, s, A1 - 1.4, M.housing, z0 + 0.7, 0.6));
    n.add(boss(Rbo, z0, z0 + A));
    n.add(nipple(THREE, M, 0, Rbo - 0.5, z0 + A * 0.62, [0, 1, 0]));
  } else if (kind === 'round') {
    const Do = h.H || D * 2.3, pcd = h.PCD || Do * 0.8, A = h.A || ins.C * 2, t = h.t || Math.max(4, A * 0.3), holes = h.holes || 3, N = boltHole(h.bolt) || Do * 0.09;
    const s = new THREE.Shape(); s.absarc(0, 0, Do / 2, 0, Math.PI * 2, false);
    for (let i = 0; i < holes; i++) { const a = Math.PI / 2 + (i / holes) * Math.PI * 2; s.holes.push(circlePath(THREE, (pcd / 2) * Math.cos(a), (pcd / 2) * Math.sin(a), N / 2 + 0.5)); }
    const Rbo = Rb + Math.max(3, D * 0.1);
    s.holes.push(circlePath(THREE, 0, 0, Rbo - 0.5 + 0.5));
    const z0 = -A / 2;
    n.add(ext(THREE, s, t - 1.2, M.housing, z0 + 0.6, 0.5));
    n.add(boss(Rbo, z0, z0 + A));
  } else if (kind === 'takeup') {
    // take-up housing (as the NIBL YTU photo): a block that slides in a frame. Guide grooves on the
    // left and right faces run in the travel direction (Y); the adjusting-screw boss is on top.
    const len = h.H || D * 1.9, w = h.L1 || D * 1.35, A = h.A || ins.C * 2.4, gw = Math.min(h.A1 || A * 0.33, A * 0.5);
    const yTop = len * 0.6, yBot = -len * 0.4, r = Math.min(w / 2, Rb + 8);
    const s = new THREE.Shape();
    s.moveTo(-w / 2, yTop); s.lineTo(w / 2, yTop); s.lineTo(w / 2, Math.max(yBot + r, -r * 0.2));
    s.absarc(0, Math.max(yBot + r, -r * 0.2), w / 2, 0, -Math.PI, true);
    s.lineTo(-w / 2, yTop);
    s.holes.push(circlePath(THREE, 0, 0, Rb + 0.8));
    n.add(ext(THREE, s, A - 1.6, M.housing, -A / 2 + 0.8, 0.8));
    // guide grooves (left and right faces)
    const gl = yTop - Math.max(yBot + r, -r * 0.2) + 2;
    for (const sx of [-1, 1]) {
      const gr = new THREE.Mesh(new THREE.BoxGeometry(3, gl, gw), M.rubber);
      gr.position.set(sx * (w / 2 + 0.2), yTop - gl / 2, 0); n.add(gr);
    }
    // adjusting-screw boss on top, with the threaded hole
    const bR = Math.min(w * 0.16, 9);
    const sb = lathe(THREE, [[bR * 0.45, 0], [bR, 0], [bR, 7], [bR * 0.45, 7], [bR * 0.45, 0]], M.housing);
    sb.position.set(0, yTop + 0.6, 0); n.add(sb);
    const th = new THREE.Mesh(new THREE.CylinderGeometry(bR * 0.45, bR * 0.45, 0.6, 20), M.rubber); th.position.set(0, yTop + 7.4, 0); n.add(th);
    n.add(nipple(THREE, M, w * 0.3, yTop + 0.4, A * 0.2, [0, 1, 0]));
  }
  g.add(n);
  return g;
}

/* ------------------------------------------------------------------ registry */
export function buildBearing(THREE, M, type, size, opts = {}) {
  const s = { ...DEFAULT_SIZES[type], ...size };
  switch (type) {
    case 'deep-groove-ball': return ballBearing(THREE, M, s, opts);
    case 'angular-contact-ball': {
      // BE = window cage, TN = polyamide cage, TNRS = polyamide cage + seals both sides
      const v = opts.variant;
      if (v === 'BE' || v === 'TN' || v === 'TNRS') return ballBearing(THREE, M, s, { angular: true, cage: v === 'BE' ? 'steel' : 'polyamide', variant: v === 'TNRS' ? '2rs' : 'open' });
      return ballBearing(THREE, M, s, { angular: true });
    }
    case 'magneto': return ballBearing(THREE, M, s, { magneto: true });
    case 'self-aligning-ball': return selfAligningBall(THREE, M, s, opts);
    case 'cylindrical-roller': return cylindricalRoller(THREE, M, s, opts);
    case 'spherical-roller': return sphericalRoller(THREE, M, s, opts);
    case 'taper-roller': return taperRoller(THREE, M, s);
    case 'needle-roller': {
      // NB / RNA = no inner ring (d = shaft / Ci), NBI / NA = with inner ring (opts.Fw = Ci), IM = inner ring only
      const v = opts.variant;
      if (v === 'IM') {
        const Fw = opts.Fw || s.d + (s.D - s.d) * 0.3, hb = s.B / 2, ch = 0.6;
        const g = new THREE.Group();
        g.add(lathe(THREE, [[s.d / 2 + ch, hb], [s.d / 2, hb - ch], [s.d / 2, -hb + ch], [s.d / 2 + ch, -hb], [Fw / 2 - ch, -hb], [Fw / 2, -hb + ch], [Fw / 2, hb - ch], [Fw / 2 - ch, hb], [s.d / 2 + ch, hb]], M.race));
        return g;
      }
      if (v === 'NB' || v === 'RNA') return needleBearing(THREE, M, s, { inner: false });
      if (v === 'NBI' || v === 'NA') return needleBearing(THREE, M, s, { inner: true, Fw: opts.Fw });
      return needleBearing(THREE, M, s, { inner: true, showNeedles: true });
    }
    case 'full-complement-needle': {
      if (opts.variant === 'RNA') return needleBearing(THREE, M, s, { inner: false, full: true });
      if (opts.variant === 'NA') return needleBearing(THREE, M, s, { inner: true, full: true, Fw: opts.Fw });
      return needleBearing(THREE, M, s, { inner: true, full: true, showNeedles: true });
    }
    case 'needle-bushes': {
      // FO / FC = full complement open / closed end, CO / CC = caged open / closed end, IM = inner ring
      const v = opts.variant;
      if (v === 'IM') {
        const Fw = opts.Fw || s.d + (s.D - s.d) * 0.3, hb = s.B / 2, ch = 0.5;
        const g = new THREE.Group();
        g.add(lathe(THREE, [[s.d / 2 + ch, hb], [s.d / 2, hb - ch], [s.d / 2, -hb + ch], [s.d / 2 + ch, -hb], [Fw / 2 - ch, -hb], [Fw / 2, -hb + ch], [Fw / 2, hb - ch], [Fw / 2 - ch, hb], [s.d / 2 + ch, hb]], M.race));
        return g;
      }
      return needleBush(THREE, M, s, { full: v === 'FO' || v === 'FC', closed: v === 'FC' || v === 'CC' });
    }
    case 'needle-roller-thrust': return thrustBearing(THREE, M, s, opts);
    case 'thrust-plates': return thrustPlates(THREE, M, s);
    case 'combined': return combined(THREE, M, s, opts);
    case 'needle-sets': return needleSet(THREE, M, s, opts);
    case 'bottom-roller': return bottomRoller(THREE, M, s, opts);
    case 'cam-follower-stud': return camStud(THREE, M, s, opts);
    case 'cam-follower-yoke': return camYoke(THREE, M, s, opts);
    case 'housed-units': return housedUnit(THREE, M, s, opts);
    default: return null;
  }
}

export const HAS_3D = new Set(Object.keys(DEFAULT_SIZES));

// viewing angle per family (holder rotation y, x)
export const VIEW = {
  'cam-follower-stud': [-1.15, 0.25],
  'needle-roller-thrust': [-0.5, 0.75],
  'thrust-plates': [-0.5, 0.6],
  combined: [-0.8, 0.3],
  'taper-roller': [-0.35, -0.95],
  'spherical-roller': [-0.6, -0.35],
  'cylindrical-roller': [-0.6, -0.45],
  'needle-roller': [-0.6, -0.35],
  'full-complement-needle': [-0.6, -0.35],
  'housed-units': [-0.45, 0.2],
  'needle-sets': [-0.6, 0.35],
};

// Product thumbnail: assembled bearing with a quarter cut away (solid section faces),
// rolling elements in the removed quarter taken out — like a catalogue cutaway picture.
export function buildCutaway(THREE, M, type, opts = {}, size = {}) {
  CUT = { start: Math.PI / 2, length: Math.PI / 2 }; // removes the upper-right quarter (as viewed)
  ASSEMBLED = true;
  let g;
  try { g = buildBearing(THREE, M, type, size, opts); } finally { CUT = null; ASSEMBLED = false; }
  if (!g) return g;
  const inCut = (x, z) => {
    if (Math.hypot(x, z) < 0.5) return false;
    let phi = Math.atan2(x, z); // lathe angle
    if (phi < 0) phi += Math.PI * 2;
    return phi > Math.PI / 2 + 0.02 && phi < Math.PI - 0.02;
  };
  const drop = [];
  g.updateMatrixWorld(true);
  const inv = new THREE.Matrix4().copy(g.matrixWorld).invert();
  const v = new THREE.Vector3();
  g.traverse((o) => {
    if (!o.isMesh || o.userData.cap) return;
    const t = o.geometry.type;
    if (t === 'LatheGeometry' && o.geometry.parameters.phiLength < Math.PI * 2 - 1e-6) return; // cut rings
    if (t === 'ExtrudeGeometry') return;
    v.setFromMatrixPosition(o.matrixWorld).applyMatrix4(inv);
    if (inCut(v.x, v.z)) drop.push(o);
  });
  drop.forEach((o) => o.parent.remove(o));
  return g;
}
