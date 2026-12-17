// Parametric 3D photorealistic bearing geometry builder for all 19 NIBL bearing families.
// High-detail profiles: chamfered ring edges, carved raceway grooves, cage pocket windows,
// crowned/barrel roller profiles, mirror-chrome balls with higher segment counts.
// NIBL brand: machined chrome steel, dark ground raceways, brass/steel cages, NIBL crimson (#C8102E).

/* ------------------------------------------------------------------ */
/*  Helpers – lathe ring, ring profile, cage with pockets             */
/* ------------------------------------------------------------------ */

function createLatheRing(THREE, points2D, cutaway, segments = 80) {
  const pts = points2D.map(([r, y]) => new THREE.Vector2(r, y));
  const phiStart = cutaway ? 0.45 : 0;
  const phiLength = cutaway ? Math.PI * 1.48 : Math.PI * 2;
  const geom = new THREE.LatheGeometry(pts, segments, phiStart, phiLength);
  geom.computeVertexNormals();
  return geom;
}

/**
 * Build a closed cross-section profile for a ring.
 * Now uses 16-step semi-elliptical raceway grooves for smooth curvature,
 * two-step chamfers on every corner, and optional inner shoulder rib.
 */
function makeRingProfile(rIn, rOut, halfW, opts = {}) {
  const {
    grooveDepth = 0,
    grooveSide = 'none',   // 'inner' | 'outer' | 'none'
    grooveWidthRatio = 0.46,
    ch = 0.05,              // corner chamfer
    rib = 0,                // axial shoulder step inside
  } = opts;

  const pts = [];
  const hw = halfW;
  const gw = hw * grooveWidthRatio;
  const ch2 = ch * 0.45; // secondary chamfer for double-bevel look

  // --- bottom edge (y = -hw) ---
  pts.push([rIn + ch, -hw]);
  pts.push([rOut - ch, -hw]);

  // --- outer wall (y = -hw → +hw) ---
  if (grooveSide === 'outer' && grooveDepth > 0) {
    pts.push([rOut - ch2, -hw + ch * 0.5]);
    pts.push([rOut, -hw + ch]);
    pts.push([rOut, -gw]);
    const steps = 16;
    for (let i = 0; i <= steps; i++) {
      const t = -1 + (2 * i) / steps;
      const y = t * gw;
      const d = grooveDepth * Math.sqrt(Math.max(0, 1 - t * t));
      pts.push([rOut - d, y]);
    }
    pts.push([rOut, gw]);
    pts.push([rOut, hw - ch]);
    pts.push([rOut - ch2, hw - ch * 0.5]);
  } else {
    pts.push([rOut - ch2, -hw + ch * 0.5]);
    pts.push([rOut, -hw + ch]);
    pts.push([rOut, hw - ch]);
    pts.push([rOut - ch2, hw - ch * 0.5]);
  }

  // --- top edge (y = +hw) ---
  pts.push([rOut - ch, hw]);
  pts.push([rIn + ch, hw]);

  // --- inner wall (y = +hw → -hw) ---
  if (grooveSide === 'inner' && grooveDepth > 0) {
    pts.push([rIn + ch2, hw - ch * 0.5]);
    pts.push([rIn, hw - ch]);
    pts.push([rIn, gw]);
    const steps = 16;
    for (let i = 0; i <= steps; i++) {
      const t = 1 - (2 * i) / steps;
      const y = t * gw;
      const d = grooveDepth * Math.sqrt(Math.max(0, 1 - t * t));
      pts.push([rIn + d, y]);
    }
    pts.push([rIn, -gw]);
    pts.push([rIn, -hw + ch]);
    pts.push([rIn + ch2, -hw + ch * 0.5]);
  } else if (rib > 0) {
    pts.push([rIn + ch2, hw - ch * 0.5]);
    pts.push([rIn, hw - ch]);
    pts.push([rIn, hw * 0.52]);
    pts.push([rIn + rib, hw * 0.48]);
    pts.push([rIn + rib, -hw * 0.48]);
    pts.push([rIn, -hw * 0.52]);
    pts.push([rIn, -hw + ch]);
    pts.push([rIn + ch2, -hw + ch * 0.5]);
  } else {
    pts.push([rIn + ch2, hw - ch * 0.5]);
    pts.push([rIn, hw - ch]);
    pts.push([rIn, -hw + ch]);
    pts.push([rIn + ch2, -hw + ch * 0.5]);
  }

  pts.push([rIn + ch, -hw]);
  return pts;
}

function tagPart(obj, offset = [0, 0, 0]) {
  obj.userData.basePos = obj.position.clone();
  obj.userData.explodeOffset = offset;
  return obj;
}

/* ------------------------------------------------------------------ */
/*  Cage with pocket windows (boolean-like cutouts via merged rings)  */
/* ------------------------------------------------------------------ */

function buildCageWithPockets(THREE, pitchR, width, thick, pocketCount, pocketAngle, cutaway, zOffset = 0, mat, explodeZ = 0.65) {
  const grp = new THREE.Group();

  // Main cage torus-like ring (two axial rings + cross bars)
  const halfW = width * 0.5;
  const barWidth = (Math.PI * 2 / pocketCount) * pitchR * 0.28; // cross-bar width
  const barThick = thick * 0.75;

  // Top and bottom annular rings
  const ringThick = thick * 0.5;
  for (const side of [-1, 1]) {
    const pts = makeRingProfile(pitchR - thick, pitchR + thick, ringThick, { ch: 0.01 });
    const geom = createLatheRing(THREE, pts, cutaway, 80);
    const mesh = new THREE.Mesh(geom, mat);
    mesh.rotation.x = Math.PI / 2;
    mesh.position.z = zOffset + side * (halfW - ringThick);
    grp.add(mesh);
  }

  // Pocket-separating cross bars (small radial boxes between pockets)
  const barGeom = new THREE.BoxGeometry(barThick, thick * 2, width - ringThick * 2);
  const totalPockets = cutaway ? Math.ceil(pocketCount * 0.72) : pocketCount;
  const startAngle = cutaway ? 0.45 : 0;
  for (let i = 0; i < totalPockets; i++) {
    const a = startAngle + (i / pocketCount) * Math.PI * 2;
    const bar = new THREE.Mesh(barGeom, mat);
    bar.position.set(Math.cos(a) * pitchR, Math.sin(a) * pitchR, zOffset);
    bar.rotation.z = a;
    grp.add(bar);
  }

  tagPart(grp, [0, 0, explodeZ]);
  return grp;
}

/* ------------------------------------------------------------------ */
/*  Main export                                                        */
/* ------------------------------------------------------------------ */

export function buildBearingAssembly(THREE, slug, { cutaway = false } = {}) {
  const root = new THREE.Group();

  /* ----- Photorealistic PBR materials ----- */
  // Outer ring: polished chrome steel – high metalness, very low roughness
  const chromeSteel = new THREE.MeshStandardMaterial({
    color: 0xd0d8e4,
    metalness: 0.96,
    roughness: 0.08,
    envMapIntensity: 1.5,
    side: cutaway ? THREE.DoubleSide : THREE.FrontSide,
  });

  // Inner ring: slightly warmer, ground-finish steel
  const innerSteel = new THREE.MeshStandardMaterial({
    color: 0xbcc6d4,
    metalness: 0.94,
    roughness: 0.12,
    envMapIntensity: 1.4,
    side: cutaway ? THREE.DoubleSide : THREE.FrontSide,
  });

  // Ground raceway band: darker satin-finished steel
  const darkSteel = new THREE.MeshStandardMaterial({
    color: 0x3a4350,
    metalness: 0.88,
    roughness: 0.22,
    envMapIntensity: 1.1,
    side: cutaway ? THREE.DoubleSide : THREE.FrontSide,
  });

  // Pressed brass cage
  const brassCage = new THREE.MeshStandardMaterial({
    color: 0xc99c3f,
    metalness: 0.90,
    roughness: 0.18,
    envMapIntensity: 1.3,
    side: cutaway ? THREE.DoubleSide : THREE.FrontSide,
  });

  // Seal / rubber — dark charcoal, not red
  const crimsonSeal = new THREE.MeshStandardMaterial({
    color: 0x2a2e35,
    metalness: 0.05,
    roughness: 0.68,
    envMapIntensity: 0.4,
    side: cutaway ? THREE.DoubleSide : THREE.FrontSide,
  });

  // Cast iron housing
  const castIron = new THREE.MeshStandardMaterial({
    color: 0x242c38,
    metalness: 0.55,
    roughness: 0.52,
    envMapIntensity: 0.8,
  });

  // Mirror-chrome rolling elements (balls & rollers)
  const rollerChrome = new THREE.MeshStandardMaterial({
    color: 0xecf0f6,
    metalness: 0.98,
    roughness: 0.04,
    envMapIntensity: 1.8,
  });

  /* ----- Ring helper ----- */
  const addZRing = (pts, mat, offset = [0, 0, 0], segs = 80) => {
    const geom = createLatheRing(THREE, pts, cutaway, segs);
    const mesh = new THREE.Mesh(geom, mat);
    mesh.rotation.x = Math.PI / 2;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    return tagPart(mesh, offset);
  };

  /* ----- Ball ring (higher segment count) ----- */
  const addBallRing = (count, pitchR, ballR, zOffset = 0, explodeZ = 0, radialExplode = 0.22) => {
    const grp = new THREE.Group();
    const sphereGeom = new THREE.SphereGeometry(ballR, 48, 48); // was 24×24, now 48×48 for mirror-chrome
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2;
      const b = new THREE.Mesh(sphereGeom, rollerChrome);
      b.position.set(Math.cos(a) * pitchR, Math.sin(a) * pitchR, zOffset);
      b.castShadow = true;
      tagPart(b, [Math.cos(a) * radialExplode, Math.sin(a) * radialExplode, explodeZ]);
      grp.add(b);
    }
    return grp;
  };

  /* ----- Roller ring (barrel-crowned profile for SRB, plain cylinder otherwise) ----- */
  const addRollerRing = (count, pitchR, rTop, rBot, len, zOffset = 0, explodeZ = 0, tilt = 0, mat = rollerChrome, barrel = false) => {
    const grp = new THREE.Group();
    let rollerGeom;
    if (barrel) {
      // Crowned barrel roller profile via lathe
      const bPts = [];
      const steps = 12;
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const y = -len / 2 + t * len;
        const r = rTop * (1 + 0.12 * Math.sin(t * Math.PI)); // slight barrel crown
        bPts.push(new THREE.Vector2(r, y));
      }
      bPts.push(new THREE.Vector2(0.001, len / 2));
      bPts.push(new THREE.Vector2(0.001, -len / 2));
      rollerGeom = new THREE.LatheGeometry(bPts, 24);
      rollerGeom.rotateX(Math.PI / 2);
    } else {
      rollerGeom = new THREE.CylinderGeometry(rTop, rBot, len, 24);
      rollerGeom.rotateX(Math.PI / 2);
    }
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2;
      const roller = new THREE.Mesh(rollerGeom, mat);
      roller.position.set(Math.cos(a) * pitchR, Math.sin(a) * pitchR, zOffset);
      roller.castShadow = true;
      if (tilt !== 0) {
        roller.lookAt(
          Math.cos(a) * (pitchR + Math.sin(tilt) * 4),
          Math.sin(a) * (pitchR + Math.sin(tilt) * 4),
          zOffset + Math.cos(tilt) * 4
        );
      }
      tagPart(roller, [Math.cos(a) * 0.24, Math.sin(a) * 0.24, explodeZ]);
      grp.add(roller);
    }
    return grp;
  };

  /* ----- Simple cage ring (thin annular, used as fallback) ----- */
  const addCageRing = (pitchR, width, thick = 0.06, zOffset = 0, mat = brassCage, explodeZ = 0.65) => {
    const pts = makeRingProfile(pitchR - thick, pitchR + thick, width * 0.5, { ch: 0.015 });
    const mesh = addZRing(pts, mat, [0, 0, explodeZ]);
    mesh.position.z = zOffset;
    tagPart(mesh, [0, 0, explodeZ]);
    return mesh;
  };

  /* ----- Pocketed cage (more realistic) ----- */
  const addPocketCage = (pitchR, width, thick, pocketCount, zOffset = 0, mat = brassCage, explodeZ = 0.65) => {
    const cage = buildCageWithPockets(THREE, pitchR, width, thick, pocketCount, 0, cutaway, zOffset, mat, explodeZ);
    return cage;
  };

  /* ----- Seal washer ----- */
  const addSealWasher = (rIn, rOut, zPos, mat = crimsonSeal, explodeZ = 1.25) => {
    const pts = makeRingProfile(rIn, rOut, 0.038, { ch: 0.008 });
    const m = addZRing(pts, mat, [0, 0, explodeZ]);
    m.position.z = zPos;
    tagPart(m, [0, 0, explodeZ]);
    return m;
  };

  /* ----- Engraved designation text ring (subtle dark band on OD) ----- */
  const addDesignationBand = (r, halfW, zOffset = 0) => {
    const pts = makeRingProfile(r - 0.005, r + 0.005, halfW, { ch: 0.002 });
    const bandMat = new THREE.MeshStandardMaterial({
      color: 0x1a2030,
      metalness: 0.70,
      roughness: 0.65,
      envMapIntensity: 0.4,
    });
    const mesh = addZRing(pts, bandMat, [0, 0, 0], 80);
    mesh.position.z = zOffset;
    return mesh;
  };

  /* ---------------------------------------------------------------- */
  /*  Per-family bearing construction                                  */
  /* ---------------------------------------------------------------- */

  switch (slug) {
    case 'deep-groove-ball': {
      root.add(addZRing(makeRingProfile(1.36, 1.85, 0.52, { grooveDepth: 0.24, grooveSide: 'inner', ch: 0.06 }), chromeSteel, [0, 0, -0.75]));
      root.add(addDesignationBand(1.855, 0.12, 0));
      root.add(addZRing(makeRingProfile(0.70, 1.12, 0.52, { grooveDepth: 0.24, grooveSide: 'outer', ch: 0.06 }), innerSteel, [0, 0, 0.75]));
      root.add(addBallRing(10, 1.24, 0.26, 0, 0.15));
      root.add(addPocketCage(1.24, 0.42, 0.045, 10, 0, darkSteel, 0.48));
      root.add(addSealWasher(1.06, 1.44, 0.42, crimsonSeal, 1.22));
      root.add(addSealWasher(1.06, 1.44, -0.42, crimsonSeal, -1.22));
      break;
    }

    case 'angular-contact-ball': {
      root.add(addZRing(makeRingProfile(1.32, 1.85, 0.56, { grooveDepth: 0.27, grooveSide: 'inner', ch: 0.06 }), chromeSteel, [0, 0, -0.8]));
      root.add(addDesignationBand(1.855, 0.12, 0));
      root.add(addZRing(makeRingProfile(0.72, 1.14, 0.56, { grooveDepth: 0.24, grooveSide: 'outer', ch: 0.06 }), innerSteel, [0, 0, 0.8]));
      root.add(addBallRing(12, 1.24, 0.25, 0.04, 0.2));
      root.add(addPocketCage(1.25, 0.52, 0.055, 12, 0, brassCage, 0.55));
      root.add(addSealWasher(1.18, 1.38, -0.46, darkSteel, -1.1));
      break;
    }

    case 'self-aligning-ball': {
      root.add(addZRing(makeRingProfile(1.38, 1.88, 0.62, { grooveDepth: 0.32, grooveSide: 'inner', grooveWidthRatio: 0.78, ch: 0.06 }), chromeSteel, [0, 0, -0.85]));
      root.add(addZRing(makeRingProfile(0.72, 1.08, 0.62, { grooveDepth: 0.16, grooveSide: 'outer', grooveWidthRatio: 0.72, ch: 0.06 }), innerSteel, [0, 0, 0.85]));
      root.add(addBallRing(12, 1.22, 0.19, 0.24, 0.45, 0.22));
      root.add(addBallRing(12, 1.22, 0.19, -0.24, -0.45, 0.22));
      root.add(addPocketCage(1.22, 0.66, 0.04, 12, 0, darkSteel, 0.15));
      break;
    }

    case 'magneto': {
      root.add(addZRing(makeRingProfile(1.35, 1.78, 0.40, { grooveDepth: 0.14, grooveSide: 'inner', ch: 0.05 }), chromeSteel, [0, 0, -0.95]));
      root.add(addZRing(makeRingProfile(0.72, 1.10, 0.40, { grooveDepth: 0.20, grooveSide: 'outer', ch: 0.05 }), innerSteel, [0, 0, 0.85]));
      root.add(addBallRing(9, 1.22, 0.22, 0, 0.2));
      root.add(addPocketCage(1.22, 0.36, 0.04, 9, 0, brassCage, 0.55));
      break;
    }

    case 'cylindrical-roller': {
      root.add(addZRing(makeRingProfile(1.38, 1.88, 0.66, { rib: 0.16, ch: 0.06 }), chromeSteel, [0, 0, -0.9]));
      root.add(addDesignationBand(1.885, 0.14, 0));
      root.add(addZRing(makeRingProfile(0.72, 1.08, 0.66, { ch: 0.06 }), innerSteel, [0, 0, 0.9]));
      root.add(addRollerRing(14, 1.23, 0.16, 0.16, 0.68, 0, 0.18, 0, rollerChrome, false));
      root.add(addPocketCage(1.23, 0.76, 0.048, 14, 0, brassCage, 0.58));
      break;
    }

    case 'spherical-roller': {
      // Heavy outer ring with central lubrication groove & crimson oil-groove band
      root.add(addZRing(makeRingProfile(1.42, 1.96, 0.78, { grooveDepth: 0.28, grooveSide: 'inner', grooveWidthRatio: 0.82, ch: 0.07 }), chromeSteel, [0, 0, -1.0]));
      root.add(addDesignationBand(1.965, 0.14, 0));
      root.add(addZRing(makeRingProfile(0.74, 1.12, 0.78, { grooveDepth: 0.18, grooveSide: 'outer', grooveWidthRatio: 0.80, ch: 0.07 }), innerSteel, [0, 0, 1.0]));
      // Double-row barrel rollers (crowned profile)
      const barrelPts = [
        [0.01, -0.26], [0.08, -0.25], [0.14, -0.18], [0.17, -0.08], [0.175, 0],
        [0.17, 0.08], [0.14, 0.18], [0.08, 0.25], [0.01, 0.26],
      ].map(([r, y]) => new THREE.Vector2(r, y));
      const barrelGeom = new THREE.LatheGeometry(barrelPts, 24);
      barrelGeom.rotateX(Math.PI / 2);
      for (const side of [-1, 1]) {
        for (let i = 0; i < 14; i++) {
          const a = (i / 14) * Math.PI * 2 + (side > 0 ? 0.11 : 0);
          const m = new THREE.Mesh(barrelGeom, rollerChrome);
          m.position.set(Math.cos(a) * 1.26, Math.sin(a) * 1.26, side * 0.29);
          m.castShadow = true;
          m.lookAt(Math.cos(a) * (1.26 - side * 0.3), Math.sin(a) * (1.26 - side * 0.3), side * 1.4);
          tagPart(m, [Math.cos(a) * 0.24, Math.sin(a) * 0.24, side * 0.42]);
          root.add(m);
        }
      }
      root.add(addPocketCage(1.26, 0.92, 0.055, 14, 0, brassCage, 0.55));
      break;
    }

    case 'taper-roller': {
      // Cup (outer ring cone) + Cone (inner ring) + tapered frustum rollers
      const cupPts = [
        [1.56, -0.58], [1.88, -0.58], [1.88, -0.54], // bottom chamfer
        [1.88, 0.54], [1.88, 0.58], // top chamfer
        [1.26, 0.58], [1.26, 0.54],
        [1.56, -0.54], [1.56, -0.58],
      ];
      const conePts = [
        [0.72, -0.58], [1.24, -0.58], [1.24, -0.54],
        [1.02, 0.54], [1.02, 0.58],
        [0.72, 0.58], [0.72, 0.54],
        [0.72, -0.54], [0.72, -0.58],
      ];
      root.add(addZRing(cupPts, chromeSteel, [0, 0, -0.95]));
      root.add(addDesignationBand(1.885, 0.12, 0));
      root.add(addZRing(conePts, innerSteel, [0, 0, 0.95]));
      root.add(addRollerRing(15, 1.28, 0.125, 0.175, 0.68, 0, 0.28, 0.26));
      root.add(addPocketCage(1.29, 0.72, 0.042, 15, 0, darkSteel, 0.6));
      break;
    }

    case 'needle-roller': {
      root.add(addZRing(makeRingProfile(1.42, 1.82, 0.66, { rib: 0.14, ch: 0.05 }), chromeSteel, [0, 0, -0.85]));
      root.add(addZRing(makeRingProfile(0.84, 1.18, 0.66, { ch: 0.05 }), innerSteel, [0, 0, 0.85]));
      root.add(addRollerRing(24, 1.30, 0.085, 0.085, 0.78, 0, 0.15));
      root.add(addPocketCage(1.30, 0.86, 0.036, 24, 0, darkSteel, 0.55));
      break;
    }

    case 'full-complement-needle': {
      root.add(addZRing(makeRingProfile(1.40, 1.82, 0.68, { rib: 0.14, ch: 0.05 }), chromeSteel, [0, 0, -0.85]));
      root.add(addZRing(makeRingProfile(0.84, 1.18, 0.68, { ch: 0.05 }), innerSteel, [0, 0, 0.85]));
      root.add(addRollerRing(32, 1.29, 0.102, 0.102, 0.82, 0, 0.2));
      root.add(addSealWasher(1.18, 1.44, 0.55, crimsonSeal, 1.15));
      break;
    }

    case 'needle-bushes': {
      const cupPts = [
        [1.46, -0.72], [1.70, -0.72], [1.74, -0.66], [1.74, 0.66], [1.70, 0.72],
        [1.46, 0.72], [1.46, 0.60], [1.62, 0.60], [1.62, -0.60], [1.46, -0.60], [1.46, -0.72],
      ];
      root.add(addZRing(cupPts, chromeSteel, [0, 0, -0.85]));
      root.add(addRollerRing(24, 1.48, 0.095, 0.095, 0.96, 0, 0.2));
      root.add(addPocketCage(1.48, 1.04, 0.03, 24, 0, darkSteel, 0.65));
      break;
    }

    case 'needle-sets': {
      root.add(addPocketCage(1.30, 1.05, 0.065, 22, 0, darkSteel, 0));
      root.add(addRollerRing(22, 1.30, 0.115, 0.115, 0.88, 0, 0.28));
      root.add(addSealWasher(1.22, 1.38, 0.48, crimsonSeal, 0.85));
      root.add(addSealWasher(1.22, 1.38, -0.48, crimsonSeal, -0.85));
      break;
    }

    case 'combined': {
      root.add(addZRing(makeRingProfile(1.38, 1.78, 0.68, { rib: 0.12, ch: 0.05 }), chromeSteel, [0, 0, -0.8]));
      root.add(addZRing(makeRingProfile(0.84, 1.16, 0.74, { ch: 0.05 }), innerSteel, [0, 0, 0.8]));
      root.add(addRollerRing(22, 1.27, 0.088, 0.088, 0.80, -0.05, 0.15));
      // Thrust washer flange
      const thrustWasher = addZRing(makeRingProfile(0.88, 1.88, 0.09, { ch: 0.02 }), chromeSteel, [0, 0, 1.45]);
      thrustWasher.position.z = 0.78;
      tagPart(thrustWasher, [0, 0, 1.45]);
      root.add(thrustWasher);
      // Axial thrust rollers
      const axCyl = new THREE.CylinderGeometry(0.065, 0.065, 0.46, 20);
      for (let i = 0; i < 18; i++) {
        const a = (i / 18) * Math.PI * 2;
        const m = new THREE.Mesh(axCyl, rollerChrome);
        m.position.set(Math.cos(a) * 1.42, Math.sin(a) * 1.42, 0.63);
        m.rotation.z = a + Math.PI / 2;
        m.castShadow = true;
        tagPart(m, [Math.cos(a) * 0.2, Math.sin(a) * 0.2, 1.05]);
        root.add(m);
      }
      break;
    }

    case 'needle-roller-thrust': {
      const w1 = addZRing(makeRingProfile(0.82, 1.78, 0.09, { ch: 0.02 }), chromeSteel, [0, 0, -0.85]);
      w1.position.z = -0.22;
      tagPart(w1, [0, 0, -0.85]);
      root.add(w1);
      const w2 = addZRing(makeRingProfile(0.82, 1.78, 0.09, { ch: 0.02 }), innerSteel, [0, 0, 0.85]);
      w2.position.z = 0.22;
      tagPart(w2, [0, 0, 0.85]);
      root.add(w2);
      // Cage disc
      const cageDisc = addZRing(makeRingProfile(0.86, 1.72, 0.055, { ch: 0.01 }), darkSteel, [0, 0, 0]);
      root.add(cageDisc);
      const axCyl = new THREE.CylinderGeometry(0.09, 0.09, 0.62, 20);
      for (let i = 0; i < 20; i++) {
        const a = (i / 20) * Math.PI * 2;
        const m = new THREE.Mesh(axCyl, rollerChrome);
        m.position.set(Math.cos(a) * 1.30, Math.sin(a) * 1.30, 0);
        m.rotation.z = a + Math.PI / 2;
        m.castShadow = true;
        tagPart(m, [Math.cos(a) * 0.25, Math.sin(a) * 0.25, 0.35]);
        root.add(m);
      }
      break;
    }

    case 'thrust-ball': {
      const wTop = addZRing(makeRingProfile(0.84, 1.78, 0.16, { grooveDepth: 0.09, grooveSide: 'none', ch: 0.04 }), chromeSteel, [0, 0, 0.92]);
      wTop.position.z = 0.34;
      tagPart(wTop, [0, 0, 0.92]);
      root.add(wTop);
      const wBot = addZRing(makeRingProfile(0.88, 1.82, 0.16, { ch: 0.04 }), innerSteel, [0, 0, -0.92]);
      wBot.position.z = -0.34;
      tagPart(wBot, [0, 0, -0.92]);
      root.add(wBot);
      root.add(addBallRing(14, 1.33, 0.21, 0, 0.25));
      root.add(addPocketCage(1.33, 0.12, 0.16, 14, 0, brassCage, 0));
      break;
    }

    case 'thrust-plates': {
      const thinP = addZRing(makeRingProfile(0.84, 1.78, 0.10, { ch: 0.025 }), chromeSteel, [0, 0, -0.65]);
      thinP.position.z = -0.26;
      tagPart(thinP, [0, 0, -0.65]);
      root.add(thinP);
      const thickP = addZRing(makeRingProfile(0.84, 1.78, 0.22, { ch: 0.04 }), innerSteel, [0, 0, 0.65]);
      thickP.position.z = 0.24;
      tagPart(thickP, [0, 0, 0.65]);
      root.add(thickP);
      root.add(addSealWasher(1.12, 1.52, -0.04, crimsonSeal, 0));
      break;
    }

    case 'bottom-roller': {
      root.add(addZRing(makeRingProfile(1.38, 1.80, 0.56, { rib: 0.12, ch: 0.05 }), chromeSteel, [0, 0, -0.75]));
      root.add(addZRing(makeRingProfile(0.82, 1.18, 0.86, { ch: 0.06 }), innerSteel, [0, 0, 0.85]));
      root.add(addRollerRing(22, 1.28, 0.088, 0.088, 0.72, 0, 0.2));
      root.add(addSealWasher(1.14, 1.44, 0.48, crimsonSeal, 1.15));
      root.add(addSealWasher(1.14, 1.44, -0.48, crimsonSeal, -1.15));
      break;
    }

    case 'cam-follower-yoke': {
      root.add(addZRing(makeRingProfile(1.24, 1.88, 0.66, { rib: 0.14, ch: 0.09 }), chromeSteel, [0, 0, -0.8]));
      root.add(addZRing(makeRingProfile(0.62, 1.00, 0.72, { ch: 0.05 }), innerSteel, [0, 0, 0.85]));
      root.add(addRollerRing(22, 1.12, 0.095, 0.095, 0.74, 0, 0.2));
      root.add(addSealWasher(0.98, 1.32, 0.56, crimsonSeal, 1.18));
      root.add(addSealWasher(0.98, 1.32, -0.56, crimsonSeal, -1.18));
      break;
    }

    case 'cam-follower-stud': {
      const head = addZRing(makeRingProfile(1.12, 1.84, 0.62, { ch: 0.09 }), chromeSteel, [0, 0, 0.95]);
      head.position.z = 0.55;
      tagPart(head, [0, 0, 0.95]);
      root.add(head);
      root.add(addRollerRing(20, 1.00, 0.088, 0.088, 0.66, 0.55, 0.45));
      root.add(addSealWasher(0.88, 1.24, 1.06, crimsonSeal, 1.45));
      // Stud shaft
      const studGeom = new THREE.CylinderGeometry(0.58, 0.58, 1.65, 36);
      studGeom.rotateX(Math.PI / 2);
      const stud = new THREE.Mesh(studGeom, darkSteel);
      stud.position.z = -0.35;
      stud.castShadow = true;
      tagPart(stud, [0, 0, -0.75]);
      root.add(stud);
      // Thread section
      const thrGeom = new THREE.CylinderGeometry(0.46, 0.46, 1.05, 36);
      thrGeom.rotateX(Math.PI / 2);
      const thr = new THREE.Mesh(thrGeom, innerSteel);
      thr.position.z = -1.35;
      thr.castShadow = true;
      tagPart(thr, [0, 0, -1.1]);
      root.add(thr);
      for (let t = 0; t < 8; t++) {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.465, 0.022, 10, 36), darkSteel);
        ring.position.z = -1.78 + t * 0.11;
        tagPart(ring, [0, 0, -1.1]);
        root.add(ring);
      }
      break;
    }

    case 'housed-units': {
      const housingGrp = new THREE.Group();
      // Base foot
      const base = new THREE.Mesh(new THREE.BoxGeometry(4.1, 0.44, 1.26), castIron);
      base.position.set(0, -1.56, 0);
      base.castShadow = true;
      base.receiveShadow = true;
      housingGrp.add(base);
      // Mounting feet bosses
      for (const sx of [-1.55, 1.55]) {
        const slot = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.48, 24), rollerChrome);
        slot.position.set(sx, -1.56, 0);
        housingGrp.add(slot);
      }
      // Pillow block housing body
      const bodyRing = addZRing(makeRingProfile(1.48, 1.98, 0.56, { ch: 0.08 }), castIron, [0, 0, 0]);
      housingGrp.add(bodyRing);
      const neck = new THREE.Mesh(new THREE.BoxGeometry(2.65, 1.35, 1.12), castIron);
      neck.position.set(0, -0.82, 0);
      neck.castShadow = true;
      housingGrp.add(neck);
      // Grease nipple
      const nipple = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.12, 0.28, 20), brassCage);
      nipple.position.set(0, 2.08, 0);
      housingGrp.add(nipple);
      tagPart(housingGrp, [0, -0.35, -0.75]);
      root.add(housingGrp);

      // Insert bearing
      root.add(addZRing(makeRingProfile(1.22, 1.48, 0.42, { ch: 0.04 }), chromeSteel, [0, 0, 0.4]));
      root.add(addZRing(makeRingProfile(0.68, 1.06, 0.72, { ch: 0.06 }), innerSteel, [0, 0, 0.85]));
      root.add(addBallRing(10, 1.14, 0.19, 0, 0.55, 0.15));
      root.add(addSealWasher(1.02, 1.32, 0.36, crimsonSeal, 1.15));
      // Locking collar
      const collar = addZRing(makeRingProfile(0.72, 1.18, 0.22, { ch: 0.04 }), darkSteel, [0, 0, 1.45]);
      collar.position.z = 0.78;
      tagPart(collar, [0, 0, 1.45]);
      root.add(collar);
      break;
    }

    default: {
      root.add(addZRing(makeRingProfile(1.36, 1.85, 0.52, { grooveDepth: 0.24, grooveSide: 'inner', ch: 0.06 }), chromeSteel, [0, 0, -0.75]));
      root.add(addZRing(makeRingProfile(0.70, 1.12, 0.52, { grooveDepth: 0.24, grooveSide: 'outer', ch: 0.06 }), innerSteel, [0, 0, 0.75]));
      root.add(addBallRing(10, 1.24, 0.26, 0, 0.2));
      break;
    }
  }

  return root;
}
