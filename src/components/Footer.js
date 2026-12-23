import LogoutButton from './LogoutButton';
import Link from 'next/link';
import Logo from './Logo';
import Verify from './Verify';
import { company, locations } from '@/data/company';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          {/* Column 1: Brand */}
          <div className="footer-brand">
            <div className="footer-logo"><Logo dark /></div>
            <p className="footer-tagline">
              Ball, roller, needle, thrust and cam follower bearings for industrial OEMs and the aftermarket.
            </p>
            <div className="footer-contact-block">
              <p><a href={`mailto:${company.email}`}>{company.email}</a></p>
              {company.phone && <p><a href={`tel:${company.phone.replace(/\s/g, '')}`}>{company.phone}</a></p>}
            </div>
            <div className="footer-locations">
              {locations.map((l) => (
                <div key={l.name} className="footer-loc">
                  <strong>{l.name}</strong>
                  <span>{l.type}</span>
                </div>
              ))}
            </div>
            <Verify as="p" className="footer-cin">CIN: {company.cin || '——'} · GSTIN: {company.gstin || '——'}</Verify>
          </div>

          {/* Column 2: Products */}
          <div className="footer-col">
            <h5 className="footer-heading">Products</h5>
            <Link href="/products/?type=Ball" className="footer-link">Ball Bearings</Link>
            <Link href="/products/?type=Roller" className="footer-link">Roller Bearings</Link>
            <Link href="/products/?type=Needle" className="footer-link">Needle Bearings</Link>
            <Link href="/products/?type=Thrust" className="footer-link">Thrust Bearings</Link>
            <Link href="/products/cam-follower-stud/" className="footer-link">Cam Followers</Link>
            <Link href="/products/housed-units/" className="footer-link">Housed Units</Link>
            <Link href="/products/bottom-roller/" className="footer-link">Bottom Rollers</Link>
            <a href="/downloads/Rolling-Bearing-NIBL-dimensional-catalogue.pdf" target="_blank" rel="noopener" className="footer-link footer-link--accent">
              Dimensional Catalogue ↗
            </a>
          </div>

          {/* Column 3: Industries */}
          <div className="footer-col">
            <h5 className="footer-heading">Industries</h5>
            <Link href="/industrial-solutions/industrial-transmission/" className="footer-link">Industrial Gearbox</Link>
            <Link href="/industrial-solutions/machine-tool/" className="footer-link">Machine Tool</Link>
            <Link href="/industrial-solutions/material-handling/" className="footer-link">Cranes &amp; Conveyors</Link>
            <Link href="/industrial-solutions/mining/" className="footer-link">Cement &amp; Mining</Link>
            <Link href="/industrial-solutions/textile/" className="footer-link">Textile</Link>
            <Link href="/industrial-solutions/fluid-machinery/" className="footer-link">Fluid Machinery</Link>
            <Link href="/industrial-solutions/metals/" className="footer-link">Metals</Link>
            <Link href="/industrial-solutions/" className="footer-link footer-link--accent">All Industries →</Link>
          </div>

          {/* Column 4: Company */}
          <div className="footer-col">
            <h5 className="footer-heading">Company</h5>
            <Link href="/about/" className="footer-link">About NIBL</Link>
            <Link href="/support/" className="footer-link">R&amp;D &amp; Quality</Link>
            <Link href="/distributor/" className="footer-link">Find a Distributor</Link>
            <Link href="/contact/" className="footer-link">Request a Quote</Link>
            <Link href="/investors/" className="footer-link">Investors</Link>
            <Link href="/agency-division/" className="footer-link">Agency Division</Link>
            <Link href="/career/" className="footer-link">Careers</Link>
            <Link href="/media/" className="footer-link">News &amp; Media</Link>
            {/* Social */}
            {(company.social?.linkedin || company.social?.youtube) && (
              <div className="footer-social">
                {company.social.linkedin && <a href={company.social.linkedin} target="_blank" rel="noopener" className="footer-social-link" aria-label="LinkedIn">in</a>}
                {company.social.youtube  && <a href={company.social.youtube}  target="_blank" rel="noopener" className="footer-social-link" aria-label="YouTube">▶</a>}
                {company.social.facebook && <a href={company.social.facebook} target="_blank" rel="noopener" className="footer-social-link" aria-label="Facebook">f</a>}
              </div>
            )}
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {year} {company.name}. All rights reserved.</span>
          <span className="footer-legal-links">
            <LogoutButton className="logout-footer" />
            Privacy policy · Terms of use · <a href="/sitemap.xml">Sitemap</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
