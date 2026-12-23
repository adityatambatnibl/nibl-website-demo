import Link from 'next/link';
import CtaBand from '@/components/CtaBand';
import HomeProdCard from '@/components/HomeProdCard';
import { products } from '@/data/products';
import { solutions, solutionImage } from '@/data/solutions';
import { certifications } from '@/data/company';

export const metadata = {
  title: { absolute: 'NRB Industrial Bearings | Ball & Roller Bearings Manufacturer | Top Bearing Manufacturers in India' },
  description: 'NRB Industrial Bearings Limited is a leading manufacturer of ball and roller bearings for the industrial market.',
};

// Featured products for homepage grid — 8 items across 4 categories
const featuredSlugs = [
  'deep-groove-ball',
  'cylindrical-roller',
  'spherical-roller',
  'needle-roller',
  'angular-contact-ball',
  'full-complement-needle',
  'cam-follower-stud',
  'housed-units',
];

// Featured industries — 10 for 2-row grid
const featuredSolutions = [
  'industrial-transmission',
  'machine-tool',
  'material-handling',
  'mining',
  'textile',
  'fluid-machinery',
  'metals',
  'factory-automation',
  'power-generation',
  'food-beverage',
];

export default function Home() {
  const featuredProducts = featuredSlugs
    .map((s) => products.find((p) => p.slug === s))
    .filter(Boolean);

  const featuredIndustries = featuredSolutions
    .map((s) => solutions.find((x) => x.slug === s))
    .filter(Boolean);

  return (
    <>
      {/* ── HERO ─────────────────────────────────────────────── */}
      <section className="hx" aria-labelledby="hero-heading">
        <div className="wrap hx-inner">
          <div className="hx-text">
            <h1 id="hero-heading" className="hx-h1">
              NRB Industrial Bearings –<br />
              <span>Top Bearing Manufacturers in India</span>
            </h1>
            <p className="hx-sub">
              NRB Industrial Bearings Limited, headquartered in Mumbai, is a prominent manufacturer in India,
              specialising in a comprehensive range of ball and roller bearings designed primarily for the
              industrial sector in both domestic and international markets. Established in October 2012,
              NIBL has solidified its presence as a leading provider in the field.
            </p>
            <div className="hx-ctas">
              <Link href="/products/" className="btn hx-btn">View All Products <span aria-hidden="true">→</span></Link>
              <Link href="/contact/" className="btn hx-btn hx-btn--ghost">Contact Us</Link>
            </div>
            <ul className="hx-certs" aria-label="Certifications">
              {certifications.map((c) => <li key={c.code}>{c.code}</li>)}
            </ul>
          </div>

          <div className="hx-visual">
            <div className="hx-photo">
              <img
                src="/images/reference/precision-bearings.jpg"
                alt="NRB Industrial Bearings"
                width="1445" height="964"
                fetchPriority="high"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── ABOUT (wording from nrbindustrialbearings.com) ──── */}
      <section className="home-section home-about" aria-labelledby="about-heading">
        <div className="wrap">
          <p className="eyebrow">About Us</p>
          <h2 id="about-heading" className="t">NRB Industrial Bearings – Top Bearing Manufacturers in India</h2>
          <p className="home-about-text">
            NIBL&apos;s industrial bearings find application across a diverse spectrum of industries, including
            but not limited to machine tools, textiles, industrial gearboxes, cranes and conveyors, cement
            production, mining and minerals, fluid machinery (such as pumps, fans, and blowers), harvesters,
            metals, process industries (including fertiliser, sugar, paper, and pulp), bottling, canning,
            packaging, medical equipment (such as X-ray and imaging machines), industrial electrical
            components (including electric motors and circuit breakers), and industrial automation.
          </p>
          <Link href="/about/" className="read-more">Read More <span aria-hidden="true">→</span></Link>
        </div>
      </section>

      {/* ── PRODUCTS ─────────────────────────────────────────── */}
      <section className="home-section" id="products" aria-labelledby="prod-heading">
        <div className="wrap">
          <div className="home-sec-head">
            <div>
              <p className="eyebrow">Products</p>
              <h2 id="prod-heading" className="t">NRB Industrial Bearings manufactures a range of products to suit different applications</h2>
            </div>
            <Link href="/products/" className="btn ghost home-sec-more">View All Products</Link>
          </div>
          <div className="home-prod-grid">
            {featuredProducts.map((p) => (
              <HomeProdCard key={p.slug} p={p} />
            ))}
          </div>
        </div>
      </section>

      {/* ── INDUSTRIES ───────────────────────────────────────── */}
      <section className="home-section home-section--grey" id="industries" aria-labelledby="ind-heading">
        <div className="wrap">
          <div className="home-sec-head">
            <div>
              <p className="eyebrow">Applications</p>
              <h2 id="ind-heading" className="t">NRB Industrial&apos;s products are used across industries in different applications</h2>
            </div>
            <Link href="/industrial-solutions/" className="btn ghost home-sec-more">Industrial Solutions</Link>
          </div>
          <div className="home-ind-grid">
            {featuredIndustries.map((s) => (
              <Link key={s.slug} href={`/industrial-solutions/${s.slug}/`} className="home-icard">
                <img
                  src={solutionImage(s)}
                  alt={s.name}
                  className="home-icard-img"
                  loading="lazy"
                />
                <div className="home-icard-overlay" />
                <div className="home-icard-body">
                  <h3 className="home-icard-name">{s.name}</h3>
                  <span className="home-icard-cta">Read More →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── TECHNICAL SUPPORT ──────────────────────────────── */}
      <section className="home-section" id="support" aria-labelledby="ts-heading">
        <div className="wrap home-ts">
          <div>
            <p className="eyebrow">Technical Support</p>
            <h2 id="ts-heading" className="t">Bearing Selection, Bearing Life Calculations, Bearing Failure Analysis and Technical Training</h2>
          </div>
          <Link href="/support/" className="btn ghost home-sec-more">Read More</Link>
        </div>
      </section>

      {/* ── CERTIFICATIONS ───────────────────────────────────── */}
      <section className="home-section home-section--grey" id="quality" aria-labelledby="cert-heading">
        <div className="wrap">
          <div className="home-sec-head home-sec-head--center">
            <div>
              <p className="eyebrow">Certifications</p>
              <h2 id="cert-heading" className="t">IATF 16949, ISO 9001-2015, ISO 10002-2018, ISO 14001-2015, ISO 26000-2010, ISO 45001-2018, ISO 50001-2018.</h2>
            </div>
          </div>
          <div className="home-cert-grid">
            {certifications.map((c) => (
              <div key={c.code} className="home-cert-card">
                <strong className="home-cert-code">{c.code}</strong>
                {c.label && <span className="home-cert-label">{c.label}</span>}
                {c.pdf && (
                  <a href={c.pdf} target="_blank" rel="noopener" className="home-cert-dl">
                    Download certificate ↗
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── NEWS & EXHIBITIONS ───────────────────────────────── */}
      <section className="home-section" id="news" aria-labelledby="news-heading">
        <div className="wrap">
          <div className="home-sec-head">
            <div>
              <h2 id="news-heading" className="t">News and Alerts</h2>
            </div>
          </div>
          <div className="home-news-grid">
            <div className="home-news-card">
              <img src="/images/reference/home_1.jpg" alt="IMTEX 2025, Bangalore" loading="lazy" />
              <div className="home-news-body">
                <span className="home-news-tag">Exhibition</span>
                <h3 className="home-news-title">IMTEX 2025, Bangalore</h3>
                <p className="home-news-text">NRB Industrial Bearings Limited Makes a Strong Impact at IMTEX 2025</p>
              </div>
            </div>
            <div className="home-news-card">
              <img src="/images/reference/BIG-5-Global-2023-3.webp" alt="BIG 5 Global 2023" loading="lazy" />
              <div className="home-news-body">
                <span className="home-news-tag">Exhibition</span>
                <h3 className="home-news-title">BIG 5 Global 2023</h3>
                <p className="home-news-text">NRB Industrial Bearings Limited Shines at BIG 5 Global 2023 Exhibition in Dubai</p>
              </div>
            </div>
            <div className="home-news-card home-news-card--cta">
              <img src="/images/brochure/product-portfolio-cover.jpg" alt="Portfolio Brochure" loading="lazy" className="home-news-cover" />
              <div className="home-news-body">
                <span className="home-news-tag">Portfolio</span>
                <h3 className="home-news-title">Portfolio Brochure</h3>
                <a href="/certificates/NIBL-Product-Profile-2026.pdf" target="_blank" rel="noopener" className="btn home-news-btn">
                  Download <span aria-hidden="true">↓</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA BAND ─────────────────────────────────────────── */}
      <CtaBand title="Find our distributor" text="" button="Click Here" href="/distributor/" />
    </>
  );
}
