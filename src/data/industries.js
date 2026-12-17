// "typical" lists are starting suggestions — have the application engineering team confirm them.
export const industries = [
  { slug: 'cranes-conveyors', name: 'Cranes & Conveyors', typical: ['spherical-roller', 'cylindrical-roller', 'housed-units'] },
  { slug: 'gearbox', name: 'Industrial Gearbox', typical: ['cylindrical-roller', 'spherical-roller', 'taper-roller', 'needle-roller'] },
  { slug: 'textile', name: 'Textile', typical: ['bottom-roller', 'needle-roller', 'deep-groove-ball'] },
  { slug: 'machine-tool', name: 'Machine Tool', typical: ['angular-contact-ball', 'cylindrical-roller', 'cam-follower-stud'] },
  { slug: 'cement-mining', name: 'Cement, Mining & Minerals', typical: ['spherical-roller', 'cylindrical-roller'] },
  { slug: 'fluid-machinery', name: 'Fluid Machinery: Pumps, Fans & Valves', typical: ['deep-groove-ball', 'angular-contact-ball', 'cylindrical-roller'] },
  { slug: 'harvester', name: 'Harvester & Agriculture', typical: ['taper-roller', 'self-aligning-ball', 'housed-units'] },
  { slug: 'metals', name: 'Metals', typical: ['spherical-roller', 'cylindrical-roller', 'full-complement-needle'] },
  { slug: 'process', name: 'Process: Fertiliser, Sugar, Paper & Pulp', typical: ['spherical-roller', 'cylindrical-roller', 'housed-units'] },
  { slug: 'packaging', name: 'Bottling, Canning & Packaging', typical: ['cam-follower-stud', 'housed-units', 'needle-roller'] },
  { slug: 'medical', name: 'Medical: X-Ray & Imaging', typical: ['deep-groove-ball', 'needle-roller'] },
  { slug: 'electrical', name: 'Industrial Electricals: Motors & Breakers', image: null, typical: ['deep-groove-ball', 'cylindrical-roller'] },
  { slug: 'automation', name: 'Industrial Automation', typical: ['cam-follower-yoke', 'needle-roller', 'combined'] },
  { slug: 'power', name: 'Power Generation', typical: ['cylindrical-roller', 'spherical-roller', 'angular-contact-ball'] },
];

export const industryImage = (i) => (i.image === null ? null : `/images/industries/${i.slug}.jpg`);
