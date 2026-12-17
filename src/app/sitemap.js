import { products } from '@/data/products';
import { SITE_URL } from '@/data/company';
import { solutions } from '@/data/solutions';

export const dynamic = 'force-static';

export default function sitemap() {
  const pages = [
    '',
    'about/',
    'products/',
    'agency-division/',
    'industrial-solutions/',
    'support/',
    'downloads/',
    'media/',
    'investors/',
    'distributor/',
    'career/',
    'blog/',
    'contact/',
  ];
  return [
    ...pages.map((p) => ({ url: `${SITE_URL}/${p}`, changeFrequency: 'monthly', priority: p ? 0.8 : 1 })),
    ...solutions.map((s) => ({ url: `${SITE_URL}/industrial-solutions/${s.slug}/`, changeFrequency: 'monthly', priority: 0.7 })),
    ...products.map((p) => ({ url: `${SITE_URL}/products/${p.slug}/`, changeFrequency: 'monthly', priority: 0.7 })),
  ];
}
