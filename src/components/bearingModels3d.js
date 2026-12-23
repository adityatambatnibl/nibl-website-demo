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
  'cam-follower-stud': { d: 12, D: 32, B: 14 },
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
  const { variant = 'open', angular = false, magneto = false } = opts;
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
    g.add(windowCage(THREE, M, pr, Z, Dw * 1.05, Dw * 0.16, Math.max(0.6, (2 * Math.PI * pr) / Z - Dw * 1.05), 0, Dw * 0.24, M.brass));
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

function selfAligningBall(THREE, M, { d, D, B }) {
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
  g.add(lathe(THREE, [[rIn + ch, hb], [rIn, hb - ch], [rIn, -hb + ch], [rIn + ch, -hb], [rIs, -hb], ...g1, [rIs + 0.6, 0], ...g2, [rIs, hb], [rIn + ch, hb]], M.race));
  const Z = Math.max(8, Math.floor((2 * Math.PI * pr) / (Dw * 1.35)));
  const ballGeo = new THREE.SphereGeometry(Dw / 2, 40, 30);
  g.add(ringOf(THREE, Z, pr, () => new THREE.Mesh(ballGeo, M.ball), -rowY));
  g.add(ringOf(THREE, Z, pr, () => new THREE.Mesh(ballGeo, M.ball), rowY, Math.PI / Z));
  // machined brass cage: centre ring + fingers between the balls of each row (as in the photo)
  g.add(boxRing(THREE, pr - Dw * 0.22, pr + Dw * 0.12, -Dw * 0.16, Dw * 0.16, M.brass, 0.15));
  const fg = new THREE.BoxGeometry(Dw * 0.28, rowY * 2 + Dw * 0.6, Dw * 0.3);
  for (let i = 0; i < Z * 2; i++) {
    const a = (i / (Z * 2)) * Math.PI * 2 + Math.PI / (Z * 4);
    const f = new THREE.Mesh(fg, M.brass);
    f.position.set((pr - Dw * 0.05) * Math.cos(a), 0, (pr - Dw * 0.05) * Math.sin(a));
    f.rotation.y = -a;
    g.add(f);
  }
  return g;
}

/* ------------------------------------------------------------------ roller bearings */
function cylindricalRoller(THREE, M, { d, D, B }) {
  const g = new THREE.Group();
  const sec = (D - d) / 2, hb = B / 2;
  const Dw = Math.min(sec * 0.48, B * 0.7);
  const Lw = Math.min(Dw * 1.05, B * 0.62);
  const pr = (d + D) / 4;
  const rO = pr + Dw / 2, rI = pr - Dw / 2;
  const rib = Dw * 0.22, e = (B - Lw) / 2 - 0.2;
  const ch = 0.7;
  // NU: outer ring with two ribs, plain inner ring
  g.add(lathe(THREE, [[D / 2 - ch, -hb], [D / 2, -hb + ch], [D / 2, hb - ch], [D / 2 - ch, hb], [rO - rib, hb], [rO - rib, hb - e], [rO, hb - e], [rO, -hb + e], [rO - rib, -hb + e], [rO - rib, -hb], [D / 2 - ch, -hb]], M.ring));
  const innerRing = lathe(THREE, [[d / 2 + ch, hb], [d / 2, hb - ch], [d / 2, -hb + ch], [d / 2 + ch, -hb], [rI, -hb], [rI, hb], [d / 2 + ch, hb]], M.race);
  innerRing.position.y = ASSEMBLED ? 0 : B * 1.25; // NU inner ring is separable: shown pulled out so the rollers show
  g.add(innerRing);
  const Z = Math.max(9, Math.floor((2 * Math.PI * pr) / (Dw * 1.32)));
  const rg = rollerGeo(THREE, Dw / 2, Dw / 2, Lw);
  g.add(ringOf(THREE, Z, pr, () => new THREE.Mesh(rg, M.roller)));
  g.add(windowCage(THREE, M, pr, Z, Lw + 2.2, 1.3, Math.max(0.8, (2 * Math.PI * pr) / Z - Dw * 1.04), 0, Dw * 0.26, M.brass));
  return g;
}

function sphericalRoller(THREE, M, { d, D, B }) {
  const g = new THREE.Group();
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
  inside.add(lathe(THREE, [[rIn + ch, hb], [rIn, hb - ch], [rIn, -hb + ch], [rIn + ch, -hb], [rIr - Dw * 0.25, -hb], [rIr - Dw * 0.25, -hb + 1.2], [rIr, -yc - Lw * 0.4], [rIr + Dw * 0.12, -yc + Lw * 0.45], [rIr + Dw * 0.28, -0.8], [rIr + Dw * 0.28, 0.8], [rIr + Dw * 0.12, yc - Lw * 0.45], [rIr, yc + Lw * 0.4], [rIr - Dw * 0.25, hb - 1.2], [rIr - Dw * 0.25, hb], [rIn + ch, hb]], M.race));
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
  inside.add(boxRing(THREE, pr - Dw * 0.42, pr - Dw * 0.12, -Lw * 0.2, Lw * 0.2, M.cage, 0.3));
  // pressed steel window cages, one per row
  const barG = new THREE.BoxGeometry(Dw * 0.16, Lw * 0.8, Dw * 0.5);
  for (const s of [1, -1]) {
    for (let i = 0; i < Z; i++) {
      const a = (i / Z) * Math.PI * 2 + (s > 0 ? Math.PI / Z : 0);
      const b = new THREE.Mesh(barG, M.cage);
      b.position.set(pr * Math.cos(a), s * yc, pr * Math.sin(a));
      b.quaternion.setFromAxisAngle(new THREE.Vector3(-Math.sin(a), 0, Math.cos(a)), -s * alpha);
      b.rotateY(-a);
      inside.add(b);
    }
  }
  inside.rotation.z = ASSEMBLED ? 0 : 0.55;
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
  const Dw = Math.max(1.5, Math.min(sec * 0.28, 4));
  const Fw = d + sec * (inner ? 0.62 : 0) ; // diameter under needles
  const rI = (inner ? Fw : d) / 2;
  const pr = rI + Dw / 2;
  const rO = pr + Dw / 2;
  const Lw = B * 0.84;
  const ch = 0.6;
  // machined outer ring with integral ribs + lubrication groove and hole
  g.add(lathe(THREE, [[D / 2 - ch, -hb], [D / 2, -hb + ch], [D / 2, -1.6], [D / 2 - 0.6, -1.2], [D / 2 - 0.6, 1.2], [D / 2, 1.6], [D / 2, hb - ch], [D / 2 - ch, hb], [rO - Dw * 0.22, hb], [rO - Dw * 0.22, Lw / 2 + 0.15], [rO, Lw / 2 + 0.15], [rO, -Lw / 2 - 0.15], [rO - Dw * 0.22, -Lw / 2 - 0.15], [rO - Dw * 0.22, -hb], [D / 2 - ch, -hb]], M.ring));
  const hole = new THREE.Mesh(new THREE.CylinderGeometry(B * 0.06, B * 0.06, (D / 2 - rO) * 2.2, 20), M.dark);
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

function needleBush(THREE, M, { d, D, B }) {
  const g = new THREE.Group();
  const hb = B / 2, t = Math.max(0.5, (D - d) / 2 * 0.22);
  const Dw = Math.max(1.5, (D - d) / 2 - t * 1.2);
  const pr = d / 2 + Dw / 2;
  const Lw = B - 2 * t - 1;
  // drawn steel cup with turned-in lips on both ends
  g.add(lathe(THREE, [[pr + 0.2, hb], [D / 2 - t * 0.6, hb], [D / 2, hb - t * 0.6], [D / 2, -hb + t * 0.6], [D / 2 - t * 0.6, -hb], [pr + 0.2, -hb], [pr + 0.2, -hb + t], [D / 2 - t, -hb + t], [D / 2 - t, hb - t], [pr + 0.2, hb - t], [pr + 0.2, hb]], M.ring));
  const Z = Math.max(12, Math.floor((2 * Math.PI * pr) / (Dw * 1.35)));
  const ng = rollerGeo(THREE, Dw / 2, Dw / 2, Lw, 0, 0.35);
  g.add(ringOf(THREE, Z, pr, () => new THREE.Mesh(ng, M.roller)));
  g.add(windowCage(THREE, M, pr, Z, Lw + 0.8, 0.45, Math.max(0.35, (2 * Math.PI * pr) / Z - Dw * 1.02), 0, Dw * 0.25));
  return g;
}

function thrustBearing(THREE, M, { d, D, B }) {
  const g = new THREE.Group();
  const rIn = d / 2, rOut = D / 2;
  const tW = Math.max(1, B * 0.2); // washer thickness
  const Dw = Math.max(1.5, B - 2 * tW - 0.4);
  const yW = Dw / 2 + tW / 2 + 0.15;
  g.add(boxRing(THREE, rIn, rOut, -yW - tW / 2, -yW + tW / 2, M.ring, 0.4));
  const top = boxRing(THREE, rIn, rOut, yW - tW / 2, yW + tW / 2, M.race, 0.4);
  top.position.y = (rOut - rIn) * 0.9; // lifted so the needles can be seen
  g.add(top);
  // radial needles in a flat cage
  const Lw = (rOut - rIn) * 0.66;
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

function combined(THREE, M, { d, D, B }) {
  const g = new THREE.Group();
  const radialB = B * 0.62;
  const nb = needleBearing(THREE, M, { d, D: D * 0.86, B: radialB }, { inner: true });
  nb.position.y = -B / 2 + radialB / 2;
  g.add(nb);
  const th = thrustBearing(THREE, M, { d: d + 2, D, B: B - radialB - 0.5 });
  th.position.y = B / 2 - (B - radialB) / 2;
  g.add(th);
  return g;
}

function needleSet(THREE, M, { d, D, B }) {
  const g = new THREE.Group();
  const Dw = (D - d) / 2;
  const pr = d / 2 + Dw / 2;
  const Z = Math.floor((2 * Math.PI * pr) / (Dw * 1.01));
  const ng = rollerGeo(THREE, Dw / 2, Dw / 2, B, 0, 0.4);
  g.add(ringOf(THREE, Z, pr, () => new THREE.Mesh(ng, M.roller)));
  return g;
}

function bottomRoller(THREE, M, { d, D, B }) {
  const g = new THREE.Group();
  const B1 = B * 1.18, hb = B / 2, hb1 = B1 / 2;
  const nb = needleBearing(THREE, M, { d, D, B }, { inner: false });
  g.add(nb);
  // crowned outer appearance + wider inner ring with knurled flanges
  const rI = d / 2 + (D - d) / 2 * 0.0;
  g.add(lathe(THREE, [[d / 2, -hb1], [d / 2 + (D - d) * 0.16, -hb1], [d / 2 + (D - d) * 0.16, hb1], [d / 2, hb1], [d / 2, -hb1]], M.race));
  for (const s of [1, -1]) {
    const fl = boxRing(THREE, d / 2 + (D - d) * 0.1, d / 2 + (D - d) * 0.3, s * hb1 - (s > 0 ? 1.4 : 0), s * hb1 + (s > 0 ? 0 : 1.4), M.dark, 0.2);
    g.add(fl);
    // knurl ridges
    const kn = new THREE.BoxGeometry(0.35, 1.3, 0.35);
    const r = d / 2 + (D - d) * 0.3;
    g.add(ringOf(THREE, 60, r, (i, a) => { const m = new THREE.Mesh(kn, M.dark); m.rotation.y = -a; return m; }, s * (hb1 - 0.7)));
  }
  // grease nipple on the outer ring
  const nip = new THREE.Group();
  const hex = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 2.2, 2.2, 6), M.ring);
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.3, 2.4, 20), M.ring); neck.position.y = 2.2;
  const head = new THREE.Mesh(new THREE.SphereGeometry(1.5, 20, 14), M.race); head.position.y = 3.8;
  nip.add(hex, neck, head);
  nip.position.set(0, 0, D / 2 + 1.1);
  nip.rotation.x = Math.PI / 2;
  g.add(nip);
  return g;
}

function camYoke(THREE, M, { d, D, B }) {
  const g = new THREE.Group();
  const hb = B / 2, C = B - 1;
  const t = (D - d) / 2;
  const rO = D / 2 - t * 0.32; // thick outer ring bore
  const Dw = Math.max(2, t * 0.22);
  const pr = rO - Dw / 2;
  const ch = 0.8;
  // thick crowned outer ring
  const crown = [];
  for (let i = 0; i <= 16; i++) { const y = -C / 2 + ch + (C - 2 * ch) * (i / 16); crown.push([D / 2 - 0.35 * (2 * (y / C)) ** 2 * 2, y]); }
  g.add(lathe(THREE, [[rO, -C / 2], [D / 2 - ch, -C / 2], ...crown, [D / 2 - ch, C / 2], [rO, C / 2], [rO, -C / 2]], M.ring));
  // inner ring
  g.add(lathe(THREE, [[d / 2 + 0.6, hb], [d / 2, hb - 0.6], [d / 2, -hb + 0.6], [d / 2 + 0.6, -hb], [pr - Dw / 2, -hb], [pr - Dw / 2, hb], [d / 2 + 0.6, hb]], M.race));
  // needles (full complement look) + side thrust washers
  const Z = Math.max(14, Math.floor((2 * Math.PI * pr) / (Dw * 1.03)));
  g.add(ringOf(THREE, Z, pr, () => new THREE.Mesh(rollerGeo(THREE, Dw / 2, Dw / 2, C * 0.7, 0, 0.35), M.roller)));
  for (const s of [1, -1]) g.add(boxRing(THREE, pr - Dw * 0.6, rO + t * 0.05, s * (C / 2) - (s > 0 ? 0 : 0.8), s * (C / 2) + (s > 0 ? 0.8 : 0), M.dark, 0.2));
  return g;
}

function camStud(THREE, M, { d, D, B }) {
  const g = camYoke(THREE, M, { d: d * 1.5, D, B });
  // stud: flange head + shank + thread
  const L = D * 1.25;
  const head = new THREE.Mesh(new THREE.CylinderGeometry(d * 1.15, d * 1.15, B * 0.18, 40), M.race);
  head.position.y = B / 2 + B * 0.09; g.add(head);
  const socket = new THREE.Mesh(new THREE.CylinderGeometry(d * 0.32, d * 0.32, B * 0.2, 6), M.dark);
  socket.position.y = B / 2 + B * 0.1; g.add(socket);
  const shank = new THREE.Mesh(new THREE.CylinderGeometry(d / 2, d / 2, L, 40), M.race);
  shank.position.y = -L / 2 + B / 2; g.add(shank);
  // thread rings
  const tr = new THREE.TorusGeometry(d / 2, d * 0.04, 8, 40);
  for (let i = 0; i < 18; i++) {
    const m = new THREE.Mesh(tr, M.ring); m.rotation.x = Math.PI / 2; m.position.y = -L + B / 2 + 1 + i * (L * 0.45 / 18); g.add(m);
  }
  return g;
}

function housedUnit(THREE, M, { d, D, B }) {
  const g = new THREE.Group();
  // insert bearing (wide inner ring)
  const ins = ballBearing(THREE, M, { d, D, B: B * 0.5 });
  g.add(ins);
  g.add(lathe(THREE, [[d / 2, -B / 2], [d / 2 + (D - d) * 0.12, -B / 2], [d / 2 + (D - d) * 0.12, B / 2], [d / 2, B / 2], [d / 2, -B / 2]], M.race));
  // set screws on the extended inner ring
  const ss = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 2.2, 3, 6), M.dark);
  ss.position.set(0, B * 0.36, d / 2 + (D - d) * 0.12 + 1); ss.rotation.x = Math.PI / 2; g.add(ss);
  // pillow block housing (extruded side profile, bore around the bearing)
  const H = D * 0.72; // centre height
  const Lh = D * 2.5, base = D * 0.28, W = B * 0.95;
  const sh = new THREE.Shape();
  sh.moveTo(-Lh / 2, -H);
  sh.lineTo(Lh / 2, -H);
  sh.lineTo(Lh / 2, -H + base);
  sh.lineTo(D * 0.75, -H + base);
  sh.absarc(0, 0, D / 2 + D * 0.2, -0.35, Math.PI + 0.35, false);
  sh.lineTo(-D * 0.75, -H + base);
  sh.lineTo(-Lh / 2, -H + base);
  sh.lineTo(-Lh / 2, -H);
  const hole = new THREE.Path(); hole.absarc(0, 0, D / 2 + 0.3, 0, Math.PI * 2, true); sh.holes.push(hole);
  for (const x of [-Lh * 0.38, Lh * 0.38]) { const bh = new THREE.Path(); bh.absellipse(x, -H + base / 2, D * 0.1, D * 0.05, 0, Math.PI * 2, true); }
  const hg = new THREE.ExtrudeGeometry(sh, { depth: W, bevelEnabled: true, bevelThickness: 1.2, bevelSize: 1.2, bevelSegments: 3, curveSegments: 64 });
  hg.translate(0, 0, -W / 2);
  const housing = new THREE.Mesh(hg, M.housing);
  housing.rotation.x = -Math.PI / 2; // extrude along bearing axis (Y)
  g.add(housing);
  // bolt holes in the base (dark cylinders) and grease nipple on top
  for (const x of [-Lh * 0.38, Lh * 0.38]) {
    const bh = new THREE.Mesh(new THREE.CylinderGeometry(D * 0.08, D * 0.08, base + 0.6, 24), M.dark);
    bh.rotation.x = Math.PI / 2; bh.position.set(x, 0, H - base / 2);
    // (housing is rotated so its "down" is +Z)
    g.add(bh);
  }
  const nip = new THREE.Group();
  const hex = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 2.6, 3, 6), M.ring);
  const head = new THREE.Mesh(new THREE.SphereGeometry(2, 20, 14), M.race); head.position.y = 3;
  nip.add(hex, head);
  nip.rotation.x = -Math.PI / 2;
  nip.position.set(0, 0, -(D / 2 + D * 0.2) - 1.2);
  g.add(nip);
  return g;
}

/* ------------------------------------------------------------------ registry */
export function buildBearing(THREE, M, type, size, opts = {}) {
  const s = { ...DEFAULT_SIZES[type], ...size };
  switch (type) {
    case 'deep-groove-ball': return ballBearing(THREE, M, s, opts);
    case 'angular-contact-ball': return ballBearing(THREE, M, s, { angular: true });
    case 'magneto': return ballBearing(THREE, M, s, { magneto: true });
    case 'self-aligning-ball': return selfAligningBall(THREE, M, s);
    case 'cylindrical-roller': return cylindricalRoller(THREE, M, s);
    case 'spherical-roller': return sphericalRoller(THREE, M, s);
    case 'taper-roller': return taperRoller(THREE, M, s);
    case 'needle-roller': return needleBearing(THREE, M, s, { inner: true, showNeedles: true });
    case 'full-complement-needle': return needleBearing(THREE, M, s, { inner: true, full: true, showNeedles: true });
    case 'needle-bushes': return needleBush(THREE, M, s);
    case 'needle-roller-thrust': return thrustBearing(THREE, M, s);
    case 'thrust-plates': return thrustPlates(THREE, M, s);
    case 'combined': return combined(THREE, M, s);
    case 'needle-sets': return needleSet(THREE, M, s);
    case 'bottom-roller': return bottomRoller(THREE, M, s);
    case 'cam-follower-stud': return camStud(THREE, M, s);
    case 'cam-follower-yoke': return camYoke(THREE, M, s);
    case 'housed-units': return housedUnit(THREE, M, s);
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
export function buildCutaway(THREE, M, type, opts = {}) {
  CUT = { start: Math.PI / 2, length: Math.PI / 2 }; // removes the upper-right quarter (as viewed)
  ASSEMBLED = true;
  let g;
  try { g = buildBearing(THREE, M, type, {}, opts); } finally { CUT = null; ASSEMBLED = false; }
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
