// Full Complement Needle Roller Bearings — all content below is taken from the NIBL Rolling
// Bearings dimensional catalogue. Nothing is added from other sources.

const IMG = '/images/details/full-complement-needle/';

const fullComplementNeedle = {
  designsLead:
    'Through-hardened outer ring with a full complement of needles: high static and dynamic load capacity, and able to withstand overload, shock and vibration. The needles are retained in the outer ring for easy assembly.',
  designs: [
    { name: 'With inner ring', short: 'NA', type3d: 'NA', code: 'NA 1000 · 2000 · 22000 · 3000', image: IMG + 'type-na.jpg', text: 'Standard complete bearing with convex inner ring raceway (R6).' },
    { name: 'Without inner ring', short: 'RNA', type3d: 'RNA', code: 'RNA 1000 · 2000 · 22000 · 3000', image: IMG + 'type-rna.jpg', text: 'The shaft journal is the raceway — 58–64 HRC for full load capacity.' },
  ],
  designsImage: '/images/drawings/fcn-designs.svg',

  features: [
    { title: 'Oscillating motion', text: 'Particularly suited to oscillating motion; also high speed where alignment is good.' },
    { title: 'Inner ring R6', text: 'Convex raceway, same width as the outer ring, no oil hole. Misalignment 1 in 1000 continuous, 2 in 1000 temporarily. Axial displacement up to 5% of ring width. Inner ring alone: BI…R6, e.g. BI 2020 R6.' },
    { title: 'Cylindrical inner rings', text: 'On request: with oil hole (BIC) or wider than the outer ring (BICG) for shaft expansion or lateral movement.' },
    { title: 'Radial play', text: 'Normal, or selected from the lower half (TB) or upper half (TC) of the tolerance — e.g. RNA 1020 TB, NA…TC. For d > 130 mm TB/TC only on request.' },
    { title: 'Tolerances & mounting', text: 'Rings to ISO 492. Shaft seat or raceway IT5 or IT6, housing bore IT6 or IT7.' },
  ],
};

export default fullComplementNeedle;
