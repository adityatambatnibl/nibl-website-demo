import angularContactBall from './angular-contact-ball.json';
import bottomRoller from './bottom-roller.json';
import camFollowerStud from './cam-follower-stud.json';
import camFollowerYoke from './cam-follower-yoke.json';
import cylindricalRoller from './cylindrical-roller.json';
import deepGrooveBall from './deep-groove-ball.json';
import fullComplementNeedle from './full-complement-needle.json';
import housedUnits from './housed-units.json';
import magneto from './magneto.json';
import needleBushes from './needle-bushes.json';
import needleRollerThrust from './needle-roller-thrust.json';
import needleRoller from './needle-roller.json';
import selfAligningBall from './self-aligning-ball.json';
import sphericalRoller from './spherical-roller.json';
import thrustPlates from './thrust-plates.json';
import taperRoller from './taper-roller.json';

export const cataloguesBySlug = {
  'deep-groove-ball': deepGrooveBall,
  'angular-contact-ball': angularContactBall,
  'self-aligning-ball': selfAligningBall,
  'housed-units': housedUnits,
  magneto,
  'cylindrical-roller': cylindricalRoller,
  'spherical-roller': sphericalRoller,
  'taper-roller': taperRoller,
  'needle-roller': needleRoller,
  'full-complement-needle': fullComplementNeedle,
  'needle-bushes': needleBushes,
  'needle-roller-thrust': needleRollerThrust,
  'thrust-plates': thrustPlates,
  'bottom-roller': bottomRoller,
  'cam-follower-stud': camFollowerStud,
  'cam-follower-yoke': camFollowerYoke,
};

export function getCatalogueBySlug(slug) {
  return cataloguesBySlug[slug] || null;
}

export const catalogueSummaryBySlug = Object.fromEntries(
  Object.entries(cataloguesBySlug).map(([slug, cat]) => {
    const primary = cat.groups[0];
    return [
      slug,
      {
        title: cat.title,
        cataloguePages: cat.cataloguePages,
        groupCount: cat.groups.length,
        // every size counted once across all tabs (some tabs repeat others)
        totalRows: new Set(cat.groups.filter((g) => !/rings|^im$/.test(g.id)).flatMap((g) => g.rows.map((r) => JSON.stringify(r)))).size,
        rangeSummary: primary ? primary.rangeSummary : '',
      },
    ];
  })
);
