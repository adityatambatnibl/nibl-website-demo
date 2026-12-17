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

// Product hero picture with an interactive steel 3D model.
export default function ProductMedia({ slug, img, alt }) {
  const has3D = HAS_3D.has(slug);
  const [view, setView] = useState(has3D ? '3d' : 'photo');
  const [variant, setVariant] = useState('open');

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
          <Bearing3DModel type={slug} variant={variant} />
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
