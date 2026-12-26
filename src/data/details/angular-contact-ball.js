// Angular Contact Ball Bearings — all content below is taken from the NIBL Rolling Bearings
// dimensional catalogue (Angular Contact Ball Bearing section). Nothing is added from other sources.

const IMG = '/images/details/angular-contact-ball/';

const angularContactBall = {
  designs: [
    { name: '72..BE / 73..B', code: 'Window cage', type3d: 'BE', short: 'BE', text: 'Single row angular contact ball bearing, 40° contact angle.' },
    { name: '72..BETN', code: 'Polyamide cage (TN)', type3d: 'TN', short: 'BETN', text: 'Single row angular contact ball bearing, 40° contact angle, glass-fibre reinforced polyamide cage.' },
    { name: '72..BETN-2RS', code: 'With seals', type3d: 'TNRS', short: 'BETN-2RS', text: 'Contact lip seals on both sides, greased for life.' },
  ],
  designsCols: 3,
  designsImage: '/images/drawings/acbb-designs.svg',

  features: [
    {
      title: 'Design',
      text: 'Self-retaining units with solid inner and outer rings, balls and cage. The contact angle lets them carry significant axial load in one direction together with radial load. A radial load also produces an axial force, so two opposed bearings (or more) are used. Suffix E bearings have higher load ratings.',
    },
    {
      title: 'Axial load capacity',
      text: 'Axial capacity rises with the contact angle. The 40° contact angle lets the bearing carry high axial load.',
    },
    {
      title: 'Universal design',
      text: 'Universal bearings (suffix CL, CM or CH) can be paired back to back, face to face or in tandem, in any arrangement required.',
    },
    {
      title: 'Sealing & lubrication',
      text: 'RS / 2RS bearings have contact lip seals on one / both sides. Bearings sealed on both sides are filled with grease for life; open and one-side-sealed bearings are supplied without lubricant.',
    },
    {
      title: 'Preloading',
      text: 'Rigidity increases with preload, so these bearings suit machine tool spindles and other applications needing high running accuracy.',
    },
  ],

  cages: [
    { name: 'Glass-fibre reinforced polyamide', code: 'TN', image: IMG + 'cage-polyamide.jpg', series: '70..B · 72..B · 73..B' },
    { name: 'Solid brass', code: 'EM', image: IMG + 'cage-brass.jpg', series: '70..B · 72..B · 73..B' },
  ],

  arrangements: [
    {
      code: 'DB', name: 'Back to back', image: IMG + 'arrangement-db.png',
      text: 'Contact angle lines diverge ("O" arrangement). Carries radial load and axial load in both directions; suitable when moments are applied.',
    },
    {
      code: 'DF', name: 'Face to face', image: IMG + 'arrangement-df.png',
      text: 'Contact angle lines converge ("X" arrangement). Carries radial load and axial load in both directions; lower moment capacity than DB.',
    },
    {
      code: 'DT', name: 'Tandem', image: IMG + 'arrangement-dt.png',
      text: 'Contact angle lines are parallel. Carries radial load and axial load in one direction; used when the axial load in one direction is heavy. Axial stiffness is twice that of DB/DF with the same preload.',
    },
  ],

  pairNote: 'Two identical bearings mounted side by side (O or X arrangement): Cr pair = 1.625 × Cr single bearing; C0r pair = 2 × C0r single bearing.',

  suffixGroups: [
    { name: 'Design & cage', items: [['BE', '40° contact angle'], ['TN', 'polyamide cage'], ['EM', 'brass cage'], ['2RS', 'contact seal both sides']] },
    { name: 'Arrangement', items: [['DB', 'back to back'], ['DF', 'face to face'], ['DT', 'tandem']] },
    { name: 'Axial clearance', items: [['CL', 'light'], ['CM', 'medium'], ['CH', 'high']] },
    { name: 'Preload', items: [['GL', 'slight'], ['GM', 'medium'], ['GH', 'high']] },
  ],

  tables: [
    {
      title: 'Axial clearance (universal design)',
      lead: 'Bore d (mm)',
      leadCols: ['over', 'incl.'],
      groups: [{ name: 'CL', sub: ['min', 'max'] }, { name: 'CM', sub: ['min', 'max'] }, { name: 'CH', sub: ['min', 'max'] }],
      unit: 'Values in µm.',
      rows: [
        ['–', 10, 4, 12, 14, 22, 22, 30],
        [10, 18, 5, 13, 15, 23, 24, 32],
        [30, 50, 9, 17, 22, 30, 40, 48],
        [50, 80, 11, 23, 26, 38, 48, 60],
        [80, 120, 14, 226, 32, 44, 55, 67],
        [120, 180, 17, 29, 35, 47, 62, 74],
        [180, 250, 21, 37, 45, 61, 74, 90],
        [250, 315, 26, 42, 52, 68, 90, 106],
      ],
    },
    {
      title: 'Preload classes (universal design)',
      lead: 'Bore d (mm)',
      leadCols: ['over', 'incl.'],
      groups: [
        { name: 'GL', sub: ['µm min', 'µm max', 'N min', 'N max'] },
        { name: 'GM', sub: ['µm min', 'µm max', 'N min', 'N max'] },
        { name: 'GH', sub: ['µm min', 'µm max', 'N min', 'N max'] },
      ],
      unit: 'Preload as clearance (µm) and force (N).',
      rows: [
        [10, 18, '+4', -4, 0, 80, -2, -10, 30, 330, -8, -16, 230, 660],
        [18, 30, '+4', -4, 0, 120, -2, -10, 30, 330, -8, -16, 340, 970],
        [30, 50, '+4', -4, 0, 160, -2, -10, 60, 630, -8, -16, 450, 1280],
        [50, 80, '+6', -6, 0, 380, -3, -15, 140, 1500, -12, -24, 1080, 3050],
        [80, 120, '+6', -6, 0, 410, -3, -15, 150, 1600, -12, -24, 1150, 3250],
        [120, 180, '+6', -6, 0, 540, -3, -15, 200, 2150, -12, -24, 1500, 4300],
        [180, 250, '+8', -8, 0, 940, -4, -20, 330, 3700, -16, -32, 2650, 7500],
        [250, 315, '+8', -8, 0, 1080, -4, -20, 380, 4250, -16, -32, 3000, 8600],
      ],
    },
  ],
};

export default angularContactBall;
