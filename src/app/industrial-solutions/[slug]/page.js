import Link from 'next/link';
import { notFound } from 'next/navigation';
import ProductCard from '@/components/ProductCard';
import CtaBand from '@/components/CtaBand';
import { solutions, solutionImage } from '@/data/solutions';
import { products } from '@/data/products';

export function generateStaticParams() {
  return solutions.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const s = solutions.find((x) => x.slug === slug);
  if (!s) return {};
  return {
    title: `Bearings for ${s.name}`,
    description: `NIBL bearings recommended for ${s.name}. ${s.text}`.slice(0, 160),
  };
}

export default async function SolutionPage({ params }) {
  const { slug } = await params;
  const s = solutions.find((x) => x.slug === slug);
  if (!s) notFound();
  const img = solutionImage(s);
  const list = s.products.map((p) => products.find((x) => x.slug === p)).filter(Boolean);
  const others = solutions.filter((x) => x.slug !== s.slug);

  return (
    <>
      <section className="sol-hero">
        <div className="wrap sol-hero-grid">
          <div>
            <div className="crumbs sol-crumbs"><Link href="/industrial-solutions/">Industrial Solutions</Link> / {s.name}</div>
            <h1>Bearings for {s.name}</h1>
            <p>{s.text}</p>
          </div>
          <img src={img} alt={`${s.name} industry`} />
        </div>
      </section>

      <section style={{ paddingTop: 56 }}><div className="wrap">
        <div className="sol-head">
          <div>
            <div className="eyebrow">Recommended for {s.name}</div>
            <h2 className="t" style={{ fontSize: 'clamp(24px,2.6vw,32px)' }}>{list.length} bearing families for {s.name}</h2>
          </div>
          <Link className="btn" href={`/contact/?type=Technical%20support&product=${encodeURIComponent(s.name + ' application')}`}>Ask an engineer about {s.name}</Link>
        </div>
        <div className="grid g3">
          {list.map((p) => (
            <div className="sol-product is-hit" key={p.slug}>
              <span className="sol-badge">Recommended for {s.name}</span>
              <ProductCard p={p} />
            </div>
          ))}
        </div>

        <div className="sol-others">
          <h3>Other applications</h3>
          <div className="sol-chips">
            {others.map((o) => <Link key={o.slug} href={`/industrial-solutions/${o.slug}/`}>{o.name}</Link>)}
          </div>
          <Link className="read-more" href="/products/">See our full bearing range →</Link>
        </div>
      </div></section>
      <CtaBand />
    </>
  );
}
