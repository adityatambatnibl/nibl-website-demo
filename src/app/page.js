import Link from 'next/link';
import { Suspense } from 'react';
import QuickFind from '@/components/QuickFind';
import CtaBand from '@/components/CtaBand';
import HomeProdCard from '@/components/HomeProdCard';
import HeroScene from '@/components/HeroScene';
import StatsCounter from '@/components/StatsCounter';
import { products } from '@/data/products';
import { solutions, solutionImage } from '@/data/solutions';
import { certifications } from '@/data/company';

export const metadata = {
  title: 'NRB Industrial Bearings Limited | Ball, Roller & Needle Bearings Manufacturer',
  description: 'NIBL manufactures ball, roller, needle, thrust and cam follower bearings in India for gearboxes, machine tools, textile, mining, pumps, cranes and 14 other industries. Request a quote.',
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

const stats = [
  { value: 'Since 1965', label: 'Group bearing heritage' },
  { value: '18+',        label: 'Product families' },
  { value: '3',          label: 'Manufacturing plants' },
  { value: '14+',        label: 'Industries served' },
];

const whyItems = [
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <rect x="4" y="4" width="24" height="24" rx="4" stroke="currentColor" strokeWidth="2" />
        <path d="M10 16l4 4 8-8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: 'IATF 16949 Certified',
    text: 'Automotive-grade quality management applied to every bearing we make.',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <circle cx="16" cy="16" r="11" stroke="currentColor" strokeWidth="2" />
        <circle cx="16" cy="16" r="5" stroke="currentColor" strokeWidth="2" />
        <path d="M16 5v3M16 24v3M5 16h3M24 16h3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
    title: 'In-House R&D',
    text: 'Design, testing and failure analysis under one roof at our Shendra centre.',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path d="M4 26L12 10l6 8 4-5 6 13H4z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      </svg>
    ),
    title: 'Indian-Made Quality',
    text: 'Manufactured at two plants in Maharashtra — consistent, reliable, delivered on time.',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <circle cx="16" cy="16" r="11" stroke="currentColor" strokeWidth="2" />
        <path d="M8 16c0-4.4 3.6-8 8-8M24 16c0 4.4-3.6 8-8 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M16 5v22M5 16h22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="2 3" />
      </svg>
    ),
    title: 'Exported Worldwide',
    text: 'Supplied to OEMs and distributors across Asia, the Middle East, Europe and Africa.',
  },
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
      <section className="home-hero" aria-labelledby="hero-heading">
        {/* Geometric background pattern */}
        <div className="hero-bg-pattern" aria-hidden="true">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="hex-grid" width="60" height="52" patternUnits="userSpaceOnUse">
                <polygon points="30,2 58,17 58,46 30,52 2,46 2,17" fill="none" stroke="rgba(255,255,255,0.045)" strokeWidth="1"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#hex-grid)"/>
          </svg>
        </div>

        <div className="wrap home-hero-inner">
          {/* Left — text */}
          <div className="home-hero-text">
            <p className="hero-eyebrow">Ball &amp; Roller Bearings · Manufactured in India</p>
            <h1 id="hero-heading" className="home-hero-h1">
              Built for uptime in<br />
              <em>demanding applications</em>
            </h1>
            <p className="home-hero-sub">
              NRB Industrial Bearings supplies precision-engineered ball, roller, needle,
              thrust and cam follower bearings to OEMs and distributors in India and worldwide.
            </p>
            <div className="home-hero-ctas">
              <Link href="/products/" className="btn btn-hero-primary">Browse Products</Link>
              <Link href="/contact/" className="btn btn-hero-ghost">Get a Quote</Link>
            </div>
            <div className="home-hero-qf">
              <p className="home-qf-label">Find by bore or OD</p>
              <Suspense fallback={null}>
                <QuickFind />
              </Suspense>
            </div>
          </div>

          {/* Right — interactive 3D bearing */}
          <div className="home-hero-3d" aria-hidden="true">
            <div className="hero-3d-ring hero-3d-ring--outer" />
            <div className="hero-3d-ring hero-3d-ring--inner" />
            <HeroScene />
          </div>
        </div>
      </section>

      {/* ── STATS STRIP ──────────────────────────────────────── */}
      <div className="home-stats" aria-label="Company facts">
        <Suspense fallback={null}>
          <StatsCounter stats={stats} certifications={certifications} />
        </Suspense>
      </div>

      {/* ── PRODUCTS ─────────────────────────────────────────── */}
      <section className="home-section" id="products" aria-labelledby="prod-heading">
        <div className="wrap">
          <div className="home-sec-head">
            <div>
              <p className="eyebrow">Our Product Range</p>
              <h2 id="prod-heading" className="t">Precision bearings for every load, speed and environment</h2>
            </div>
            <Link href="/products/" className="btn ghost home-sec-more">View all products</Link>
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
              <p className="eyebrow">Industries</p>
              <h2 id="ind-heading" className="t">Bearing solutions across 14+ industries</h2>
            </div>
            <Link href="/industrial-solutions/" className="btn ghost home-sec-more">All industries</Link>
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
                  <span className="home-icard-cta">View bearings →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY NIBL ─────────────────────────────────────────── */}
      <section className="home-section" id="why" aria-labelledby="why-heading">
        <div className="wrap">
          <div className="home-sec-head home-sec-head--center">
            <div>
              <p className="eyebrow">Why NIBL</p>
              <h2 id="why-heading" className="t">The engineering edge behind every bearing</h2>
            </div>
          </div>
          <div className="home-why-grid">
            {whyItems.map((w) => (
              <div key={w.title} className="home-why-card">
                <div className="home-why-icon">{w.icon}</div>
                <h3 className="home-why-title">{w.title}</h3>
                <p className="home-why-text">{w.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── QUICK FIND BAND ──────────────────────────────────── */}
      <div className="home-qf-band" aria-labelledby="qf-heading">
        <div className="wrap home-qf-band-inner">
          <div>
            <h2 id="qf-heading" className="home-qf-band-title">Find the right bearing</h2>
            <p className="home-qf-band-sub">Search by bore or outer diameter. All dimensions are from the NIBL dimensional catalogue.</p>
          </div>
          <div className="home-qf-band-form">
            <Suspense fallback={null}>
              <QuickFind />
            </Suspense>
          </div>
        </div>
      </div>

      {/* ── CERTIFICATIONS ───────────────────────────────────── */}
      <section className="home-section home-section--grey" id="quality" aria-labelledby="cert-heading">
        <div className="wrap">
          <div className="home-sec-head home-sec-head--center">
            <div>
              <p className="eyebrow">Quality</p>
              <h2 id="cert-heading" className="t">Certified at every level of manufacturing</h2>
            </div>
          </div>
          <div className="home-cert-grid">
            {certifications.map((c) => (
              <div key={c.code} className="home-cert-card">
                <strong className="home-cert-code">{c.code}</strong>
                <span className="home-cert-label">{c.label}</span>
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
              <p className="eyebrow">News &amp; Exhibitions</p>
              <h2 id="news-heading" className="t">NIBL at work and in the world</h2>
            </div>
          </div>
          <div className="home-news-grid">
            <div className="home-news-card">
              <img src="/images/reference/home_1.jpg" alt="IMTEX 2025 Bangalore — NIBL exhibition" loading="lazy" />
              <div className="home-news-body">
                <span className="home-news-tag">Exhibition</span>
                <h3 className="home-news-title">IMTEX 2025, Bangalore</h3>
                <p className="home-news-text">NIBL showcased its full bearing portfolio at IMTEX 2025, India's premier machine tool exhibition, connecting with engineers and procurement teams from across the country.</p>
              </div>
            </div>
            <div className="home-news-card">
              <img src="/images/reference/BIG-5-Global-2023-3.webp" alt="BIG 5 Global 2023 — NIBL exhibition" loading="lazy" />
              <div className="home-news-body">
                <span className="home-news-tag">Exhibition</span>
                <h3 className="home-news-title">BIG 5 Global 2023, Dubai</h3>
                <p className="home-news-text">NIBL participated in BIG 5 Global in Dubai, reaching construction and infrastructure customers across the Middle East and Africa with its industrial bearing range.</p>
              </div>
            </div>
            <div className="home-news-card home-news-card--cta">
              <div className="home-news-card-bg">
                <img src="/images/brochure/product-portfolio-cover.jpg" alt="NIBL Product Portfolio 2026" loading="lazy" />
              </div>
              <div className="home-news-body">
                <span className="home-news-tag">Portfolio</span>
                <h3 className="home-news-title">NIBL Product Profile 2026</h3>
                <p className="home-news-text">Download the complete NIBL product portfolio brochure for a comprehensive overview of our bearing range, applications and certifications.</p>
                <a
                  href="/certificates/NIBL-Product-Profile-2026.pdf"
                  target="_blank"
                  rel="noopener"
                  className="btn"
                  style={{ marginTop: 16, display: 'inline-flex' }}
                >
                  Download Portfolio ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA BAND ─────────────────────────────────────────── */}
      <CtaBand
        title="Have an application requirement?"
        text="Send us a part number, drawing or application description. A sales engineer will reply within one working day."
      />
    </>
  );
}
