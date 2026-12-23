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
    title: s.name,
    description: s.text.slice(0, 160),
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
            <h1>{s.name}</h1>
            {(s.paragraphs || [s.text]).map((t, i) => <p key={i}>{t}</p>)}
            {s.applications?.length > 0 && (
              <p className="sol-apps"><b>Applications :</b> {s.applications.join(', ')}</p>
            )}
          </div>
          <img src={img} alt={s.name} />
        </div>
      </section>

      <section style={{ paddingTop: 56 }}><div className="wrap">
        <div className="sol-head">
          <div>
            <h2 className="t" style={{ fontSize: 'clamp(24px,2.6vw,32px)' }}>Products</h2>
          </div>
          <Link className="btn" href={`/contact/?product=${encodeURIComponent(s.name)}`}>Enquire Now</Link>
        </div>
        <div className="grid g3">
          {list.map((p) => (
            <div className="sol-product is-hit" key={p.slug}>
              <ProductCard p={p} />
            </div>
          ))}
        </div>

        <div className="sol-others">
          <h3>Industrial Solutions</h3>
          <div className="sol-chips">
            {others.map((o) => <Link key={o.slug} href={`/industrial-solutions/${o.slug}/`}>{o.name}</Link>)}
          </div>
          <Link className="read-more" href="/products/">View All Products →</Link>
        </div>
      </div></section>
      <CtaBand />
    </>
  );
}
