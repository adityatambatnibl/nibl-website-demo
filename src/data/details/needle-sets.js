// Full complement set of needles. The NIBL product brochure lists it as a variant of needle bushes,
// needle roller bearings and cam followers; it has no size table. End forms and symbols are those of
// ISO 3096 (needle rollers).

const needleSets = {
  designsLead:
    'A full complement set is a ring of loose needle rollers that fills the whole circle, with no cage: the most rolling elements in the space, so the highest load capacity at low speed. NIBL supplies it as a variant of its needle bushes, needle roller bearings and cam followers.',
  designsImage: '/images/drawings/nset-designs.svg',
  designsCols: 3,
  designs: [
    { name: 'Full complement set', short: 'Set', type3d: 'SET', code: 'No cage', text: 'Needles fill the circle between shaft and housing or outer ring.' },
    { name: 'Flat end needle roller', short: 'Flat end', type3d: 'FLAT', code: 'ISO 3096', text: 'Flat ends with a small chamfer rs. Size given as diameter Dw × length Lw.' },
    { name: 'Rounded end needle roller', short: 'Rounded end', type3d: 'ROUND', code: 'ISO 3096', text: 'Rounded ends (profile R). Size given as diameter Dw × length Lw.' },
  ],
  comparison: {
    title: 'Needle roller grade G2 (ISO 3096 / DIN 5402-3)',
    lead: 'Item',
    columns: ['Standard value'],
    rows: [
      ['Needle roller', 'Diameter Dw ≤ 6 mm, length Lw at least 3 × Dw'],
      ['Size', 'Dw × Lw, e.g. 3 × 15.8'],
      ['End form', 'Flat end (chamfer rs) or rounded end (profile R)'],
      ['Diameter sorts', '0/−2, −1/−3, −2/−4, −3/−5, −4/−6 … µm (each sort 2 µm wide)'],
      ['In one set', 'Needles of one sort only'],
    ],
    note: 'Standard values from ISO 3096 and DIN 5402-3, as used by bearing makers such as Schaeffler. Confirm the grade and sort NIBL supplies when you enquire.',
  },

  features: [
    { title: 'Where NIBL uses it', text: 'Needle bushes (DL, DLF, JL, SL, CN), full complement needle bearings (NA, RNA) and cam followers with a full complement of needles.' },
    { title: 'Sizes', text: 'NIBL does not publish a size list for needle sets. Give the diameter Dw, length Lw, end form, grade / sort and quantity in your enquiry.' },
  ],
};

export default needleSets;
