'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect, useRef } from 'react';
import LogoutButton from './LogoutButton';
import Logo from './Logo';
import ThemeToggle from './ThemeToggle';
import { company } from '@/data/company';

const productMenu = [
  {
    group: 'Ball Bearings',
    items: [
      { href: '/products/deep-groove-ball/', label: 'Deep Groove Ball' },
      { href: '/products/angular-contact-ball/', label: 'Angular Contact Ball' },
      { href: '/products/self-aligning-ball/', label: 'Self-Aligning Ball' },
      { href: '/products/housed-units/', label: 'Wide Inner Ring & Housed Units' },
      { href: '/products/magneto/', label: 'Magneto Bearings' },
    ],
  },
  {
    group: 'Roller Bearings',
    items: [
      { href: '/products/cylindrical-roller/', label: 'Cylindrical Roller' },
      { href: '/products/spherical-roller/', label: 'Spherical Roller' },
      { href: '/products/taper-roller/', label: 'Taper Roller' },
    ],
  },
  {
    group: 'Needle Bearings',
    items: [
      { href: '/products/needle-roller/', label: 'Cage-Guided Needle Roller' },
      { href: '/products/full-complement-needle/', label: 'Full Complement Needle' },
      { href: '/products/needle-bushes/', label: 'Drawn Cup Needle Bushes' },
      { href: '/products/combined/', label: 'Combined Bearings' },
    ],
  },
  {
    group: 'Thrust & Track',
    items: [
      { href: '/products/needle-roller-thrust/', label: 'Needle & Roller Thrust' },
      { href: '/products/thrust-plates/', label: 'Thrust Plates & Washers' },
      { href: '/products/cam-follower-stud/', label: 'Cam Followers: Stud Type' },
      { href: '/products/cam-follower-yoke/', label: 'Cam Followers: Yoke Type' },
      { href: '/products/bottom-roller/', label: 'Bottom Roller Bearings' },
    ],
  },
];

const industryMenu = [
  { href: '/industrial-solutions/industrial-transmission/', label: 'Industrial Gearbox' },
  { href: '/industrial-solutions/machine-tool/', label: 'Machine Tool' },
  { href: '/industrial-solutions/material-handling/', label: 'Cranes & Conveyors' },
  { href: '/industrial-solutions/mining/', label: 'Cement, Mining & Minerals' },
  { href: '/industrial-solutions/fluid-machinery/', label: 'Fluid Machinery' },
  { href: '/industrial-solutions/textile/', label: 'Textile' },
  { href: '/industrial-solutions/metals/', label: 'Metals' },
  { href: '/industrial-solutions/factory-automation/', label: 'Factory Automation' },
  { href: '/industrial-solutions/power-generation/', label: 'Power Generation' },
  { href: '/industrial-solutions/food-beverage/', label: 'Food & Beverage' },
  { href: '/industrial-solutions/medical/', label: 'Medical' },
  { href: '/industrial-solutions/industrial-electrical/', label: 'Industrial Electricals' },
  { href: '/industrial-solutions/paper-pulp/', label: 'Paper & Pulp' },
  { href: '/industrial-solutions/renewable/', label: 'Renewable Energy' },
];

const supportMenu = [
  { href: '/support/', label: 'R&D & Quality' },
  { href: '/products/', label: 'Bearing Finder' },
  { href: '/downloads/', label: 'Catalogue & Downloads' },
  { href: '/distributor/', label: 'Find a Distributor' },
];

export default function Header() {
  const path = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState(null); // 'products' | 'industries' | 'support'
  const [mobileExpanded, setMobileExpanded] = useState(null);
  const headerRef = useRef(null);

  // Close mega-menu on outside click
  useEffect(() => {
    function handleClick(e) {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setOpenMenu(null);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  // Close on route change
  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
    setMobileExpanded(null);
  }, [path]);

  const toggleMobile = (key) =>
    setMobileExpanded((prev) => (prev === key ? null : key));

  const isProducts = path.startsWith('/products');
  const isIndustries = path.startsWith('/industrial-solutions');
  const isSupport = path === '/support/' || path === '/distributor/' || path === '/downloads/';
  const isAbout = path === '/about/' || path === '/investors/' || path === '/media/' || path === '/blog/';

  return (
    <div ref={headerRef}>
      {/* Mega-menu backdrop */}
      {openMenu && (
        <div
          className="mega-backdrop"
          onClick={() => setOpenMenu(null)}
          aria-hidden="true"
        />
      )}
      {/* Top bar */}
      <div className="hdr-top">
        <div className="wrap hdr-top-inner">
          <span className="hdr-top-left">NRB Industrial Bearings Limited</span>
          <div className="hdr-top-right">
            <a href={`mailto:${company.email}`}>{company.email}</a>
            {company.phone && <a href={`tel:${company.phone.replace(/\s/g, '')}`}>{company.phone}</a>}
            <LogoutButton />
          </div>
        </div>
      </div>

      {/* Main header */}
      <header className="hdr-main">
        <div className="wrap hdr-main-inner">
          <Logo />

          {/* Desktop nav */}
          <nav className="hdr-nav" aria-label="Main navigation">
            {/* Products */}
            <div className="hdr-item">
              <button
                className={`hdr-link hdr-link--btn${isProducts ? ' hdr-link--on' : ''}`}
                aria-expanded={openMenu === 'products'}
                aria-haspopup="true"
                onClick={() => setOpenMenu(openMenu === 'products' ? null : 'products')}
              >
                Products <span className="hdr-chevron" aria-hidden="true">▾</span>
              </button>
              {openMenu === 'products' && (
                <div className="mega" role="dialog" aria-label="Products menu">
                  <div className="wrap mega-inner">
                    <div className="mega-cols">
                      {productMenu.map((col) => (
                        <div key={col.group} className="mega-col">
                          <div className="mega-group">{col.group}</div>
                          <ul className="mega-list">
                            {col.items.map((item) => (
                              <li key={item.href}>
                                <Link href={item.href} className={`mega-link${path === item.href ? ' mega-link--on' : ''}`}>
                                  {item.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                    <div className="mega-cta-col">
                      <div className="mega-featured">
                        <img src="/images/products/cylindrical-roller.jpg" alt="NIBL cylindrical roller bearing" className="mega-feat-img" />
                        <div className="mega-feat-body">
                          <div className="mega-feat-label">Featured</div>
                          <div className="mega-feat-name">Cylindrical Roller Bearings</div>
                          <div className="mega-feat-desc">NU, N, NJ, NF, NUP — bore 7.8–260 mm</div>
                          <Link href="/products/cylindrical-roller/" className="mega-feat-link">View product →</Link>
                        </div>
                      </div>
                      <Link href="/products/" className="btn mega-all-btn">View all products</Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Industries */}
            <div className="hdr-item">
              <button
                className={`hdr-link hdr-link--btn${isIndustries ? ' hdr-link--on' : ''}`}
                aria-expanded={openMenu === 'industries'}
                aria-haspopup="true"
                onClick={() => setOpenMenu(openMenu === 'industries' ? null : 'industries')}
              >
                Industries <span className="hdr-chevron" aria-hidden="true">▾</span>
              </button>
              {openMenu === 'industries' && (
                <div className="mega mega--narrow" role="dialog" aria-label="Industries menu">
                  <div className="wrap mega-inner">
                    <div className="mega-cols mega-cols--2">
                      {industryMenu.map((item) => (
                        <Link key={item.href} href={item.href} className={`mega-link mega-link--ind${path === item.href ? ' mega-link--on' : ''}`}>
                          {item.label}
                        </Link>
                      ))}
                    </div>
                    <div className="mega-cta-col mega-cta-col--ind">
                      <Link href="/industrial-solutions/" className="btn mega-all-btn">All industries</Link>
                      <p className="mega-ind-note">Not sure which bearing suits your machine? Our engineers can help.</p>
                      <Link href="/contact/" className="btn ghost mega-eng-btn">Ask an engineer</Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Engineering Support */}
            <div className="hdr-item">
              <button
                className={`hdr-link hdr-link--btn${isSupport ? ' hdr-link--on' : ''}`}
                aria-expanded={openMenu === 'support'}
                aria-haspopup="true"
                onClick={() => setOpenMenu(openMenu === 'support' ? null : 'support')}
              >
                Engineering <span className="hdr-sup-full">Support</span> <span className="hdr-chevron" aria-hidden="true">▾</span>
              </button>
              {openMenu === 'support' && (
                <div className="dropdown" role="dialog" aria-label="Engineering support menu">
                  <ul className="dropdown-list">
                    {supportMenu.map((item) => (
                      <li key={item.href}>
                        <Link href={item.href} className={`dropdown-link${path === item.href ? ' dropdown-link--on' : ''}`}>
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* About */}
            <Link href="/about/" className={`hdr-link${isAbout ? ' hdr-link--on' : ''}`}>About</Link>

            {/* Contact */}
            <Link href="/contact/" className={`hdr-link${path === '/contact/' ? ' hdr-link--on' : ''}`}>Contact</Link>
          </nav>

          <div className="hdr-actions">
            <ThemeToggle />
            <Link href="/contact/" className="btn hdr-quote-btn">Get a Quote</Link>
            <button
              className="hdr-burger"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              <span className={`burger-bar${mobileOpen ? ' burger-bar--open' : ''}`} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      {mobileOpen && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {/* Products accordion */}
          <div className="mob-item">
            <button className="mob-link mob-link--acc" onClick={() => toggleMobile('products')}>
              Products <span className={`mob-chevron${mobileExpanded === 'products' ? ' mob-chevron--open' : ''}`}>▾</span>
            </button>
            {mobileExpanded === 'products' && (
              <div className="mob-sub">
                {productMenu.map((col) => (
                  <div key={col.group}>
                    <div className="mob-subgroup">{col.group}</div>
                    {col.items.map((item) => (
                      <Link key={item.href} href={item.href} className="mob-sublink">{item.label}</Link>
                    ))}
                  </div>
                ))}
                <Link href="/products/" className="mob-sublink mob-sublink--all">→ View all products</Link>
              </div>
            )}
          </div>

          {/* Industries accordion */}
          <div className="mob-item">
            <button className="mob-link mob-link--acc" onClick={() => toggleMobile('industries')}>
              Industries <span className={`mob-chevron${mobileExpanded === 'industries' ? ' mob-chevron--open' : ''}`}>▾</span>
            </button>
            {mobileExpanded === 'industries' && (
              <div className="mob-sub">
                {industryMenu.map((item) => (
                  <Link key={item.href} href={item.href} className="mob-sublink">{item.label}</Link>
                ))}
                <Link href="/industrial-solutions/" className="mob-sublink mob-sublink--all">→ All industries</Link>
              </div>
            )}
          </div>

          {/* Engineering Support accordion */}
          <div className="mob-item">
            <button className="mob-link mob-link--acc" onClick={() => toggleMobile('support')}>
              Engineering Support <span className={`mob-chevron${mobileExpanded === 'support' ? ' mob-chevron--open' : ''}`}>▾</span>
            </button>
            {mobileExpanded === 'support' && (
              <div className="mob-sub">
                {supportMenu.map((item) => (
                  <Link key={item.href} href={item.href} className="mob-sublink">{item.label}</Link>
                ))}
              </div>
            )}
          </div>

          <Link href="/about/" className="mob-link">About</Link>
          <Link href="/contact/" className="mob-link">Contact</Link>
          <Link href="/investors/" className="mob-link">Investors</Link>
          <Link href="/agency-division/" className="mob-link">Agency Division</Link>
          <Link href="/career/" className="mob-link">Careers</Link>
          <div className="mob-cta">
            <Link href="/contact/" className="btn" style={{ width: '100%', justifyContent: 'center' }}>Get a Quote</Link>
          </div>
        </nav>
      )}
    </div>
  );
}
