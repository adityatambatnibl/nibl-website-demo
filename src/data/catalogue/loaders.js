// Load one family's dimensional table only when a visitor asks for it.
// Each JSON becomes its own small file, so the products page doesn't download every table up front.
export const catalogueLoaders = {
  'deep-groove-ball': () => import('./deep-groove-ball.json'),
  'angular-contact-ball': () => import('./angular-contact-ball.json'),
  'self-aligning-ball': () => import('./self-aligning-ball.json'),
  'housed-units': () => import('./housed-units.json'),
  magneto: () => import('./magneto.json'),
  'cylindrical-roller': () => import('./cylindrical-roller.json'),
  'spherical-roller': () => import('./spherical-roller.json'),
  'taper-roller': () => import('./taper-roller.json'),
  'needle-roller': () => import('./needle-roller.json'),
  'full-complement-needle': () => import('./full-complement-needle.json'),
  'needle-bushes': () => import('./needle-bushes.json'),
  'needle-roller-thrust': () => import('./needle-roller-thrust.json'),
  'thrust-plates': () => import('./thrust-plates.json'),
  'bottom-roller': () => import('./bottom-roller.json'),
  'cam-follower-stud': () => import('./cam-follower-stud.json'),
  'cam-follower-yoke': () => import('./cam-follower-yoke.json'),
};

export async function loadCatalogue(slug) {
  const load = catalogueLoaders[slug];
  if (!load) return null;
  const mod = await load();
  return mod.default || mod;
}
