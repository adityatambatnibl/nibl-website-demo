// Deep Groove Ball Bearings — all content below is taken from the NIBL Rolling Bearings
// dimensional catalogue (Deep Groove Ball Bearing section). Nothing is added from other sources.

const deepGrooveBall = {
  intro:
    'Single row deep groove ball bearings in the 60, 62, 63 and 64 series — open, with metal shields (Z / ZZ) or with synthetic rubber seals (RS / 2RS).',

  designs: [
    { name: 'Open', short: 'Open', type3d: 'open', code: '60, 62, 63, 64', text: 'Single row deep groove ball bearing.' },
    { name: 'With shields', short: 'ZZ', type3d: 'zz', code: '…-Z  ·  …-ZZ', text: 'One metal shield (Z) or two metal shields (ZZ).' },
    { name: 'With seals', short: '2RS', type3d: '2rs', code: '…-RS  ·  …-2RS', text: 'One synthetic rubber seal (RS) or two seals (2RS).' },
  ],
  designsImage: '/images/drawings/deep-groove-ball-designs.svg',

  comparison: {
    title: 'Shield or seal?',
    columns: ['Shield type (ZZ)', 'Non-contact rubber seal', 'Contact rubber seal'],
    rows: [
      ['Torque', 'Low', 'Low', 'Higher than ZZ and non-contact seal'],
      ['Speed capability', 'Good', 'Good', 'Limited by contact seals'],
      ['Grease sealing', 'Good', 'Better than ZZ', 'A little better than non-contact seal'],
      ['Dust resistance', 'Good', 'Better than ZZ', 'Best'],
      ['Water resistance', 'Not suitable', 'Not suitable', 'Good'],
      ['Operating temperature', '-10 °C to +110 °C', '-10 °C to +110 °C', '-10 °C to +100 °C'],
    ],
  },

  // Short form of the catalogue suffix list
  suffixGroups: [
    { name: 'Clearance', items: [['C2', 'less than normal'], ['CN', 'normal'], ['C3', 'greater than normal'], ['C4', 'greater than C3'], ['C5', 'greater than C4']] },
    { name: 'Shields & seals', items: [['Z', '1 metal shield'], ['ZZ', '2 metal shields'], ['RS', '1 rubber seal'], ['2RS', '2 rubber seals']] },
    { name: 'Snap ring', items: [['N', 'snap ring groove'], ['NR', 'groove with snap ring']] },
  ],

  clearance: {
    title: 'Radial internal clearance (cylindrical bore)',
    unit: 'µm',
    groups: ['C2', 'CN', 'C3', 'C4', 'C5'],
    // [bore over, bore incl, C2 min, C2 max, CN min, CN max, C3 min, C3 max, C4 min, C4 max, C5 min, C5 max]
    rows: [
      [2.5, 6, 0, 7, 2, 13, 8, 23, null, null, null, null],
      [6, 10, 0, 7, 2, 13, 8, 23, 14, 29, 20, 37],
      [10, 18, 0, 9, 3, 18, 11, 25, 18, 33, 25, 45],
      [18, 24, 0, 10, 5, 20, 13, 28, 20, 36, 28, 48],
      [24, 30, 1, 11, 5, 20, 13, 28, 23, 41, 30, 53],
      [30, 40, 1, 11, 6, 20, 15, 33, 28, 46, 40, 64],
      [40, 50, 1, 11, 6, 23, 18, 36, 30, 51, 45, 73],
      [50, 65, 1, 15, 8, 28, 23, 43, 38, 61, 55, 90],
      [65, 80, 1, 15, 10, 30, 25, 51, 46, 71, 65, 105],
      [80, 100, 1, 18, 12, 36, 30, 58, 53, 84, 75, 120],
      [100, 120, 2, 20, 15, 41, 36, 66, 61, 97, 90, 140],
      [120, 140, 2, 23, 18, 48, 41, 81, 71, 114, 105, 160],
    ],
  },

  precaution:
    'If the bearing load is too small during operation, slippage can occur between the balls and raceways, which may cause smearing. The heavier the balls and cage, the higher this tendency — especially for large bearings. If very small loads are expected, contact NIBL to select a suitable bearing.',
};

export default deepGrooveBall;
