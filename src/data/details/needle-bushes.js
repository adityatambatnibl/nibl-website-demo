// Needle Bushes — all content below is taken from the NIBL Rolling Bearings dimensional
// catalogue (Needle Bushes section). Nothing is added from other sources.

const IMG = '/images/details/needle-bushes/';

const needleBushes = {
  designsLead:
    'Shell type needle roller bearings: light, with large load ratings. The outer ring is drawn accurately from special steel strip and heat treated. Caged bushes suit high speed; full complement bushes suit heavy load at low speed.',
  designsCols: 4,
  designs: [
    { name: 'DL', code: 'Full complement · retained', image: IMG + 'type-dl.jpg', text: 'Open. Also DL…P.' },
    { name: 'DLF', code: 'Full complement · retained', image: IMG + 'type-dlf.jpg', text: 'Closed end. Also DLF…P.' },
    { name: 'SL', code: 'Full complement · grease retained', image: IMG + 'type-sl.jpg', text: 'Open. Also SL…P.' },
    { name: 'CN, CNS', code: 'Full complement · grease retained', image: IMG + 'type-cn.jpg', text: 'Closed end.' },
    { name: 'DB', code: 'Caged', image: IMG + 'type-db.jpg', text: 'Open. Also DB…P.' },
    { name: 'DBF', code: 'Caged', image: IMG + 'type-dbf.jpg', text: 'Closed end. Also DBF…P.' },
    { name: 'DB…E', code: 'Caged', image: IMG + 'type-dbe.jpg', text: 'Open with seal. Also DB…PE.' },
  ],

  features: [
    { title: 'Press fitted', text: 'Pressed into the housing, so no axial location is needed. Ideal for mass-produced, economical designs.' },
    { title: 'Full complement', text: 'Retained needles: low price, high load capacity, easy handling. Grease retained (flat ended) needles: longer effective length, very low cost.' },
    { title: 'Caged', text: 'For vertical shafts and light or medium load. The large grease volume reduces relubrication, sometimes lubrication for life.' },
    { title: 'Sealed DB…E', text: 'Built-in seal with light, constant lip contact — keeps grease in and dirt out with low friction.' },
    { title: 'Closed end', text: 'Seals the shaft end without end caps and takes a small axial force. Large axial loads need a thrust bearing.' },
    { title: 'Shaft raceway', text: 'Without inner ring the shaft raceway needs 58–64 HRC and max 0.2 µm Ra (0.8 µm Ra for light duty). Static safety factor usually above 3.' },
  ],

  comparison: {
    title: 'Housing tolerances',
    lead: 'Type of bush',
    columns: ['Steel or cast iron', 'Non ferrous or thin steel'],
    rows: [
      ['JL, JLF', 'J6 (J7)', 'N6 (N7)'],
      ['DL, DLF, DB, DBF, DB…E', 'H6 (H7)', 'M6 (M7)'],
      ['DL…P, DLF…P, DB…P, DBF…P, DB…PE', 'N6 (N7)', 'R6 (R7)'],
    ],
    note: 'Shaft: rotating h5 (h6) without inner ring, k5 (k6) with inner ring; oscillating j5 (j6) / m5 (m6) — all types except CN and CNS.',
  },

  info: [
    {
      title: 'Inspection & mounting',
      image: IMG + 'mount-tool.jpg',
      text: [
        'Bushes are not truly cylindrical when free — inspect them only after fitting in a ring gauge. Ring gauge, GO and NO GO plug sizes are given for each bush (click a row).',
        'Suffix P: ISO 3245, ring gauge tolerance N6. Without P: ring gauge H6.',
        'Press in gently with a mounting tool, marked end up. Never strike the thin outer ring with a hammer.',
        'Inner rings IM (or IM…P) have a cylindrical track and no oil hole. IM…R6 has a slightly convex track for DL bushes — misalignment up to 1 in 1000.',
      ],
    },
  ],
};

export default needleBushes;
