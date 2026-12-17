// Needle Roller Bearings with cage guided needles — all content below is taken from the NIBL
// Rolling Bearings dimensional catalogue. Nothing is added from other sources.

const IMG = '/images/details/needle-roller/';

const needleRoller = {
  designsLead:
    'Outer ring of through-hardened bearing steel; the cage guides the needles and retains them in the outer ring. Without inner ring the shaft journal is the raceway — it needs 58–64 HRC and the correct surface finish.',
  designsImage: IMG + 'types.jpg',
  designs: [
    { name: 'Without inner ring', code: 'NB · RNA 49', image: IMG + 'dwg-nb.png', text: 'Economical, with close control of radial clearance in operation. Needle complement bore tolerance F6.' },
    { name: 'With inner ring', code: 'NBI · NA 49', image: IMG + 'dwg-nbi.png', text: 'For when the shaft cannot be finished as a raceway. Tolerances ISO 492 normal class, clearance ISO 5753 (mostly C0), chamfers ISO 582.' },
  ],

  features: [
    { title: 'Construction', text: 'Integral end flanges on a one-piece channel shaped outer ring (Fw ≥ 12 mm), or inserted end washers (Fw ≤ 12 mm). Flange bores pilot the cage.' },
    { title: 'Steel cage', text: 'Retains the needles inward, keeps them stable and minimises friction. Maximum strength for the high load ratings.' },
    { title: 'Lubrication', text: 'Lubricating groove and hole in the outer ring (not on the smallest sizes).' },
    { title: 'Loads', text: 'Radial loads only. Maximum dynamic radial load ≤ C/3.' },
    { title: 'Mounting', text: 'Shaft seat or raceway to IT5 or IT6, housing bore IT6 or IT7. Locate the outer ring axially. Bearings mounted side by side need the same cross section and clearance.' },
  ],

  comparison: {
    title: 'Mounting tolerances',
    lead: 'Rotation conditions',
    columns: ['Housing', 'Shaft (no inner ring)', 'Shaft (with inner ring)'],
    rows: [
      ['Load stationary relative to housing', 'H7 (J7)', 'h6', 'k6 ≤40 · m6 40–140 · n6 >140'],
      ['General work, larger clearances', 'K7', 'g6', '—'],
      ['Load rotates relative to housing', 'N7', 'f6', 'g6'],
    ],
  },
};

export default needleRoller;
