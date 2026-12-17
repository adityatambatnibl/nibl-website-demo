// Series and variants are transcribed from the NIBL dimensional catalogue.
// Bore/OD values are family envelopes, not every available size combination.
// To add a product: copy one object, give it a unique slug, add an image at
// /public/images/products/<slug>.jpg (or set image: null).

export const categories = ['Ball', 'Roller', 'Needle', 'Thrust', 'Textile & Track'];

export const products = [
  {
    slug: 'deep-groove-ball',
    category: 'Ball',
    name: 'Deep Groove Ball Bearings',
    series: '6000–6021, 6200–6222, 6300–6322; 64 series',
    catalogueRanges: [
      { label: 'Catalogue model ranges', values: ['60 series: 6000–6021', '62 series: 6200–6222', '63 series: 6300–6322', '64 series: listed'] },
      { label: 'Configurations', values: ['Open', 'Z / ZZ shields', 'RS / 2RS seals', 'C2, CN, C3, C4, C5 clearance', 'N / NR snap-ring groove'] },
    ],
    bore: [10, 110], od: [26, 240], // from catalogue tables
    cage: 'Pressed steel (riveted)',
    variants: 'Open · shields Z / ZZ · seals RS / 2RS',
    description: 'Single row deep groove ball bearings — open, with metal shields (Z / ZZ) or with synthetic rubber seals (RS / 2RS).',
    featured: true,
  },
  {
    slug: 'angular-contact-ball',
    category: 'Ball',
    name: 'Angular Contact Ball Bearings',
    series: '72..B and 73..B series',
    catalogueRanges: [
      { label: 'Series', values: ['72..B: 7200–7224', '73..B: 7304–7330'] },
    ],
    bore: [10, 150], od: [30, 320], // from catalogue tables
    cage: 'Glass-fibre reinforced polyamide (TN) or solid brass (EM)',
    variants: 'Open · sealed 2RS · 40° contact angle · universal design CL / CM / CH',
    description: 'Single row angular contact ball bearings with a 40° contact angle, carrying radial load together with significant axial load in one direction.',
  },
  {
    slug: 'self-aligning-ball',
    category: 'Ball',
    image: '/images/details/self-aligning-ball/photo.jpg',
    name: 'Self-Aligning Ball Bearings',
    series: '12, 13, 22 and 23 series; tapered bore K; sealed 2RS',
    catalogueRanges: [
      { label: 'Series', values: ['12', '13', '22', '23'] },
    ],
    bore: [10, 110], od: [30, 215], // from catalogue tables
    cage: 'Steel, polyamide (TN) or brass (KM)',
    variants: 'Open · tapered bore K (1:12) · sealed 2RS',
    description: 'Double row self-aligning ball bearings with cylindrical or tapered bore, open or sealed. They carry radial load and axial load in both directions and compensate for misalignment.',
  },
  {
    slug: 'housed-units',
    short: 'Inserts G, GRA, GY · Units RAS, YAS, RCJ, YCJ, YTU',
    category: 'Ball',
    name: 'Wide Inner Ring Ball Bearings & Housed Units',
    series: 'Inserts: G-KRRB, GRA-RRB, RAE, GY-KRRB, NTL, RYE, YY2, KY, GKE, GYE-M, GYNE-KRRB, BIN. Units: YT, RAS, YAS, RCJ, YCJ, RCJT, YCJT, CYCR, YTU, NTLA.',
    catalogueRanges: [
      { label: 'Wide inner ring inserts', values: ['G-KRRB', 'GRA-RRB', 'RAE', 'GY-KRRB', 'NTL', 'RYE', 'YY2', 'KY', 'GKE', 'GYE-M', 'GYNE-KRRB', 'BIN'] },
      { label: 'Housed unit series', values: ['YT', 'RAS', 'YAS', 'RCJ', 'YCJ', 'RCJT', 'YCJT', 'CYCR', 'YTU', 'NTLA'] },
      { label: 'Fitting to the shaft', values: ['Set screws', 'Tapered bore + adapter', 'Eccentric locking collar'] },
    ],
    bore: [12.7, 61.91], od: [38, 110], // from catalogue tables (inserts)
    description: 'Self-aligning bearing units: radial ball bearing, seal and cast iron housing. Wide inner ring inserts fit to the shaft by set screws, adapter or eccentric collar.',
    featured: true,
  },
  {
    slug: 'magneto',
    category: 'Ball',
    name: 'Magneto Bearings',
    short: 'E15 · L17',
    series: 'E15 (15 × 35 mm), L17 (17 × 40 mm)',
    bore: [15, 17], od: [35, 40], // from product brochure
    sizeCount: 2,
    cage: 'Brass',
    image: '/images/details/magneto/photo.jpg',
    notInCatalogue: true,
    catalogueRanges: [
      { label: 'Range', values: ['E15', 'L17'] },
      { label: 'Cage', values: ['Brass cage'] },
    ],
    description: 'Magneto bearings in two sizes, E15 and L17, with brass cage.',
  },
  {
    slug: 'cylindrical-roller',
    short: '10, 2, 22, 3, 23, 4 series',
    category: 'Roller',
    name: 'Cylindrical Roller Bearings',
    image: '/images/details/cylindrical-roller/photo.jpg',
    series: 'NU, N, NJ, NF, NUP, NH (NJ + HJ); full complement N..WOR and NC..VE; 10, 2, 22, 3, 23 and 4 series; inch CRL and special series',
    catalogueRanges: [
      { label: 'Bearing designs', values: ['NU / N: non-locating', 'NJ / NF: semi-locating', 'NUP / NH: locating', 'N..WOR / NC..VE: full complement'] },
      { label: 'Series', values: ['10', '2', '22', '3', '23', '4', 'Inch (CRL)', 'Special'] },
      { label: 'Suffixes', values: ['E', 'EG15', 'EP', 'EM', 'C3', 'VE'] },
    ],
    bore: [7.8, 260], od: [18, 480], // from catalogue tables
    description: 'Very rigid, separable bearings for high radial loads, and faster than full complement designs. Non-locating, semi-locating and locating types.',
    featured: true,
  },
  {
    slug: 'spherical-roller',
    short: '222, 223, 213, 230, 231, 232, 240 series',
    category: 'Roller',
    name: 'Spherical Roller Bearings',
    image: '/images/details/spherical-roller/photo.jpg',
    series: '213, 222, 223, 230, 231, 232, 239, 240 and 241 series',
    catalogueRanges: [
      { label: 'Series', values: ['213', '222', '223', '230', '231', '232', '239', '240', '241'] },
      { label: 'Designs', values: ['EAB33 steel cage', 'EM brass cage', 'K tapered bore', 'LL series'] },
      { label: 'Clearance', values: ['C2', 'C0', 'C3', 'C4', 'C5'] },
    ],
    bore: [25, 300], od: [52, 540], // from catalogue tables
    description: 'Self-aligning double row bearings for very high radial loads and axial loads in both directions, even with shaft or housing misalignment.',
    featured: true,
  },
  {
    slug: 'taper-roller',
    short: '30306, 32206 – 32307',
    category: 'Roller',
    name: 'Taper Roller Bearings',
    series: '30306, 32206 – 32307', // from NIBL product brochure (not in the dimensional catalogue)
    bore: [30, 75], od: [62, 130], // from product brochure
    cage: 'Steel',
    notInCatalogue: true,
    catalogueRanges: [
      { label: 'Range', values: ['30306', '32206 – 32307'] },
      { label: 'Cage', values: ['Steel cage'] },
    ],
    description: 'Taper roller bearings, range 30306 and 32206 – 32307, with steel cage.',
    featured: true,
  },
  {
    slug: 'needle-roller',
    short: 'NB, RNA 49, NBI, NA 49',
    category: 'Needle',
    name: 'Cage-Guided Needle Roller Bearings',
    image: '/images/details/needle-roller/photo.jpg',
    series: 'NB, RNA 49 (without inner ring); NBI, NA 49 (with inner ring); inner rings IM',
    catalogueRanges: [
      { label: 'Without inner ring', values: ['NB', 'RNA 49'] },
      { label: 'With inner ring', values: ['NBI', 'NA 49'] },
      { label: 'Inner rings', values: ['IM'] },
    ],
    bore: [6, 100], od: [16, 130], // from catalogue tables
    description: 'Through-hardened outer ring with cage guided needles, with or without inner ring. High radial load in a small cross section.',
    featured: true,
  },
  {
    slug: 'full-complement-needle',
    short: 'NA, RNA 1000, 2000, 22000, 3000',
    category: 'Needle',
    name: 'Full Complement Needle Roller Bearings',
    image: '/images/details/full-complement-needle/photo.jpg',
    series: 'NA and RNA series: 1000, 2000, 22000 and 3000',
    catalogueRanges: [
      { label: 'With inner ring', values: ['NA 1000', 'NA 2000', 'NA 22000', 'NA 3000'] },
      { label: 'Without inner ring', values: ['RNA 1000', 'RNA 2000', 'RNA 22000', 'RNA 3000'] },
    ],
    bore: [7.3, 335], od: [16, 375], // from catalogue tables
    cage: 'Cageless (full complement)',
    description: 'Through-hardened outer ring with a full complement of needles: high load capacity, withstands overload, shock and vibration. Suited to oscillating motion.',

  },
  {
    slug: 'needle-bushes',
    short: 'DL, DLF, JL, SL, CN, DB, DBF',
    category: 'Needle',
    name: 'Needle Bushes (Drawn Cup)',
    image: '/images/details/needle-bushes/photo.jpg',
    series: 'DL, DLF, JL, JLF, SL, CN, CNS, DB, DBF, DB…E; inner rings IM',
    catalogueRanges: [
      { label: 'Full complement', values: ['DL', 'DLF', 'JL', 'JLF', 'SL', 'CN', 'CNS'] },
      { label: 'Caged', values: ['DB', 'DBF', 'DB…E'] },
      { label: 'Inner rings', values: ['IM', 'IM…P', 'IM…R6'] },
    ],
    bore: [6, 55], od: [11, 63], // from catalogue tables
    description: 'Light shell type needle roller bearings with large load ratings, pressed straight into the housing. Caged and full complement types.',

  },
  {
    slug: 'needle-roller-thrust',
    short: 'AX, AR, AXZ, ARZ',
    category: 'Thrust',
    name: 'Needle & Roller Thrust Bearings',
    image: '/images/details/thrust/photo.jpg',
    series: 'Needle: AX thin, AX thick, AXZ. Roller: AR light, AR heavy, ARZ light, ARZ heavy.',
    catalogueRanges: [
      { label: 'Needle thrust bearings', values: ['AX thin', 'AX thick', 'AXZ'] },
      { label: 'Roller thrust bearings', values: ['AR light', 'AR heavy', 'ARZ light', 'ARZ heavy'] },
      { label: 'Thrust plates', values: ['CP thin', 'CP thick', 'CPR heavy'] },
    ],
    bore: [5, 120], od: [13, 155], // from catalogue tables
    cage: 'Pressed steel',
    description: 'Rolling elements in a one-piece steel cage, retained to the plate: high axial load capacity in minimal space, with very low friction.',

  },
  {
    slug: 'thrust-plates',
    short: 'CP thin, CP thick, CPR',
    category: 'Thrust',
    name: 'Thrust Plates & Washers',
    series: 'CP thin, CP thick and CPR heavy series',
    catalogueRanges: [
      { label: 'Plate series', values: ['CP thin', 'CP thick', 'CPR heavy'] },
      { label: 'Used with', values: ['AX needle thrust bearings', 'AR roller thrust bearings'] },
    ],
    image: '/images/products/thrust-washers.jpg',
    bore: [5, 120], od: [12.4, 153.8], // from catalogue tables
    description: 'Hardened bearing steel plates that form the opposing raceway for needle and roller thrust bearings.',

  },
  {
    slug: 'combined',
    category: 'Needle',
    name: 'Combined Bearings',
    short: 'RAX 400, RAXPZ 500',
    series: 'RAX 400, RAXPZ 500', // from NIBL product brochure (not in the dimensional catalogue)
    bore: [20, 50], od: [30, 65], // from product brochure
    cage: 'Welded or machined steel',
    notInCatalogue: true,
    catalogueRanges: [
      { label: 'Series', values: ['RAX 400', 'RAXPZ 500'] },
      { label: 'Cage', values: ['Welded steel cage', 'Machined steel cage'] },
    ],
    description: 'Combined bearings, series RAX 400 and RAXPZ 500, with welded or machined steel cage.',

  },
  {
    slug: 'needle-sets',
    category: 'Needle',
    name: 'Full Complement Set of Needles',
    series: 'On request',
    notInCatalogue: true,
    catalogueRanges: [
      { label: 'Listed as a variant of', values: ['Needle bushes', 'Needle roller bearings', 'Cam followers'] },
    ],
    image: null,
    description: 'Listed in the NIBL product brochure as a full complement option. No standard sizes are published — sizes on enquiry.',

  },
  {
    slug: 'bottom-roller',
    short: 'UN28.., UN30.., UN32..',
    category: 'Textile & Track',
    name: 'Bottom Roller Bearings',
    image: '/images/details/bottom-roller/photo.jpg',
    series: 'UN series: UN2803 – UN3233, 24 catalogue sizes',
    catalogueRanges: [
      { label: 'UN series', values: ['UN28..', 'UN30..', 'UN32..'] },
      { label: 'Holder', values: ['SL side location', 'CL central location', 'Pin', 'Special'] },
    ],
    bore: [14.2, 24], od: [28, 32], // from catalogue tables
    cage: 'Split steel or plastic',
    description: 'UN series needle roller bearings for the bottom rollers of ring spinning frames and speed frames. Crowned outer ring, knurled inner ring against fibres.',

  },
  {
    slug: 'cam-follower-stud',
    short: 'KR, KR-EE, KRV-EE',
    category: 'Textile & Track',
    name: 'Cam Followers: Stud Type',
    image: '/images/details/cam-followers/photo.jpg',
    series: 'KR, KR-EE, KRV, KRV-EE, KRE, KRV E, KRV-E-EE and KR-EE-A',
    catalogueRanges: [
      { label: 'In size tables', values: ['KR', 'KR-EE', 'KRV-EE'] },
      { label: 'Also listed', values: ['KRV', 'KRE', 'KRV E', 'KRV-E-EE', 'KR-EE-A'] },
    ],
    od: [16, 90], // from catalogue tables
    description: 'Track rollers with a solid high tensile stud, for running directly on cams, ramps and slide ways. Caged or full complement needles.',
    featured: true,
  },
  {
    slug: 'cam-follower-yoke',
    short: 'NATR, NATV',
    category: 'Textile & Track',
    name: 'Cam Followers: Yoke Type',
    series: 'RSTO, STO, RNA 22-2RSR, NA 22-2RSR, NATR, NATR-EE, NATV, NATV-EE, NATV-EE-A, NUTR',
    catalogueRanges: [
      { label: 'In size tables', values: ['NATR', 'NATR-EE', 'NATV', 'NATV-EE'] },
      { label: 'Also listed', values: ['RSTO', 'STO', 'RNA 22-2RSR', 'NA 22-2RSR', 'NATV-EE-A', 'NUTR'] },
    ],
    bore: [5, 50], od: [16, 90], // from catalogue tables
    description: 'Thick walled track rollers mounted on a pin, for heavy radial loads with repeated shocks on cams, ramps and slide ways.',

  },
];

export const productImage = (p) =>
  p.image === null ? null : p.image || `/images/products/${p.slug}.jpg`;

export const catalogueRangeText = (p) =>
  p.catalogueRanges?.flatMap((group) => group.values).join(' · ') || p.series;

// Short series line for cards and headers: first few series only, e.g. "6000–6021 · 6200–6222 · +2 more"
export const shortSeries = (p, max = 3) => {
  if (p.short) return p.short;
  const head = String(p.series || '').split(';')[0].replace(/^(units|inserts):\s*/i, '').trim();
  if (head && head.length <= 48) return head;
  const first = p.catalogueRanges?.[0]?.values?.filter((v) => v.length <= 40 && !/catalog|enquiry|confirm/i.test(v)) || [];
  const parts = first.length ? first : head.split(/[,·]/).map((s) => s.trim()).filter(Boolean);
  if (parts.length <= max) return parts.join(' · ');
  return `${parts.slice(0, max).join(' · ')} · +${parts.length - max} more`;
};

export const sizeText = (p) =>
  [p.bore && `Bore ${p.bore[0]}–${p.bore[1]} mm`, p.od && `OD ${p.od[0]}–${p.od[1]} mm`]
    .filter(Boolean)
    .join(' · ') || 'Sizes on request';

export const fits = (p, bore, od) =>
  (!bore || (p.bore && bore >= p.bore[0] && bore <= p.bore[1])) &&
  (!od || (p.od && od >= p.od[0] && od <= p.od[1]));
