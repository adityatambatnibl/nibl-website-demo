'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import { HAS_3D } from './bearingModels3d';

const Bearing3DModel = dynamic(() => import('./Bearing3DModel'), { ssr: false });

const DGBB_VARIANTS = [
  { key: 'open', label: 'Open' },
  { key: 'zz', label: 'Shields ZZ' },
  { key: '2rs', label: 'Seals 2RS' },
];

const CRB_TYPES = ['NU', 'NJ', 'NUP', 'NH', 'N', 'NF', 'WOR', 'NCVE'];
const CRB_LABEL = { WOR: 'N..WOR', NCVE: 'NC..VE' };
const SRB_TYPES = [['EA', 'Steel cage'], ['EM', 'Brass cage'], ['EAK', 'Tapered bore']];
const HU_TYPES = [['pillow', 'Pillow block', 'collar'], ['flange4', 'Square flange', 'setscrew'], ['flange2', 'Two-bolt flange', 'setscrew'], ['round', 'Round flange', 'collar'], ['takeup', 'Take-up', 'setscrew'], ['tapped', 'Tapped base', 'setscrew'], ['insert', 'Insert only', 'collar']];
const NEEDLE_TYPES = {
  'needle-roller': [['NB', 'Without inner ring'], ['NBI', 'With inner ring'], ['IM', 'Inner ring (IM)']],
  'full-complement-needle': [['RNA', 'Without inner ring'], ['NA', 'With inner ring']],
  'needle-roller-thrust': [['AX', 'AX needle'], ['AXZ', 'AXZ needle + plate'], ['AR', 'AR roller'], ['ARZ', 'ARZ roller + plate']],
  combined: [['RAX', 'RAX 400'], ['RAXPZ', 'RAXPZ 500']],
  'cam-follower-stud': [['KR', 'KR · cage'], ['KREE', 'KR-EE · sealed'], ['KRV', 'KRV-EE · full complement']],
  'cam-follower-yoke': [['NATR', 'NATR'], ['NATREE', 'NATR-EE'], ['NATV', 'NATV'], ['NATVEE', 'NATV-EE']],
  'bottom-roller': [['SL', 'Side location SL'], ['CL', 'Central location CL'], ['PIN', 'Pin type']],
  'needle-sets': [['FLAT', 'Flat end needle'], ['ROUND', 'Rounded end needle']],
  'needle-bushes': [['FO', 'Open, full complement'], ['FC', 'Closed end, full'], ['CO', 'Open, caged'], ['CC', 'Closed end, caged'], ['IM', 'Inner ring']],
};
const ACBB_TYPES = [['BE', 'BE · window cage'], ['TN', 'BETN · polyamide'], ['TNRS', 'BETN-2RS · seals']];

// Product hero picture with an interactive steel 3D model.
export default function ProductMedia({ slug, img, alt }) {
  const has3D = HAS_3D.has(slug);
  const [view, setView] = useState(has3D ? '3d' : 'photo');
  const [variant, setVariant] = useState('open');
  const [huKind, setHuKind] = useState(null);
  const [crbType, setCrbType] = useState(null); // null = overview (inner ring pulled out)

  return (
    <div className="pmedia">
      {has3D && img && (
        <div className="pmedia-tabs" role="tablist" aria-label="Product view">
          <button type="button" role="tab" aria-selected={view === '3d'} className={view === '3d' ? 'on' : ''} onClick={() => setView('3d')}>3D view</button>
          <button type="button" role="tab" aria-selected={view === 'photo'} className={view === 'photo' ? 'on' : ''} onClick={() => setView('photo')}>Photo</button>
        </div>
      )}
      {view === '3d' && has3D ? (
        <>
          {['cylindrical-roller', 'spherical-roller', 'angular-contact-ball', 'self-aligning-ball', 'needle-roller', 'full-complement-needle', 'needle-bushes', 'needle-roller-thrust', 'combined', 'needle-sets', 'bottom-roller', 'cam-follower-stud', 'cam-follower-yoke'].includes(slug) ? (
            <Bearing3DModel key={crbType || 'all'} type={slug} variant={crbType || 'open'} cutaway={!!crbType && slug !== 'needle-sets' && slug !== 'bottom-roller'} />
          ) : (
            slug === 'housed-units' ? (
              <Bearing3DModel key={huKind || 'pillow'} type={slug} opts={{ kind: huKind || 'pillow', ins: { lock: (HU_TYPES.find((t) => t[0] === (huKind || 'pillow')) || [])[2] } }} />
            ) : <Bearing3DModel type={slug} variant={variant} />
          )}
          {NEEDLE_TYPES[slug] && (
            <div className="pmedia-variants" role="group" aria-label="Design">
              <button type="button" className={!crbType ? 'on' : ''} onClick={() => setCrbType(null)}>Overview</button>
              {NEEDLE_TYPES[slug].map(([t, l]) => (
                <button key={t} type="button" className={crbType === t ? 'on' : ''} onClick={() => setCrbType(t)}>{l}</button>
              ))}
            </div>
          )}
          {slug === 'self-aligning-ball' && (
            <div className="pmedia-variants" role="group" aria-label="Design">
              <button type="button" className={!crbType ? 'on' : ''} onClick={() => setCrbType(null)}>Overview</button>
              {[['TN', 'Polyamide cage'], ['K', 'Tapered bore'], ['2RS', 'Seals'], ['M', 'Brass cage']].map(([t, l]) => (
                <button key={t} type="button" className={crbType === t ? 'on' : ''} onClick={() => setCrbType(t)}>{l}</button>
              ))}
            </div>
          )}
          {slug === 'angular-contact-ball' && (
            <div className="pmedia-variants" role="group" aria-label="Design">
              <button type="button" className={!crbType ? 'on' : ''} onClick={() => setCrbType(null)}>Overview</button>
              {ACBB_TYPES.map(([t, l]) => (
                <button key={t} type="button" className={crbType === t ? 'on' : ''} onClick={() => setCrbType(t)}>{l}</button>
              ))}
            </div>
          )}
          {slug === 'spherical-roller' && (
            <div className="pmedia-variants" role="group" aria-label="Design">
              <button type="button" className={!crbType ? 'on' : ''} onClick={() => setCrbType(null)}>Overview</button>
              {SRB_TYPES.map(([t, l]) => (
                <button key={t} type="button" className={crbType === t ? 'on' : ''} onClick={() => setCrbType(t)}>{l}</button>
              ))}
            </div>
          )}
          {slug === 'cylindrical-roller' && (
            <div className="pmedia-variants" role="group" aria-label="Bearing type">
              <button type="button" className={!crbType ? 'on' : ''} onClick={() => setCrbType(null)}>Overview</button>
              {CRB_TYPES.map((t) => (
                <button key={t} type="button" className={crbType === t ? 'on' : ''} onClick={() => setCrbType(t)}>{CRB_LABEL[t] || t}</button>
              ))}
            </div>
          )}
          {slug === 'housed-units' && (
            <div className="pmedia-variants" role="group" aria-label="Unit type">
              {HU_TYPES.map(([k, l]) => (
                <button key={k} type="button" className={(huKind || 'pillow') === k ? 'on' : ''} onClick={() => setHuKind(k)}>{l}</button>
              ))}
            </div>
          )}
          {slug === 'deep-groove-ball' && (
            <div className="pmedia-variants" role="group" aria-label="Design">
              {DGBB_VARIANTS.map((v) => (
                <button key={v.key} type="button" className={variant === v.key ? 'on' : ''} onClick={() => setVariant(v.key)}>{v.label}</button>
              ))}
            </div>
          )}
        </>
      ) : (
        img && <img src={img} alt={alt} style={{ width: '100%', height: 'auto', maxHeight: 420, objectFit: 'contain' }} />
      )}
    </div>
  );
}
