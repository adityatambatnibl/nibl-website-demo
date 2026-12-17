import { Suspense } from 'react';
import ProductCatalog from '@/components/ProductCatalog';
import { products } from '@/data/products';
import { catalogueSummaryBySlug } from '@/data/catalogue';

export const metadata = {
  title: 'Bearing Products | Ball, Roller, Needle, Thrust & Track Bearings',
  description: `Browse ${products.length} NIBL bearing families with dimensional specifications, ranges, and load ratings.`,
};

export default function ProductsPage() {
  return (
    <section className="page-top">
      <div className="wrap">
        <p className="eyebrow">Product range</p>
        <h1 className="t">Bearing Products</h1>
        <p className="lead" style={{ maxWidth: 780, marginBottom: 32 }}>
          Complete range of standard and specialized rolling bearings manufactured by NRB Industrial Bearings. Filter by category, bore, or outer diameter to find exact specifications.
        </p>
        <Suspense fallback={null}>
          <ProductCatalog catalogueSummaryBySlug={catalogueSummaryBySlug} />
        </Suspense>
      </div>
    </section>
  );
}
