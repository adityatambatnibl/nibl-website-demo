// Industrial Solutions: one entry per application on /industrial-solutions/.
// `products` = bearing families recommended for that application (slugs from products.js).
//
// HOW THESE WERE CHECKED (Nov 2026):
//   [CAT]  = stated in NIBL's own dimensional catalogue (Rolling-Bearing-NIBL-dimensional-catalogue.pdf)
//   [STD]  = standard industry practice for this application, not stated in the NIBL catalogue
// Every list should still be confirmed by NIBL application engineering before launch.
//
// Photos: /public/images/solutions/<slug>.jpg (1400×875). Replace any file with your own photo of the same name.
// Source: Pexels (free for commercial use, no attribution required — pexels.com/license). Photo IDs:
//   textile 8246482 · renewable 18312457 · paper-pulp 11515346 · oil-gas 4883682 · power-generation 12270481
//   mining 6890378 · material-handling 29224595 · metals 8803230 · medical 13176452 · industrial-transmission 7568428
//   machine-tool 8956445 · industrial-electrical 34194564 · food-beverage 18631424 · factory-automation 34207359
//   fluid-machinery 35645884

export const solutions = [
  {
    slug: 'textile',
    name: 'Textile',
    text: 'Ring spinning frames, speed frames, openers and looms run long hours at speed and need quiet, precise bearings.',
    products: ['bottom-roller', 'self-aligning-ball', 'needle-roller', 'needle-bushes', 'deep-groove-ball'],
    // bottom-roller [CAT p.173: ring spinning & speed frames]; self-aligning-ball [CAT 7.3: vertical openers,
    // spinning & weaving machines]; needle-roller, needle-bushes, deep-groove-ball [STD]
  },
  {
    slug: 'renewable',
    name: 'Renewable',
    text: 'Wind-turbine gearboxes and generators, and solar trackers, carry variable loads with long service intervals.',
    products: ['cylindrical-roller', 'spherical-roller', 'deep-groove-ball', 'housed-units'],
    // [STD] gearbox & generator bearings, housed units for solar trackers.
    // NOTE: main-shaft bearings of large wind turbines exceed NIBL's 460 mm max OD, so they are not claimed.
  },
  {
    slug: 'paper-pulp',
    name: 'Paper & Pulp',
    text: 'Dryer, press and calender rolls run hot and wet, so they need heavy-duty, misalignment-tolerant bearings.',
    products: ['spherical-roller', 'cylindrical-roller', 'housed-units'],
    // cylindrical-roller [CAT 7.1: calender rolls of paper-making machines]; [CAT fits table: paper dryers];
    // spherical-roller, housed-units [STD]
  },
  {
    slug: 'oil-gas',
    name: 'Oil & Gas',
    text: 'Pumps, compressors and drilling equipment demand reliability under high loads and harsh environments.',
    products: ['cylindrical-roller', 'spherical-roller', 'angular-contact-ball', 'deep-groove-ball'],
    // angular-contact-ball [CAT fits table: high-speed centrifugal compressors]; others [STD]
  },
  {
    slug: 'power-generation',
    name: 'Power Generation',
    text: 'Motors, fans, pumps and coal-handling equipment in power plants run continuously, where uptime is critical.',
    products: ['cylindrical-roller', 'spherical-roller', 'deep-groove-ball', 'angular-contact-ball'],
    // [CAT fits table: turbines, motors, pumps]; [STD]
  },
  {
    slug: 'mining',
    name: 'Mining & Mineral Processing',
    text: 'Crushers, vibrating screens and conveyors face shock loads, dust and misalignment.',
    products: ['spherical-roller', 'cylindrical-roller', 'housed-units'],
    // [CAT Table 1.1 & fits table: crushers, vibrating screens, conveyor rollers]
  },
  {
    slug: 'material-handling',
    name: 'Material Handling',
    text: 'Overhead cranes, conveyors, hoists and forklifts need rugged bearings and ready-to-mount units.',
    products: ['spherical-roller', 'cylindrical-roller', 'housed-units', 'deep-groove-ball', 'cam-follower-stud'],
    // spherical/cylindrical [CAT 7.2: wheels for overhead travelling cranes]; housed-units [CAT: YTU take-up units
    // for conveyors]; deep-groove-ball [CAT fits table: conveyor rollers]; cam-follower-stud [STD: forklift mast rollers]
  },
  {
    slug: 'metals',
    name: 'Metals',
    text: 'Roller tables, rolling mills and gearboxes in steel plants operate under very heavy loads and high temperatures.',
    products: ['spherical-roller', 'cylindrical-roller', 'deep-groove-ball'],
    // [CAT 7.1 & 7.2: table rollers for steel mills; Table 1.1: rolling mills]
  },
  {
    slug: 'medical',
    name: 'Medical',
    text: 'X-ray and imaging equipment needs smooth, quiet and precise rotation.',
    products: ['deep-groove-ball', 'needle-roller'],
    // [STD] — LOW CONFIDENCE: confirm with NIBL which products actually go into X-ray / imaging equipment.
  },
  {
    slug: 'industrial-transmission',
    name: 'Industrial Transmission',
    text: 'Gearboxes, speed reducers and worm-gear drives need high load capacity in compact spaces.',
    products: ['cylindrical-roller', 'spherical-roller', 'taper-roller', 'angular-contact-ball', 'needle-roller'],
    // [CAT 7.2/7.3: speed reducers, worm gear reducers, reduction gears]; needle-roller [STD]
  },
  {
    slug: 'machine-tool',
    name: 'Machine Tool',
    text: 'Spindles, tables and tool changers need rigidity, running accuracy and combined-load capacity.',
    products: ['angular-contact-ball', 'cylindrical-roller', 'combined', 'needle-roller-thrust', 'cam-follower-stud'],
    // angular-contact-ball [CAT: machine tool spindles]; cylindrical-roller [CAT fits table: machine tool main
    // spindle]; combined, needle-roller-thrust, cam-follower-stud [STD]
  },
  {
    slug: 'industrial-electrical',
    name: 'Industrial Electrical',
    text: 'Electric motors, traction motors and generators need low-noise, low-friction bearings.',
    products: ['deep-groove-ball', 'cylindrical-roller', 'angular-contact-ball', 'magneto'],
    // [CAT 7.1–7.3: electric motors, traction motors, vertical electric motors]; magneto [STD: small motors]
  },
  {
    slug: 'food-beverage',
    name: 'Food & Beverage',
    text: 'Bottling, canning and packaging lines run at high speed with frequent washdowns.',
    products: ['housed-units', 'deep-groove-ball', 'cam-follower-stud'],
    // [STD]
  },
  {
    slug: 'factory-automation',
    name: 'Factory Automation',
    text: 'Robots, linear guides and indexing tables rely on compact track rollers and needle bearings.',
    products: ['cam-follower-stud', 'cam-follower-yoke', 'needle-roller', 'combined', 'needle-bushes'],
    // [STD]
  },
  {
    slug: 'fluid-machinery',
    name: 'Fluid Machinery',
    text: 'Pumps, fans, blowers and compressors need bearings that handle radial and axial loads at speed.',
    products: ['deep-groove-ball', 'angular-contact-ball', 'cylindrical-roller', 'self-aligning-ball'],
    // [CAT 7.1–7.3: blowers, double-suction volute pumps, small pumps; fits table: compressors]; self-aligning [STD: fans]
  },
];

export const solutionImage = (s) => `/images/solutions/${s.slug}.jpg`;
