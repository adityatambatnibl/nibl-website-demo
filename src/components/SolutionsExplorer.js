'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import ProductCard from './ProductCard';
import { solutions, solutionImage } from '@/data/solutions';
import { products } from '@/data/products';

export default function SolutionsExplorer() {
  const [active, setActive] = useState(null);
  const bearingsRef = useRef(null);

  // Open the application named in the URL (e.g. /industrial-solutions/#textile)
  useEffect(() => {
    const fromHash = () => {
      const slug = window.location.hash.slice(1);
      setActive(solutions.some((s) => s.slug === slug) ? slug : null);
    };
    fromHash();
    window.addEventListener('hashchange', fromHash);
    return () => window.removeEventListener('hashchange', fromHash);
  }, []);

  const select = (slug) => {
    const next = slug === active ? null : slug;
    setActive(next);
    window.history.replaceState(null, '', next ? `#${next}` : window.location.pathname);
    if (next) setTimeout(() => bearingsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50);
  };

  const sol = solutions.find((s) => s.slug === active);
  const recommended = sol ? sol.products : [];
  // Recommended bearings first, in the order listed for the application; the rest after.
  const ordered = sol
    ? [...recommended.map((s) => products.find((p) => p.slug === s)).filter(Boolean),
       ...products.filter((p) => !recommended.includes(p.slug))]
    : products;

  return (
    <>
      <div className="solutions-grid">
        {solutions.map((s) => {
          const img = solutionImage(s);
          const on = s.slug === active;
          return (
            <button
              type="button"
              key={s.slug}
              className={`solution-card ${img ? '' : 'noimg'} ${on ? 'is-active' : ''} ${active && !on ? 'is-dim' : ''}`}
              onClick={() => select(s.slug)}
              aria-pressed={on}
            >
              {img && <img src={img} alt="" loading="lazy" />}
              <h2>{s.name}</h2>
              <span>{on ? 'Selected ✓ · bearings highlighted below' : 'See recommended bearings ↓'}</span>
            </button>
          );
        })}
      </div>

      <div className="sol-bearings" ref={bearingsRef}>
        <div className="sol-head">
          <div>
            <div className="eyebrow">{sol ? `Recommended for ${sol.name}` : 'Our bearing range'}</div>
            <h2 className="t" style={{ fontSize: 'clamp(24px,2.6vw,32px)' }}>
              {sol ? `${recommended.length} bearing families for ${sol.name}` : 'Select an application above to highlight the right bearings'}
            </h2>
            {sol && <p className="lead">{sol.text}</p>}
          </div>
          {sol && (
            <div className="sol-actions">
              <Link className="btn" href={`/contact/?type=Technical%20support&product=${encodeURIComponent(sol.name + ' application')}`}>Ask an engineer about {sol.name}</Link>
              <button type="button" className="btn ghost" onClick={() => select(active)}>Show all bearings</button>
            </div>
          )}
        </div>

        <div className="grid g3">
          {ordered.map((p) => {
            const hit = recommended.includes(p.slug);
            return (
              <div key={p.slug} className={`sol-product ${sol ? (hit ? 'is-hit' : 'is-dim') : ''}`}>
                {sol && hit && <span className="sol-badge">Recommended for {sol.name}</span>}
                <ProductCard p={p} />
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
