// Needle & Roller Thrust Bearings — all content below is taken from the NIBL Rolling Bearings
// dimensional catalogue. Nothing is added from other sources.

const IMG = '/images/details/thrust/';

const needleRollerThrust = {
  designsLead:
    'The rolling elements are guided in radial pockets of a one-piece steel cage, retained to the plate by a steel ring. Easy to handle and install, with high axial load capacity in minimal space.',
  designsCols: 4,
  designs: [
    { name: 'AX', short: 'AX', type3d: 'AX', code: 'Needle thrust', image: IMG + 't-ax.jpg', text: 'With incorporated plate. Thin and thick series.' },
    { name: 'AXZ', short: 'AXZ', type3d: 'AXZ', code: 'Needle thrust + plate', image: IMG + 't-axz.jpg', text: 'Two thrust plates retained by a steel ring — keeps dirt out and lubricant in.' },
    { name: 'AR', short: 'AR', type3d: 'AR', code: 'Roller thrust', image: IMG + 't-ar.jpg', text: 'With incorporated plate. Light and heavy series.' },
    { name: 'ARZ', short: 'ARZ', type3d: 'ARZ', code: 'Roller thrust + plate', image: IMG + 't-arz.jpg', text: 'Light and heavy series, with thrust plate.' },
  ],
  designsImage: '/images/drawings/thrust-designs.svg',

  features: [
    { title: 'Low friction', text: 'The specially curved cage guides the rolling elements by their ends along their centre-lines. Friction 0.003–0.004 (needle) and 0.004–0.005 (roller) with correct installation and oil lubrication.' },
    { title: 'Self-centring', text: 'The rolling element ring centres itself on the shaft axis, so wide tolerances and no surface hardening are needed for centring. Centre on shaft h10 (Dc1), in housing H10 (D).' },
    { title: 'Supporting faces', text: 'Parallel within 1 min with a thrust plate, 1 min 30 sec without. Thin bearings and plates need flat, rigid, continuous support between Eb and Ea.' },
    { title: 'Second raceway', text: 'If no thrust plate is used, the raceway face must cover Eb to Ea, have ≤ 0.5 µm CLA finish and 58–64 HRC for full load capacity.' },
    { title: 'Minimum load', text: 'Fa min = C0 / 2200 (kN), to avoid slippage at high speed.' },
    { title: 'Lubrication', text: 'Oil preferred; ample oil flow at high speed. Grease: order pre-greased. Feed lubricant to the bore of the cage.' },
  ],
};

export default needleRollerThrust;
