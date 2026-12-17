import Link from 'next/link';
import { notFound } from 'next/navigation';
import BearingTable from '@/components/BearingTable';
import ProductCard, { BearingIcon } from '@/components/ProductCard';
import CtaBand from '@/components/CtaBand';
import ProductMedia from '@/components/ProductMedia';
import ProductDetails from '@/components/ProductDetails';
import { detailsBySlug } from '@/data/details';
import { catalogueSummaryBySlug, getCatalogueBySlug } from '@/data/catalogue';
import { products, productImage, shortSeries } from '@/data/products';
import { industries } from '@/data/industries';
import { CATALOGUE_PDF, SITE_URL } from '@/data/company';

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = products.find((x) => x.slug === slug);
  if (!p) return {};
  return {
    title: `${p.name} | NIBL Industrial Bearings`,
    description: `${p.name} from NIBL. Series ${p.series}. ${p.description}`.slice(0, 160),
    openGraph: { images: productImage(p) ? [productImage(p)] : [] },
  };
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const p = products.find((x) => x.slug === slug);
  if (!p) notFound();
  const img = productImage(p);
  const details = detailsBySlug[p.slug];
  const catalogue = getCatalogueBySlug(p.slug);
  // Count each size once (some families have an "all series" tab that repeats the other tabs)
  const totalSizes = catalogue
    ? new Set(catalogue.groups.filter((g) => !/rings|^im$/.test(g.id)).flatMap((g) => g.rows.map((r) => JSON.stringify(r)))).size
    : 0;
  const usedIn = industries.filter((i) => i.typical.includes(p.slug));
  const related = products.filter((x) => x.category === p.category && x.slug !== p.slug).slice(0, 4);

  const metricCards = [
    { label: 'Bore Range (ID)', value: p.bore ? `${p.bore[0]} – ${p.bore[1]} mm` : 'On request' },
    { label: 'Outer Diameter (OD)', value: p.od ? `${p.od[0]} – ${p.od[1]} mm` : 'On request' },
    { label: 'Standard Sizes', value: totalSizes ? `${totalSizes} sizes` : p.sizeCount ? `${p.sizeCount} sizes` : 'On enquiry' },
    { label: 'Main Series', value: shortSeries(p) },
  ];

  const rows = [
    p.cage && ['Cage Design', p.cage],
    p.variants && ['Variants & Sealing', p.variants],
  ].filter(Boolean);

  const ld = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: p.name,
    description: p.description,
    brand: { '@type': 'Brand', name: 'NIBL' },
    url: `${SITE_URL}/products/${p.slug}/`,
    ...(img && { image: `${SITE_URL}${img}` }),
  };

  return (
    <>
      <section className="page-top">
        <div className="wrap">
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
          <div className="crumbs">
            <Link href="/products/">Products</Link> / <Link href={`/products/?type=${encodeURIComponent(p.category)}`}>{p.category}</Link> / {p.name}
          </div>

          <div className="pdetail">
            {/* Simple, clean real bearing photograph */}
            <div className="im" style={{ background: '#ffffff', border: '1px solid var(--line)', padding: '24px' }}>
              <ProductMedia slug={p.slug} img={img} alt={p.name} />
            </div>

            <div>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
                <span className="tag">{p.category} bearings</span>
                {p.isNew && <span className="tag new">New</span>}
              </div>

              <h1 style={{ fontSize: 'clamp(28px,3.4vw,42px)', margin: '12px 0 10px' }}>{p.name}</h1>
              <p className="lead">{p.description}</p>

              <div className="pdetail-metrics">
                {metricCards.map((m) => (
                  <div className="pdetail-metric" key={m.label}>
                    <span>{m.label}</span>
                    <b className="mono">{m.value}</b>
                  </div>
                ))}
              </div>

              {rows.length > 0 && (
                <table className="spec">
                  <tbody>
                    {rows.map(([k, v]) => (
                      <tr key={k}>
                        <td>{k}</td>
                        <td>{v}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}

              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 18 }}>
                <Link className="btn" href={`/contact/?product=${encodeURIComponent(p.name)}`}>
                  Request quote
                </Link>
                {!p.notInCatalogue && (
                  <a className="btn ghost" href={CATALOGUE_PDF} target="_blank" rel="noopener">
                    View catalogue PDF
                  </a>
                )}
              </div>

              {!details && usedIn.length > 0 && (
                <p style={{ marginTop: 22, fontSize: 14, color: 'var(--ink2)' }}>
                  <b>Typical industries:</b> {usedIn.map((i) => i.name).join(' · ')}
                </p>
              )}
            </div>
          </div>

          <ProductDetails d={details} />

          {/* Clean, clear dimensional table section */}
          {catalogue && (
            <section
              className="catalogue-table-section"
              aria-labelledby="catalogue-dimensions-title"
              style={{ marginTop: 52 }}
            >
              <div className="eyebrow">Sizes &amp; load ratings</div>
              <div className="bt-section-head">
                <h2 id="catalogue-dimensions-title">Standard sizes</h2>
              </div>
              <BearingTable catalogue={catalogue} productName={p.name} />
            </section>
          )}

          {/* Clean Application Engineering & Custom Sizing Card */}
          <div
            style={{
              marginTop: 48,
              padding: '28px 32px',
              background: 'linear-gradient(135deg, #1b2430 0%, #2b3340 100%)',
              color: '#ffffff',
              borderRadius: 12,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 24,
              flexWrap: 'wrap',
            }}
          >
            <div style={{ maxWidth: 660 }}>
              <span
                style={{
                  color: 'var(--red)',
                  fontSize: 12,
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em',
                }}
              >
                Engineering &amp; Custom Sizing
              </span>
              <h3 style={{ fontSize: 22, margin: '6px 0 8px', color: '#fff' }}>
                Need a specific designation or custom operating tolerances?
              </h3>
              <p style={{ margin: 0, fontSize: 14, color: '#c5cdd8', lineHeight: 1.6 }}>
                Share your shaft size, housing fit, operating speed, load conditions, or temperature requirements. Our application engineering team will verify radial clearance and recommend the optimum bearing configuration.
              </p>
            </div>
            <Link
              className="btn"
              href={`/contact/?product=${encodeURIComponent(p.name)}`}
              style={{
                background: 'var(--red)',
                borderColor: 'var(--red)',
                color: '#fff',
                whiteSpace: 'nowrap',
              }}
            >
              Consult Application Engineer →
            </Link>
          </div>

          {/* Related products */}
          {related.length > 0 && (
            <div className="related">
              <h2 className="t" style={{ fontSize: 24 }}>Other {p.category.toLowerCase()} bearings</h2>
              <div className="grid g4" style={{ marginTop: 20 }}>
                {related.map((r) => (
                  <ProductCard
                    key={r.slug}
                    p={r}
                    sizeCount={catalogueSummaryBySlug[r.slug]?.totalRows || 0}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
