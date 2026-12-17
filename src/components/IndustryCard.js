import Link from 'next/link';
import { industryImage } from '@/data/industries';
import { products } from '@/data/products';

export default function IndustryCard({ i, showLinks = false }) {
  const img = industryImage(i);
  const typical = i.typical.map((s) => products.find((p) => p.slug === s)).filter(Boolean);
  return (
    <div id={i.slug} className={`icard ${img ? '' : 'noimg'}`}>
      {img && <img src={img} alt="" loading="lazy" />}
      <div className="bd">
        <h4>{i.name}</h4>
        {showLinks ? (
          <div className="ind-products">
            {typical.map((p) => <Link key={p.slug} href={`/products/${p.slug}/`}>{p.name.replace(' Bearings', '')}</Link>)}
          </div>
        ) : (
          <p>{typical.map((p) => p.name.replace(/ Bearings.*/, '')).join(', ')}</p>
        )}
      </div>
    </div>
  );
}
