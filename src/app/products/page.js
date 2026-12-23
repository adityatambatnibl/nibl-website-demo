import { Suspense } from 'react';
import ProductCatalog from '@/components/ProductCatalog';
import { catalogueSummaryBySlug } from '@/data/catalogue';

export const metadata = {
  title: 'Product',
  description: 'NRB Industrial Bearings Limited (NIBL) is a premier manufacturer of high-performance bearing solutions tailored to meet the diverse needs of various industrial applications.',
};

export default function ProductsPage() {
  return (
    <section className="page-top">
      <div className="wrap">
        <h1 className="t">Products</h1>
        <p className="lead" style={{ maxWidth: 900, marginBottom: 12 }}>
          NRB Industrial Bearings Limited (NIBL) is a premier manufacturer of high-performance bearing solutions tailored to meet the diverse needs of various industrial applications. With a robust bearings portfolio, we are committed to delivering products that enhance equipment efficiency, reduce operational costs, and maximise profitability.
        </p>
        <p style={{ maxWidth: 900, marginBottom: 32, color: 'var(--ink2)' }}>
          Our range of bearings is engineered for durability, precision, and reliability, ensuring optimal performance in even the most demanding environments. By leveraging advanced materials and cutting-edge technology, NRB Industrial Bearings Limited provides solutions that extend the lifespan of your machinery, reduce downtime, and contribute to overall operational excellence.
        </p>
        <Suspense fallback={null}>
          <ProductCatalog catalogueSummaryBySlug={catalogueSummaryBySlug} />
        </Suspense>
      </div>
    </section>
  );
}
