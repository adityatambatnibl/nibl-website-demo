'use client';

import Link from 'next/link';
import { shortSeries, productImage, sizeText } from '@/data/products';

export function BearingIcon() {
  return (
    <svg width="90" height="90" viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="50" r="44" fill="none" stroke="#9aa1ab" strokeWidth="8" />
      <circle cx="50" cy="50" r="22" fill="none" stroke="#c8102e" strokeWidth="6" />
    </svg>
  );
}

export default function ProductCard({ p, sizeCount }) {
  const img = productImage(p);
  return (
    <article className="pcard-shell">
      <div className="pcard-stage">
        <Link href={`/products/${p.slug}/`} className="pcard-stage-link" aria-label={`View ${p.name}`}>
          {img ? (
            <img src={img} alt={p.name} loading="lazy" />
          ) : (
            <BearingIcon />
          )}
        </Link>
        <div className="pcard-stage-top">
          <span className="tag">{p.category}</span>
        </div>
        {sizeCount > 0 && (
          <span className="pcard-size-badge mono">{sizeCount} sizes</span>
        )}
      </div>

      <Link className="pcard-body" href={`/products/${p.slug}/`}>
        <div className="pcard-title-row">
          <h3>{p.name}</h3>
          {p.isNew && <span className="tag new">New</span>}
        </div>
        <div className="rng mono">{sizeText(p)}</div>
        <div className="catalogue-preview">
          <b>Series:</b> {shortSeries(p)}
        </div>
        <div className="pcard-foot">
          <span>Dimensions &amp; ratings →</span>
        </div>
      </Link>
    </article>
  );
}
