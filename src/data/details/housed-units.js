// Wide Inner Ring Ball Bearings & Housed Units — all content is taken from the NIBL Rolling
// Bearings dimensional catalogue (Housed units section). Nothing is added from other sources.

const IMG = '/images/details/housed-units/';

const housedUnits = {
  designsTitle: 'Methods of fitting to the shaft',
  designsLead:
    'The NIBL bearing unit is a combination of a radial ball bearing, seal and a housing of high-grade cast iron or pressed steel. The outer surface of the bearing and the inside of the housing are spherical, so the unit is self-aligning. Balls and retainers are the same type as in NIBL deep groove series 62 and 63.',
  designsImage: IMG + 'unit-construction.png',
  designs: [
    { name: 'Set screws', code: 'GY-KRRB · GYE-KRRB', image: IMG + 'insert-gy-krrb.jpg', text: 'The inner ring is fastened onto the shaft in two places by set screws.' },
    { name: 'Tapered bore + adapter', code: 'GKE-RRB · BIN', image: IMG + 'dwg-gke.png', text: 'The inner ring has a tapered bore and is fitted to the shaft by means of an adapter.' },
    { name: 'Eccentric locking collar', code: 'G-KRRB · GRA-RRB · RAE', image: IMG + 'insert-g-krrb.jpg', text: 'The inner ring is fastened by eccentric grooves on the side of the inner ring and on the collar.' },
  ],

  features: [
    { title: 'Maintenance free type', text: 'Good quality grease is sealed in at manufacture — no replenishment, no regreasing piping, no grease leakage.' },
    { title: 'Relubricatable type', text: 'Can be regreased even with misalignment of 2° to the right or left.' },
    { title: 'Secure fitting', text: 'Ball-end set screw on the inner ring prevents loosening, even under intense vibration and shock.' },
    { title: 'Self-aligning', text: 'Spherical bearing O.D. and housing bore correct misalignment from shaft workmanship or fitting errors.' },
    { title: 'Higher rated load capacity', text: 'Same internal construction as series 62 and 63; carries radial, axial or combined load.' },
    { title: 'Bearing replaceability', text: 'If the bearing fails, a new bearing can be fitted to the existing housing.' },
  ],

  seriesTitle: 'Housed unit series',
  series: [
    { code: 'YT', name: 'Two-bolt flange', image: IMG + 'unit-yt.jpg', text: 'Setscrew locking (GY-KRRB).' },
    { code: 'RAS', name: 'Pillow block', image: IMG + 'unit-ras.jpg', text: 'Eccentric collar locking (G-KRRB).' },
    { code: 'YAS', name: 'Pillow block', image: IMG + 'unit-yas.jpg', text: 'Setscrew locking (GY-KRRB).' },
    { code: 'RCJ', name: 'Four-bolt flange', image: IMG + 'unit-rcj.jpg', text: 'Eccentric collar locking.' },
    { code: 'YCJ', name: 'Four-bolt flange', image: IMG + 'unit-ycj.jpg', text: 'Setscrew locking (GY-KRRB).' },
    { code: 'RCJT', name: 'Two-bolt flange', image: IMG + 'unit-rcjt.jpg', text: 'Eccentric collar locking.' },
    { code: 'YCJT', name: 'Two-bolt flange', image: IMG + 'unit-ycjt.jpg', text: 'Setscrew locking (GY-KRRB).' },
    { code: 'CYCR', name: 'Round flange, 3 / 4 bolt', image: IMG + 'unit-ycr.jpg', text: 'Eccentric collar locking (GRAE-RRB).' },
    { code: 'YTU', name: 'Take-up unit', image: IMG + 'unit-ytu.jpg', text: 'Setscrew locking (GY-KRRB), for belt tightening and conveyors.' },
    { code: 'NTLA', name: 'Bottom tapped pillow block', image: IMG + 'dwg-ntla.png', text: 'Setscrew locking.' },
  ],

  suffixGroups: [
    { name: 'Eccentric collar', items: [['G-KRRB', 'relubricatable'], ['GRA-RRB', 'one side extended'], ['RAE', 'prelubricated'], ['NTL', 'one side extended'], ['GE-M-KRRB', 'modified']] },
    { name: 'Setscrew', items: [['GY-KRRB', 'wide inner ring'], ['GYE-M-KRRB', 'modified'], ['RYE', 'one side extended, sealed both ends']] },
    { name: 'Taper bore / adapter', items: [['GKE-RRB', 'taper bore, both end seals'], ['GKE-M-RRB', 'modified'], ['BIN', 'adapter sleeve']] },
    { name: 'Both sides extended', items: [['YY2', 'sealed both ends'], ['KY', 'sealed one end'], ['GYNE-KRRB', 'sealed both ends']] },
  ],
  suffixTitle: 'Insert types',

  info: [
    {
      title: 'Modified sealing solution',
      image: IMG + 'sealing.png',
      text: [
        'A heat-resistant, oil-proof synthetic rubber seal combined with an M-cap of exclusive design.',
        'The steel-reinforced seal is fixed in the outer ring; its lip contacts the inner ring with minimum frictional torque.',
        'The M-cap is fixed to the inner ring and rotates with it, with a small clearance to the outer ring. Together they keep grease in and foreign matter out.',
      ],
    },
  ],
};

export default housedUnits;
