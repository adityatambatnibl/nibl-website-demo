// Cylindrical Roller Bearings — all content below is taken from the NIBL Rolling Bearings
// dimensional catalogue (Cylindrical Roller Bearing section). Nothing is added from other sources.

const IMG = '/images/details/cylindrical-roller/';
const CL = ['C1', 'C2', 'CN', 'C3', 'C4', 'C5'].map((g) => ({ name: g, sub: ['min', 'max'] }));

const cylindricalRoller = {
  designsLead:
    'Solid inner and outer rings with cylindrical rollers guided by a cage. The bearings are separable, so they are easier to fit and dismantle and both rings can be given a tight fit.',
  designsCols: 4,
  designs: [
    { name: 'NU type', code: 'Non-locating', image: IMG + 'type-nu.jpg', type3d: 'NU', text: 'Two ribs on the outer ring, inner ring without ribs. Radial load only.' },
    { name: 'N type', code: 'Non-locating', image: IMG + 'type-n.jpg', type3d: 'N', text: 'Two ribs on the inner ring, outer ring without ribs. Radial load only.' },
    { name: 'NJ type', code: 'Semi-locating', image: IMG + 'type-nj.jpg', type3d: 'NJ', text: 'Two ribs on the outer ring, one on the inner ring. Axial load in one direction.' },
    { name: 'NF type', code: 'Semi-locating', image: IMG + 'type-nf.jpg', type3d: 'NF', text: 'Semi-locating design — guides the shaft axially in one direction.' },
    { name: 'NUP type', code: 'Locating', image: IMG + 'type-nup.jpg', type3d: 'NUP', text: 'Axial load in both directions.' },
    { name: 'NH type (NJ + HJ)', code: 'Locating', image: IMG + 'type-nh.jpg', type3d: 'NH', text: 'NJ bearing with HJ ring — axial load in both directions.' },
    { name: 'N..WOR type', code: 'Full complement', image: IMG + 'type-nwor.jpg', type3d: 'WOR', text: 'Without outer ring — rollers run directly in the bore, e.g. planet gears.' },
    { name: 'NC..VE type', code: 'Full complement', image: IMG + 'type-nc.jpg', type3d: 'NCVE', text: 'Locates the shaft in one direction; allows axial displacement in the other.' },
  ],

  features: [
    { title: 'Load & speed', text: 'Cage bearings are very rigid, carry high radial loads and run faster than full complement designs. Suffix E has a higher capacity roller set.' },
    { title: 'Sealing & lubrication', text: 'Supplied without seal. Lubricated from the end faces with grease or oil.' },
    { title: 'Operating temperature', text: 'With cage: -30 °C to +150 °C. Plastic cage: up to +120 °C, depending on the lubricant.' },
    { title: 'Bearing seats as raceways', text: 'RNU series (without inner ring): the shaft raceway must be made to g6 (housing K6).' },
    { title: 'Axial load', text: 'Fa/Fr should not exceed 0.4. Continuous axial load without radial load is not permissible. Loaded ribs must be supported over their full height.' },
    { title: 'Accuracy', text: 'Dimensional and geometrical tolerances according to ISO 492.' },
  ],

  cages: [
    { name: 'E designs', code: '', image: IMG + 'cage-1.jpg', series: 'NU 2..E, NU 22..E, NU 3..E, NU 23..E · NJ 2..E, NJ 22..E, NJ 3..E, NJ 23..E · NUP 2..E, NUP 22..E, NUP 3..E, NUP 23..E · N 2.., N 3..' },
    { name: 'Series 3 and 23', code: '', image: IMG + 'cage-2.jpg', series: 'NU 3.., NU 23.. · NJ 3.., NJ 23..' },
  ],

  comparison: {
    title: 'Permissible misalignment',
    lead: 'Series',
    columns: ['Permissible misalignment'],
    rows: [
      ['10, 2 & 3', "0.0012 radian (4')"],
      ['22 & 23', "0.0006 radian (3')"],
    ],
  },

  formulas: {
    title: 'Equivalent load',
    lines: [
      ['Non-locating (NU, N)', 'P = Fr'],
      ['Fa/Fr ≤ e', 'P = Fr'],
      ['Fa/Fr > e', 'P = 0.92 · Fr + Y · Fa'],
      ['Static', 'P0 = F0r'],
    ],
    note: 'NJ2, NUP2, NJ3, NUP3: e = 0.2, Y = 0.6 · NJ22, NUP22, NJ23, NUP23: e = 0.3, Y = 0.4.',
  },

  suffixGroups: [
    { name: 'Design', items: [['E', 'increased capacity design'], ['EG15', 'extra load carrying capacity design'], ['VE', 'full complement bearing']] },
    { name: 'Cage', items: [['EP', 'polyamide cage'], ['EM', 'brass cage']] },
    { name: 'Clearance', items: [['C3', 'clearance class']] },
  ],

  tables: [
    {
      title: 'Radial internal clearance — cylindrical bore',
      lead: 'Bore d (mm)',
      leadCols: ['over', 'incl.'],
      groups: CL,
      unit: 'Values in µm.',
      rows: [
        ['–', 24, 5, 15, 0, 25, 20, 45, 35, 60, 50, 75, 75, 100],
        [24, 30, 5, 15, 0, 25, 20, 45, 35, 60, 50, 75, 75, 100],
        [30, 40, 5, 15, 5, 30, 25, 50, 45, 70, 60, 85, 85, 110],
        [40, 50, 5, 18, 5, 35, 30, 60, 50, 80, 70, 100, 100, 130],
        [50, 65, 5, 20, 10, 40, 40, 70, 60, 90, 80, 110, 110, 140],
        [65, 80, 10, 25, 10, 45, 40, 75, 65, 100, 90, 125, 125, 160],
        [80, 100, 10, 30, 15, 50, 50, 85, 75, 110, 105, 140, 140, 175],
        [100, 120, 10, 30, 15, 55, 50, 90, 85, 125, 125, 165, 165, 205],
        [120, 140, 10, 35, 15, 60, 60, 105, 100, 145, 145, 190, 190, 235],
        [140, 160, 10, 35, 20, 70, 70, 120, 115, 165, 165, 215, 215, 265],
        [160, 180, 10, 40, 25, 75, 75, 12, 120, 170, 170, 220, 220, 270],
        [180, 200, 15, 45, 35, 90, 90, 145, 140, 195, 195, 250, 250, 305],
        [200, 225, 15, 50, 45, 105, 105, 165, 160, 220, 220, 280, 2980, 340],
        [225, 250, 15, 50, 45, 110, 110, 175, 170, 235, 235, 300, 300, 365],
      ],
    },
    {
      title: 'Radial internal clearance — second table',
      lead: 'Bore d (mm)',
      leadCols: ['over', 'incl.'],
      groups: CL,
      unit: 'Values in µm. The catalogue heading of this table also reads “cylindrical bore”.',
      rows: [
        ['–', 24, 10, 20, 15, 40, 30, 55, 40, 65, 50, 75, 75, 100],
        [24, 30, 15, 25, 20, 45, 35, 60, 45, 70, 55, 80, 80, 105],
        [30, 40, 15, 25, 20, 45, 40, 65, 55, 80, 70, 95, 95, 120],
        [40, 50, 17, 30, 25, 55, 45, 75, 60, 90, 75, 105, 105, 135],
        [50, 65, 20, 35, 30, 60, 50, 80, 70, 100, 90, 120, 120, 150],
        [65, 80, 25, 40, 35, 70, 60, 95, 85, 120, 110, 145, 145, 180],
        [80, 100, 35, 55, 40, 75, 70, 105, 95, 130, 120, 155, 155, 190],
        [100, 120, 40, 60, 50, 90, 90, 130, 115, 155, 140, 180, 180, 220],
        [120, 140, 45, 70, 55, 100, 100, 145, 130, 175, 160, 205, 205, 250],
        [140, 160, 50, 75, 60, 110, 110, 160, 145, 195, 180, 230, 230, 280],
        [160, 180, 55, 58, 75, 125, 125, 175, 160, 201, 195, 245, 245, 295],
        [180, 200, 60, 90, 85, 140, 140, 195, 180, 235, 220, 275, 275, 330],
        [200, 225, 60, 95, 95, 155, 155, 215, 200, 260, 245, 305, 305, 365],
        [225, 250, 65, 100, 105, 170, 170, 235, 220, 285, 270, 335, 335, 400],
      ],
    },
  ],
};

export default cylindricalRoller;
