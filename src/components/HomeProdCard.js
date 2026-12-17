'use client';

import Link from 'next/link';
import Bearing3DThumbnail from './Bearing3DThumbnail';

export default function HomeProdCard({ p }) {
  const range = [
    p.bore ? `Bore ${p.bore[0]}–${p.bore[1]} mm` : '',
    p.od   ? `OD ${p.od[0]}–${p.od[1]} mm`       : '',
  ].filter(Boolean).join(' · ');

  return (
    <Link href={`/products/${p.slug}/`} className="home-pcard">
      <div className="home-pcard-img home-pcard-img--3d">
        <Bearing3DThumbnail
          slug={p.slug}
          alt={p.name}
          fallbackImg={p.image || `/images/products/${p.slug}.jpg`}
        />
      </div>
      <div className="home-pcard-body">
        <span className="home-pcard-cat">{p.category}</span>
        <h3 className="home-pcard-name">{p.name}</h3>
        {range && <span className="home-pcard-range">{range}</span>}
        <span className="home-pcard-cta">View specifications →</span>
      </div>
    </Link>
  );
}
