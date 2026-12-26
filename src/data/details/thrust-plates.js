// Thrust Plates — all content below is taken from the NIBL Rolling Bearings dimensional catalogue
// (Needle & Roller Thrust Bearings section). Nothing is added from other sources.

const IMG = '/images/details/thrust/';

const thrustPlates = {
  designsLead:
    'Made from hardened bearing steel. The plate in the thrust bearing forms one raceway; the opposing raceway is usually a separate thrust plate of similar design.',
  designsImage: '/images/drawings/thrust-cp.svg',
  designs: [
    { name: 'CP thin series', short: 'CP thin', type3d: 'THIN', code: 'For AX', image: IMG + 'dwg-cp.png', text: 'Minimal thickness and economical — use whenever support and running accuracy allow.' },
    { name: 'CP thick series', short: 'CP thick', type3d: 'THICK', code: 'For AX / AR', image: IMG + 'dwg-cp.png', text: 'Can be supported on a more restricted or discontinuous shoulder.' },
    { name: 'CPR heavy series', short: 'CPR', type3d: 'CPR', code: 'For AR heavy', image: IMG + 'dwg-cpr.png', text: 'Heavy plates for roller thrust bearings.' },
  ],

  features: [
    { title: 'Centring', text: 'When the thrust bearing is centred by the revolving part, centre the thrust plate on the stationary part, and vice versa. Shaft h10, housing H10 on d1.' },
    { title: 'Support', text: 'Thin plates need flat, rigid, continuous support across the raceway area Eb to Ea. Roller thrust plates should be supported over the whole raceway area.' },
    { title: 'Alternative raceway', text: 'A shoulder face or inserted ring can replace the plate if it has the right geometry, ≤ 0.5 µm CLA finish and 58–64 HRC.' },
  ],
};

export default thrustPlates;
