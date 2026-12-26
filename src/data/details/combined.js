// Not in the NIBL dimensional catalogue. Everything below is taken from the NIBL Product Brochure only.

const combinedBearings = {
  designsLead:
    'A radial needle bearing and a thrust bearing in one outer ring: carries radial and axial load at one bearing position. The shaft is the raceway of the radial needles.',
  designsImage: '/images/drawings/comb-designs.svg',
  designsCols: 2,
  designs: [
    { name: 'RAX 400', short: 'RAX 400', type3d: 'RAX', code: 'Needle + needle thrust', text: 'Radial needles with a needle thrust bearing; used with a separate thrust plate.' },
    { name: 'RAXPZ 500', short: 'RAXPZ 500', type3d: 'RAXPZ', code: 'Needle + roller thrust', text: 'Roller thrust bearing with the thrust plate incorporated and retained by a steel ring, for better protection against dust.' },
  ],
  comparison: {
    title: 'Range',
    lead: 'Item',
    columns: ['From product brochure'],
    rows: [['Series', 'RAX 400 · RAXPZ 500'], ['Bore (ID)', '20 – 50 mm'], ['Outside diameter (OD)', '30 – 65 mm'], ['Cage', 'Welded or machined steel']],
    note: 'NIBL publishes only this range. Sizes, load ratings and speeds: contact NIBL for the data sheet.',
  },
};

export default combinedBearings;
