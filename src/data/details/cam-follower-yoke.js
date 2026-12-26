// Yoke Type Track Rollers — all content below is taken from the NIBL Rolling Bearings dimensional
// catalogue (Track Rollers section). Nothing is added from other sources.

const IMG = '/images/details/cam-followers/';

const camFollowerYoke = {
  designsLead:
    'Designed to run directly on cams, ramps and slide ways. A thick walled outer ring with profiled outside surface, with needle roller and cage assembly or a full complement of needle / cylindrical rollers; with or without inner ring, sealed or open.',
  designsCols: 4,
  designsImage: '/images/drawings/cf-yoke-designs.svg',
  designs: [
    { name: 'RSTO', code: 'Without inner ring', image: IMG + 't-rsto.jpg', text: 'No axial guidance, no seals. Not self-retaining.' },
    { name: 'STO', code: 'With inner ring', image: IMG + 't-sto.jpg', text: 'No axial guidance. Not self-retaining.' },
    { name: 'RNA 22-2RSR', code: 'Without inner ring', image: IMG + 't-rna22.jpg', text: 'Sealed both sides.' },
    { name: 'NA 22-2RSR', code: 'With inner ring', image: IMG + 't-na22.jpg', text: 'Sealed both sides.' },
    { name: 'NATR / NATR-EE', short: 'NATR', type3d: 'NATR', code: 'Caged, axial guidance', image: IMG + 't-natr.jpg', text: 'Thrust washers give axial guidance. EE: plastic seals both sides.' },
    { name: 'NATV / NATV-EE', short: 'NATV', type3d: 'NATV', code: 'Full complement', image: IMG + 't-natv.jpg', text: 'More rollers, higher load capacity. EE: sealed both sides.' },
    { name: 'NATV-EE-A', code: 'Full complement', image: IMG + 't-natv-ee-a.jpg', text: 'With anti-corrosion coating.' },
    { name: 'NUTR', code: 'Full complement cylindrical', image: IMG + 't-nutr.jpg', text: 'Cylindrical rollers without cage; outer ring guided by the rollers.' },
  ],

  features: [
    { title: 'Heavy outer ring', text: 'Thick-walled outer ring of high strength steel, hardened to 58–61.5 HRC, for heavy radial loads with repeated shocks.' },
    { title: 'Crowned outer ring', text: 'Convex outside surface tolerates out-of-parallel contact surfaces and reduces edge stress. Cylindrical outer ring available for special uses.' },
    { title: 'Clean lubrication', text: 'No oil hole or groove in the outer ring, so no dirt enters and the track does not scale or gall. Lubricate through oil holes under the needles.' },
    { title: 'Minimum load', text: 'Keep C0rw / Fr below 60 so the roller does not slip on the mating surface.' },
    { title: 'Operating temperature', text: '-30 °C to +140 °C. 2RSR sealed: -30 °C to +120 °C. NATR-EE / NATV-EE: -30 °C to +100 °C. High temperature grease on request.' },
    { title: 'Caged or full complement', text: 'Full complement types carry more load; caged types are better for higher speed.' },
  ],

  suffixGroups: [
    { name: 'Seals', items: [['EE', 'plastic seals both sides'], ['2RSR', 'seals both sides']] },
    { name: 'Protection', items: [['A', 'anti-corrosion coating']] },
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

export default camFollowerYoke;
