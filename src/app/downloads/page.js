import CtaBand from '@/components/CtaBand';
import { certifications, CATALOGUE_PDF } from '@/data/company';
import { publicFileExists } from '@/lib/fileExists';

// Titles as used on nrbindustrialbearings.com (no extra descriptions).
export const metadata = {
  title: 'Downloads',
  description: 'Portfolio Brochure, catalogue and certificates of NRB Industrial Bearings Limited.',
};

const LIVE = 'https://nrbindustrialbearings.com/pdf/';
const docs = [
  { title: 'PORTFOLIO BROCHURE', href: '/certificates/NIBL-Product-Profile-2026.pdf' },
  { title: 'Dimensional Catalogue', href: CATALOGUE_PDF },
  { title: 'Recognition of In-House R&D Unit – DSIR', href: '/certificates/DSIR-RENEWAL-Certificate-2023-2026-1.pdf' },
  { title: 'Patent 1 – An Integrated Needle Bearing Assembly', href: '/certificates/Patent-2019-An-Integrated-Needle-Bearing-Assembly.pdf' },
  { title: 'Patent 2 – An Idler Roller for a Jute Slip Draft Spinning Frame', href: '/certificates/Patent-2020-An-Idler-Roller-for-a-Jute-Slip-Draft-Spinning-Frame.pdf' },
];

export default function DownloadsPage() {
  return (
    <>
      <section className="page-top">
        <div className="wrap">
          <h1 className="t" style={{ marginBottom: 32 }}>Downloads</h1>
          <div className="dl-grid">
            {docs.map((d) => {
              const href = publicFileExists(d.href) ? d.href : LIVE + d.href.split('/').pop();
              return (
                <div key={d.title} className="dl-card">
                  <div className="dl-card-body">
                    <span className="dl-type">PDF</span>
                    <h3 className="dl-title">{d.title}</h3>
                  </div>
                  <a href={href} target="_blank" rel="noopener" className="btn dl-btn">DOWNLOAD NOW</a>
                </div>
              );
            })}
          </div>

          <h2 style={{ fontSize: 20, margin: '52px 0 20px' }}>Certifications</h2>
          <div className="dl-cert-grid">
            {certifications.map((c) => (
              <div key={c.code} className="dl-cert-card">
                <strong className="dl-cert-code">{c.code}</strong>
                {c.pdf && <a href={c.pdf} target="_blank" rel="noopener" className="dl-cert-dl">DOWNLOAD NOW</a>}
              </div>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
