// Bottom Roller Bearings — all content below is taken from the NIBL Rolling Bearings dimensional
// catalogue (UN Bearing section). Nothing is added from other sources.

const IMG = '/images/details/bottom-roller/';

const bottomRoller = {
  designsLead:
    'UN series: specially constructed needle roller bearings for the bottom rollers of ring spinning frames and speed frames, to international standards. Holders suit various roller stand sizes; special sizes are made to customer requirements.',
  designsImage: '/images/drawings/br-designs.svg',
  designsCols: 4,
  designs: [
    { name: 'Side location', short: 'SL', type3d: 'SL', code: 'Holder SL', text: 'Holder located on the roller stand by side lugs (width B2).' },
    { name: 'Central location', short: 'CL', type3d: 'CL', code: 'Holder CL', text: 'Holder located by a central lug in a matching recess of the roller stand.' },
    { name: 'Pin type', short: 'PIN', type3d: 'PIN', code: 'Holder pin', text: 'Holder located by a pin.' },
    { name: 'Special', short: 'Special', type3d: 'SPECIAL', code: 'To customer design', text: 'Special holders and sizes made to customer requirements.' },
  ],

  features: [
    { title: 'Crowned outer ring', text: 'Accommodates some misalignment in the roller stands and spreads the load uniformly, preventing early failure.' },
    { title: 'Knurled inner ring', text: 'Knurling on the inner ring flanges seals against fibres entering the bearing.' },
    { title: 'Cage', text: 'Steel cage split in two halves, or plastic cage. The pockets keep the needles from falling and guide them accurately.' },
    { title: 'Holder', text: 'Secured on the roller stand by a holder (locating cap) — side location SL or central location CL; other designs on request.' },
    { title: 'Lubrication', text: 'Supplied with rust preventive oil, not greased — grease before use with lithium base NLGI 2. Relubricate every 1500–3000 operating hours, with the same grease, while the rollers turn.' },
  ],

  info: [
    {
      title: 'Mounting',
      image: IMG + 'mounting.jpg',
      text: [
        'Apply light mineral oil on the journal seating; faces and journals must be clean and undamaged.',
        'Press fit the inner ring with a tubular dummy against the ring face and uniform force (a pneumatic cylinder is advisable) until it abuts the roller face. Never use a sharp tool on the ring face.',
        'After placing the rollers in the stands, check longitudinal alignment for true running.',
      ],
    },
  ],
};

export default bottomRoller;
