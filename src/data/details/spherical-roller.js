// Spherical Roller Bearings — all content below is taken from the NIBL Rolling Bearings
// dimensional catalogue (Spherical Roller Bearing section). Nothing is added from other sources.

const IMG = '/images/details/spherical-roller/';
const CL = ['C2', 'CN', 'C3', 'C4', 'C5'].map((g) => ({ name: g, sub: ['min', 'max'] }));

const sphericalRoller = {
  designsLead:
    'Self-aligning double row bearing — a combination of radial and axial bearing. It carries very high radial loads and axial loads in both directions, and works even when shaft and housing are, or become, misaligned under load.',
  designs: [
    { name: 'Cylindrical bore, steel cage', code: '213..EAB33 · 222..EAB33 · 223..EAB33', image: IMG + 'design-eab33.jpg', type3d: 'EA', short: 'EAB33', text: 'High capacity design with steel cage.' },
    { name: 'Cylindrical bore, brass cage', code: '213..EM · 222..EM · 223..EM', image: IMG + 'design-em.jpg', type3d: 'EM', short: 'EM', text: 'High capacity design with machined brass cage.' },
    { name: 'Tapered bore', code: '213..EAKB33 · 222..EAKB33 · 223..EAKB33', image: IMG + 'design-eakb33.jpg', type3d: 'K', short: 'Tapered bore', text: 'Bore taper 1:12, suffix K.' },
  ],

  features: [
    { title: 'Self-aligning', text: 'Shaft deflection and housing distortion from shock or heavy loads are compensated by internal self-alignment. Corner loading of rollers cannot develop.' },
    { title: 'Heavy loads', text: 'The favoured choice for heavy loads, difficult housing alignment or expected shaft deflection.' },
    { title: 'Lubrication', text: 'Mostly oil lubricated. Suffix B33: circumferential groove and three lubrication holes in the outer ring. Vertical shafts need oil lubrication.' },
    { title: 'Operating temperature', text: 'Dimensionally stable up to +200 °C. With steel cage: -30 °C to +200 °C.' },
    { title: 'Speed', text: 'Do not exceed the limiting speeds given in the size table.' },
  ],

  cages: [
    { name: 'Steel', code: 'EA', image: IMG + 'cage-1.jpg', series: '213.., 222.., 223..' },
    { name: 'Brass', code: 'EM', image: IMG + 'cage-2.jpg', series: '230.., 231.., 232..' },
  ],

  info: [
    {
      title: 'LL series spherical roller bearings',
      image: IMG + 'll-1.jpg',
      text: [
        'Improved version of the standard series: cleaner, more homogeneous steel with reduced oxygen, titanium and nitrogen; stabilised at 200 °C.',
        'Close tolerances on the basis of class 5 of ISO 492. Bore and outside surfaces to 0.4 µm Ra, raceways to 0.08 µm Ra.',
        'A floating guide ring between the rollers spreads the load and prevents roller edge contact — longer fatigue life, less friction and noise.',
        'Suffix LL, with A for steel cage and M for brass cage.',
      ],
    },
  ],

  formulas: {
    title: 'Equivalent load',
    lines: [
      ['Fa/Fr ≤ e', 'P = Fr + Y1 · Fa'],
      ['Fa/Fr > e', 'P = 0.67 · Fr + Y2 · Fa'],
      ['Static', 'P0 = F0r + Y0 · F0a'],
    ],
    note: 'e, Y1, Y2 and Y0 are given for each bearing in the size table.',
  },

  suffixGroups: [
    { name: 'Design & cage', items: [['EA', 'high capacity, steel cage'], ['EM', 'high capacity, machined brass cage']] },
    { name: 'Bore & lubrication', items: [['K', 'tapered bore 1:12'], ['B33', 'lubrication groove & holes (W33)']] },
    { name: 'Clearance', items: [['C2', '< normal'], ['C0', 'normal, not marked'], ['C3', '> normal'], ['C4', '> C3'], ['C5', '> C4']] },
  ],

  tables: [
    {
      title: 'Radial internal clearance — cylindrical bore',
      lead: 'Bore d (mm)', leadCols: ['over', 'incl.'], groups: CL, unit: 'Values in µm.',
      rows: [
        [18, 24, 10, 20, 20, 35, 35, 45, 45, 60, 60, 75],
        [24, 30, 15, 25, 25, 40, 40, 55, 55, 75, 75, 95],
        [30, 40, 15, 30, 30, 45, 45, 60, 60, 80, 80, 100],
        [40, 50, 20, 35, 35, 55, 55, 75, 75, 100, 100, 125],
        [50, 65, 20, 40, 40, 65, 65, 90, 90, 120, 120, 150],
        [65, 80, 30, 50, 50, 80, 80, 110, 110, 145, 145, 185],
        [80, 100, 35, 60, 60, 100, 100, 135, 135, 180, 180, 225],
        [100, 120, 40, 75, 75, 120, 120, 160, 160, 210, 210, 260],
        [120, 140, 50, 95, 95, 145, 145, 190, 190, 240, 240, 300],
        [140, 160, 60, 110, 110, 170, 170, 220, 220, 280, 280, 350],
        [160, 180, 65, 120, 120, 180, 180, 240, 240, 310, 310, 430],
        [180, 200, 70, 130, 130, 200, 200, 260, 260, 340, 340, 430],
        [200, 225, 80, 140, 140, 220, 220, 290, 290, 380, 380, 470],
        [225, 250, 90, 150, 150, 240, 240, 320, 320, 420, 420, 520],
      ],
    },
    {
      title: 'Radial internal clearance — tapered bore',
      lead: 'Bore d (mm)', leadCols: ['over', 'incl.'], groups: CL, unit: 'Values in µm.',
      rows: [
        [18, 24, 15, 25, 25, 35, 35, 45, 45, 60, 60, 75],
        [24, 30, 20, 30, 30, 40, 40, 55, 55, 75, 75, 95],
        [30, 40, 25, 35, 35, 50, 50, 65, 65, 85, 85, 105],
        [40, 50, 30, 45, 45, 60, 60, 80, 80, 100, 100, 130],
        [50, 65, 40, 55, 55, 75, 75, 95, 95, 120, 120, 160],
        [65, 80, 50, 70, 70, 95, 95, 120, 120, 150, 150, 200],
        [80, 100, 55, 80, 80, 110, 110, 140, 140, 180, 180, 230],
        [100, 120, 65, 100, 100, 135, 135, 170, 170, 220, 220, 280],
        [120, 140, 80, 120, 120, 160, 160, 200, 200, 260, 260, 330],
        [140, 160, 90, 130, 130, 180, 180, 230, 230, 300, 300, 380],
        [160, 180, 100, 140, 140, 200, 200, 260, 260, 340, 340, 430],
        [180, 200, 110, 160, 160, 220, 220, 290, 290, 370, 370, 470],
        [200, 225, 120, 180, 180, 250, 250, 320, 320, 410, 410, 520],
        [225, 250, 140, 200, 200, 270, 270, 350, 350, 450, 450, 570],
      ],
    },
  ],
};

export default sphericalRoller;
