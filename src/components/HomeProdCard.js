import Link from 'next/link';

// Product card with a steel cutaway picture of that bearing type
// (pre-rendered from the site's 3D models: public/images/cutaway/<slug>.webp).
export default function HomeProdCard({ p }) {
  const range = [
    p.bore ? `Bore ${p.bore[0]}–${p.bore[1]} mm` : '',
    p.od   ? `OD ${p.od[0]}–${p.od[1]} mm`       : '',
  ].filter(Boolean).join(' · ');

  return (
    <Link href={`/products/${p.slug}/`} className="home-pcard">
      <div className="home-pcard-img home-pcard-img--cut">
        <img src={`/images/cutaway/${p.slug}.webp`} alt={p.name} width="640" height="512" loading="lazy" />
      </div>
      <div className="home-pcard-body">
        <span className="home-pcard-cat">{p.category}</span>
        <h3 className="home-pcard-name">{p.name}</h3>
        {range && <span className="home-pcard-range">{range}</span>}
        <span className="home-pcard-cta">Read More →</span>
      </div>
    </Link>
  );
}
