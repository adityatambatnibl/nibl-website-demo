// Self-Aligning Ball Bearings — all content below is taken from the NIBL Rolling Bearings
// dimensional catalogue (Self Aligned Ball Bearing section). Nothing is added from other sources.

const IMG = '/images/details/self-aligning-ball/';

const selfAligningBall = {
  designs: [
    { name: 'Cylindrical bore', short: 'TN', type3d: 'TN', code: '10, 12, 13, 22, 23', image: IMG + 'design-cylindrical.jpg', text: 'Open double row bearing with cylindrical bore.' },
    { name: 'Tapered bore', short: 'K', type3d: 'K', code: '12..K · 13..K · 22..K · 23..K', image: IMG + 'design-tapered.jpg', text: 'Bore taper 1:12, suffix K.' },
    { name: 'With seals', short: '2RS', type3d: '2RS', code: '22..-2RS · 22..-K-2RS · 23..-2RS', image: IMG + 'design-sealed.jpg', text: 'Contact seals on both sides, greased and maintenance free.' },
  ],
  designsImage: '/images/drawings/sabb-designs.svg',

  features: [
    { title: 'Design', text: 'Double row, self-retaining units: outer ring with concave raceway, inner ring with cylindrical or tapered bore, ball and cage assemblies. Available open and sealed.' },
    { title: 'Load capacity', text: 'Carries radial load and axial load in both directions.' },
    { title: 'Tapered bore', text: 'Series 12, 13, 22 and 23 are available with a 1:12 tapered bore (suffix K).' },
    { title: 'Sealing & lubrication', text: 'Series 12, 13, 22 and 23 are available sealed (2RS, contact seals both sides), greased with high quality grease and maintenance free.' },
    { title: 'Operating temperature', text: 'Open with brass cage: -30 °C to +150 °C. Polyamide cage: up to +120 °C. Sealed: -30 °C to +100 °C, depending on grease and seal material.' },
    { title: 'Minimum load & speed', text: 'Apply a minimum load of P/Cr = 0.01 to avoid slippage. Do not exceed the limiting speed nG given in the size table.' },
  ],

  comparison: {
    title: 'Permissible misalignment',
    columns: ['Maximum misalignment Ψ'],
    rows: [
      ['Series 112 and 113', 'Ψ ≤ 2.5°'],
      ['Open bearings, series 12 and 22', 'Ψ ≤ 2.5°'],
      ['Open bearings, series 13 and 23', 'Ψ ≤ 3°'],
      ['Sealed bearings (-2RS)', 'Ψ ≤ 1.5°'],
    ],
  },

  cages: [
    { name: 'Steel', code: '', image: IMG + 'cage-steel.jpg', series: '12.. and 12..K series' },
    { name: 'Polyamide', code: 'TN', image: IMG + 'cage-polyamide.jpg', series: '10, 12, 13, 22, 23 series' },
    { name: 'Brass', code: 'KM', image: IMG + 'cage-brass.jpg', series: '10, 12, 13, 22, 23 series' },
  ],

  formulas: {
    title: 'Equivalent load',
    lines: [
      ['Fa/Fr ≤ e', 'P = Fr + Y1 · Fa'],
      ['Fa/Fr > e', 'P = 0.65 · Fr + Y2 · Fa'],
      ['Static', 'P0 = Fr + Y0 · Fa'],
    ],
    note: 'e, Y1, Y2 and Y0 are given for each bearing in the size table.',
  },

  suffixGroups: [
    { name: 'Cage', items: [['TN', 'polyamide cage'], ['KM', 'solid brass cage']] },
    { name: 'Bore', items: [['K', 'tapered bore']] },
    { name: 'Clearance & seal', items: [['C3', 'clearance class'], ['2RS', 'contact seals both sides']] },
  ],

  tables: [
    {
      title: 'Internal clearance — cylindrical bore',
      lead: 'Bore d (mm)',
      leadCols: ['over', 'incl.'],
      groups: ['C2', 'CN', 'C3', 'C4'].map((g) => ({ name: g, sub: ['min', 'max'] })),
      unit: 'Values in µm.',
      rows: [
        ['–', 6, 1, 8, 5, 15, 10, 20, 15, 25],
        [6, 10, 2, 9, 6, 17, 12, 25, 19, 33],
        [10, 14, 2, 10, 6, 19, 13, 26, 21, 35],
        [14, 18, 3, 12, 8, 21, 15, 28, 23, 37],
        [18, 24, 4, 14, 10, 23, 17, 30, 25, 39],
        [24, 30, 5, 16, 11, 24, 19, 35, 29, 46],
        [30, 40, 6, 18, 13, 29, 23, 40, 34, 53],
        [40, 50, 6, 19, 14, 31, 25, 44, 37, 57],
        [50, 65, 7, 21, 16, 36, 30, 50, 45, 69],
        [65, 80, 8, 24, 18, 40, 35, 60, 54, 83],
        [80, 100, 9, 27, 22, 48, 42, 70, 64, 96],
        [100, 120, 10, 31, 25, 56, 50, 83, 75, 114],
      ],
    },
    {
      title: 'Internal clearance — tapered bore',
      lead: 'Bore d (mm)',
      leadCols: ['over', 'incl.'],
      groups: ['C2', 'CN', 'C3', 'C4'].map((g) => ({ name: g, sub: ['min', 'max'] })),
      unit: 'Values in µm.',
      rows: [
        ['–', 24, 7, 17, 13, 26, 20, 33, 28, 42],
        [24, 30, 9, 20, 15, 28, 23, 39, 33, 50],
        [30, 40, 12, 24, 19, 35, 29, 46, 40, 59],
        [40, 650, 14, 27, 22, 39, 33, 52, 45, 65],
        [50, 65, 198, 32, 27, 47, 41, 61, 56, 80],
        [65, 80, 23, 39, 35, 57, 50, 75, 69, 98],
        [80, 100, 29, 47, 42, 68, 62, 90, 84, 116],
        [100, 120, 35, 56, 50, 81, 75, 108, 100, 139],
      ],
    },
  ],
};

export default selfAligningBall;
