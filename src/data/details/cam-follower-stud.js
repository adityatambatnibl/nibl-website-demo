// Stud Type Track Rollers — all content below is taken from the NIBL Rolling Bearings dimensional
// catalogue (Track Rollers section). Nothing is added from other sources.

const IMG = '/images/details/cam-followers/';

const camFollowerStud = {
  designsLead:
    'Solid stud of high tensile strength; the raceway area and abutment surfaces are hardened. Needles are cage guided or full complement, in a thick-walled outer ring, usually crowned.',
  designsCols: 4,
  designsImage: '/images/drawings/cf-stud-designs.svg',
  designs: [
    { name: 'KR', short: 'KR', type3d: 'KR', code: 'With cage', image: IMG + 't-kr.jpg', text: 'Stud type track roller with cage.' },
    { name: 'KR-EE', short: 'KR-EE', type3d: 'KREE', code: 'With cage, sealed', image: IMG + 't-kr-ee.jpg', text: 'Lip seals — low maintenance. -30 °C to +100 °C.' },
    { name: 'KRV / KRV-EE', short: 'KRV-EE', type3d: 'KRV', code: 'Full complement', image: IMG + 't-krv.jpg', text: 'Higher loads than KR; slightly lower speed and more frequent relubrication.' },
    { name: 'KRE / KRV E', code: 'Eccentric collar', image: IMG + 't-kre.jpg', text: 'With eccentric collar. Also KRV-E-EE and KR-EE-A (anti-corrosion coating).' },
  ],

  features: [
    { title: 'Heavy outer ring', text: 'Thick-walled outer ring of high strength steel, hardened to 58–61.5 HRC, for heavy radial loads with repeated shocks.' },
    { title: 'Crowned outer ring', text: 'Convex outside surface tolerates out-of-parallel contact surfaces and reduces edge stress. Cylindrical outer ring available for special uses.' },
    { title: 'Clean lubrication', text: 'No oil hole or groove in the outer ring, so no dirt enters and the track does not scale or gall. Lubricate through oil holes under the needles.' },
    { title: 'Minimum load', text: 'Keep C0rw / Fr below 60 so the roller does not slip on the mating surface.' },
    { title: 'Easy mounting', text: 'Thread on the stud end, and a slot or hexagonal socket in the ribbed end. Tighten the nut to the torque MA in the table.' },
    { title: 'Lubrication nipples', text: 'Supplied with drive fit nipples that must be pressed in before fitting: NIPA 1 (D 16–19), NIPA 1×4.5 (22–32), NIPA 2×7.5 (35–52), NIPA 3×9.5 (62–92).' },
  ],

  info: [
    { title: 'Drive fit lubrication nipple', image: IMG + 'nipple.png', text: ['Stud type track rollers are supplied with drive fit lubrication nipples that must be pressed in correctly before fitting the bearings.'] },
  ],

  tables: [
    {
      title: 'Radial internal clearance',
      lead: 'Bore d (mm)', leadCols: ['over', 'incl.'],
      groups: ['C2', 'CN', 'C3', 'C4'].map((g) => ({ name: g, sub: ['min', 'max'] })),
      unit: 'Values in µm.',
      rows: [
        ['–', 24, 0, 25, 20, 45, 35, 60, 50, 75],
        [24, 30, 0, 25, 20, 45, 35, 60, 50, 75],
        [30, 40, 5, 30, 25, 50, 45, 70, 60, 85],
        [40, 50, 5, 35, 30, 60, 50, 80, 70, 100],
        [50, 65, 10, 40, 40, 70, 60, 90, 80, 110],
        [65, 80, 10, 45, 40, 75, 65, 100, 90, 125],
        [80, 100, 15, 50, 50, 85, 75, 110, 105, 140],
        [100, 120, 15, 55, 50, 90, 85, 125, 125, 165],
        [120, 140, 15, 60, 60, 105, 100, 145, 145, 190],
      ],
    },
  ],
};

export default camFollowerStud;
