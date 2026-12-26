// Bearing "types" per product, read from a table row's designation, plus the drawing for each type.
// Used by the size-table popup and the design cards.

const CRB_ORDER = ['NU', 'NJ', 'NUP', 'NH', 'N', 'NF', 'WOR', 'NCVE'];
const SRB_ORDER = ['EA', 'EM', 'EAK', 'EMK'];

export const TYPE_LABEL = {
  open: 'Open', zz: 'ZZ · two metal shields', '2rs': '2RS · two rubber seals',
  WOR: 'N..WOR', NCVE: 'NC..VE',
  BE: '72..BE / 73..B', TN: '72..BETN', TNRS: '72..BETN-2RS',
  EA: 'Steel cage', EM: 'Brass cage', EAK: 'Tapered bore, steel cage', EMK: 'Tapered bore, brass cage', K: 'Tapered bore',
};

function crbTypes(row) {
  const out = [];
  for (const key of ['nu', 'nj', 'nup', 'nf', 'n', 'nh']) {
    const desig = String(row[key] || '').trim();
    if (!desig || desig === '-') continue;
    const m = desig.replace(/\s+/g, '').match(/^(NUP|NU|NJ|NF|NH|NC|N)(?=\d)/i);
    if (!m) continue;
    let type = m[1].toUpperCase();
    if (/WOR/i.test(desig)) type = 'WOR';
    else if (type === 'NC') type = 'NCVE';
    if (!out.some((o) => o.type === type)) out.push({ type, desig });
  }
  return out.sort((a, b) => CRB_ORDER.indexOf(a.type) - CRB_ORDER.indexOf(b.type));
}

function srbTypes(row) {
  const desig = String(row.des || '').trim();
  if (!desig || desig === '-') return [];
  const suffix = desig.replace(/\s+/g, '').replace(/^\d+/, '').toUpperCase();
  const brass = /M/.test(suffix);
  const taper = /K/.test(suffix);
  return [{ type: (brass ? 'EM' : 'EA') + (taper ? 'K' : ''), desig: desig.replace(/\*$/, '') }];
}

function dgbbTypes(row) {
  const out = [];
  for (const [key, type] of [['open', 'open'], ['zz', 'zz'], ['rs', '2rs']]) {
    const desig = String(row[key] || '').trim();
    if (desig && desig !== '-') out.push({ type, desig });
  }
  return out;
}

function sabbTypes(row) {
  const desig = String(row.desig || '').trim();
  if (!desig || desig === '-') return [];
  const sfx = desig.replace(/\s+/g, '').replace(/^\d+/, '').toUpperCase();
  const type = /2RS/.test(sfx) ? '2RS' : /K-|-K/.test(sfx) ? 'K' : /KM|M$/.test(sfx) ? 'M' : 'TN';
  return [{ type, desig }];
}

function acbbTypes(row) {
  const desig = String(row.desig || '').trim();
  if (!desig || desig === '-') return [];
  const sfx = desig.replace(/\s+/g, '').replace(/^\d+/, '').toUpperCase();
  const type = /2RS/.test(sfx) ? 'TNRS' : /TN/.test(sfx) ? 'TN' : 'BE';
  return [{ type, desig }];
}

export function rowTypes(slug, row) {
  if (slug === 'magneto') return row.desig ? [{ type: 'E', desig: row.desig }] : [];
  if (slug === 'taper-roller') return row.desig ? [{ type: 'T', desig: row.desig }] : [];
  if (slug === 'cam-follower-stud') { const t = String(row.type || '').trim(); return t ? [{ type: /^KRV/i.test(t) ? 'KRV' : /EE/i.test(t) ? 'KREE' : 'KR', desig: t }] : []; }
  if (slug === 'cam-follower-yoke') {
    const out = [];
    for (const k of ['gap', 'sealed']) { const t = String(row[k] || '').trim(); if (t && t !== '-') out.push({ type: (/^NATV/i.test(t) ? 'NATV' : 'NATR') + (k === 'sealed' ? 'EE' : ''), desig: t }); }
    return out;
  }
  if (slug === 'bottom-roller') return row.des ? [{ type: String(row.holder || 'SL').toUpperCase(), desig: String(row.des).trim() }] : [];
  if (slug === 'needle-roller-thrust') { const p0 = (String(row.des || '').match(/^A[XR]Z?/i) || [''])[0].toUpperCase(); return p0 ? [{ type: p0, desig: String(row.des).trim() }] : []; }
  if (slug === 'thrust-plates') return row.des ? [{ type: /CPR/i.test(row.col) ? 'CPR' : /thick/i.test(row.col) ? 'THICK' : 'THIN', desig: String(row.des).trim() }] : [];
  if (slug === 'needle-bushes') {
    const des = String(row.des || '').trim();
    if (!des) return [];
    if (/^IM/i.test(des)) return [{ type: 'IM', desig: des }];
    const caged = (p) => /^(DB|BD|DBJ|MNJ|JV)/i.test(p);
    const closed = (p) => /^(CN|[A-Z]*F)$/i.test(p);
    const type = (p) => (caged(p) ? (closed(p) ? 'CC' : 'CO') : closed(p) ? 'FC' : 'FO');
    const m = des.match(/^([A-Z]+)\s*,\s*([A-Z]+)\s+(.*)$/i); // "DL,DLF 610" -> DL 610 / DLF 610
    if (m) return [{ type: type(m[1]), desig: `${m[1]} ${m[3]}` }, { type: type(m[2]), desig: `${m[2]} ${m[3]}` }];
    const p0 = (des.match(/^[A-Z]+/i) || [''])[0];
    return [{ type: type(p0), desig: des }];
  }
  if (slug === 'full-complement-needle') return row.des ? [{ type: 'Ew' in row || 'C_w' in row ? 'RNA' : 'NA', desig: String(row.des).trim() }] : [];
  if (slug === 'needle-roller') {
    const ok = (v) => v && String(v).trim() && String(v).trim() !== '-';
    if (ok(row.des) && row.shaft !== undefined) return [{ type: 'IM', desig: row.des }];
    const pairs = 'nbi' in row || 'na' in row ? [['nbi', 'NBI'], ['na', 'NA']] : [['nb', 'NB'], ['rna', 'RNA']];
    return pairs.filter(([k]) => ok(row[k])).map(([k, type]) => ({ type, desig: String(row[k]).trim() }));
  }
  if (slug === 'deep-groove-ball') return dgbbTypes(row);
  if (slug === 'self-aligning-ball') return sabbTypes(row);
  if (slug === 'angular-contact-ball') return acbbTypes(row);
  if (slug === 'cylindrical-roller') return crbTypes(row);
  if (slug === 'spherical-roller') return srbTypes(row);
  return [];
}

// a design card's type matches a row's type ("K" card = every tapered-bore bearing)
export function typeMatches(cardType, rowType) {
  if (cardType === 'NATR' || cardType === 'NATV') return rowType.startsWith(cardType);
  if (cardType === 'NB') return rowType === 'NB' || rowType === 'RNA';
  if (cardType === 'NBI') return rowType === 'NBI' || rowType === 'NA';
  return cardType === 'K' ? rowType.endsWith('K') : cardType === rowType;
}

export function typeDrawing(slug, type) {
  if (slug === 'magneto') return '/images/drawings/magneto-e.svg';
  if (slug === 'taper-roller') return '/images/drawings/tr-t.svg';
  if (slug === 'needle-sets') return `/images/drawings/nset-${{ FLAT: 'flat', ROUND: 'round' }[type] || 'set'}.svg`;
  if (slug === 'combined') return `/images/drawings/comb-${type === 'RAXPZ' ? 'pz' : 'rax'}.svg`;
  if (slug === 'cam-follower-stud' || slug === 'cam-follower-yoke') return `/images/drawings/cf-${type.toLowerCase()}.svg`;
  if (slug === 'bottom-roller') return `/images/drawings/br-${({ CL: 'cl', SL: 'sl', PIN: 'pin' })[type] || 'special'}.svg`;
  if (slug === 'needle-roller-thrust') return `/images/drawings/thrust-${type.toLowerCase()}.svg`;
  if (slug === 'thrust-plates') return '/images/drawings/thrust-cp.svg';
  if (slug === 'needle-bushes') return `/images/drawings/bush-${type.toLowerCase()}.svg`;
  if (slug === 'full-complement-needle') return `/images/drawings/fcn-${type === 'RNA' ? 'rna' : 'na'}.svg`;
  if (slug === 'needle-roller') return `/images/drawings/needle-${{ NB: 'nb', RNA: 'nb', NBI: 'nbi', NA: 'nbi', IM: 'im' }[type] || 'nb'}.svg`;
  if (slug === 'deep-groove-ball') return `/images/drawings/dgbb-${type}.svg`;
  if (slug === 'self-aligning-ball') return `/images/drawings/sabb-${type.toLowerCase()}.svg`;
  if (slug === 'cylindrical-roller') return `/images/drawings/crb-${type.toLowerCase()}.svg`;
  if (slug === 'angular-contact-ball') return `/images/drawings/acbb-${type.toLowerCase()}.svg`;
  if (slug === 'spherical-roller') return `/images/drawings/srb-${{ EA: 'eab33', EM: 'em', EAK: 'eak', EMK: 'emk', K: 'eak' }[type]}.svg`;
  return null;
}

// the 3D variant for a card type
export function type3dVariant(slug, type) {
  if (slug === 'spherical-roller' && type === 'K') return 'EAK';
  return type;
}
