import Link from 'next/link';
import CtaBand from '@/components/CtaBand';
import { certifications, company, CATALOGUE_PDF } from '@/data/company';
import { publicFileExists } from '@/lib/fileExists';

export const metadata = {
  title: 'Catalogue & Downloads',
  description: 'Download the NIBL dimensional catalogue, product portfolio brochure and quality certificates.',
};

const downloads = [
  {
    title: 'NIBL Dimensional Catalogue',
    description: 'Complete dimensional data for all NIBL bearing families: bore, OD, width, load ratings and designation suffixes.',
    href: CATALOGUE_PDF,
    type: 'PDF',
    label: 'Download Catalogue',
  },
  {
    title: 'NIBL Product Profile 2026',
    description: 'Overview of NIBL\'s bearing range, manufacturing capabilities, certifications and application areas.',
    href: '/certificates/NIBL-Product-Profile-2026.pdf',
    type: 'PDF',
    label: 'Download Portfolio',
  },
];

const certDownloads = [
  {
    title: 'DSIR R&D Recognition Certificate',
    description: 'Recognition of In-House R&D Unit by the Department of Scientific and Industrial Research, Government of India (2023–2026).',
    href: '/certificates/DSIR-RENEWAL-Certificate-2023-2026-1.pdf',
  },
  {
    title: 'Patent: Integrated Needle Bearing Assembly',
    description: 'Patent granted by the Government of India\'s Patent Office for an integrated needle bearing assembly.',
    href: '/certificates/Patent-2019-An-Integrated-Needle-Bearing-Assembly.pdf',
  },
  {
    title: 'Patent: Idler Roller for Jute Slip Draft Spinning Frame',
    description: 'Patent granted by the Government of India\'s Patent Office for an idler roller for a jute slip draft spinning frame.',
    href: '/certificates/Patent-2020-An-Idler-Roller-for-a-Jute-Slip-Draft-Spinning-Frame.pdf',
  },
];

export default function DownloadsPage() {
  return (
    <>
      <section className="page-top">
        <div className="wrap">
          <p className="eyebrow">Resources</p>
          <h1 className="t">Catalogue &amp; Downloads</h1>
          <p className="lead" style={{ marginBottom: 48 }}>
            All documents are free to download. Part numbers, dimensions and load ratings are as printed in the NIBL dimensional catalogue.
          </p>

          <h2 style={{ fontSize: 20, marginBottom: 20 }}>Catalogues &amp; Brochures</h2>
          <div className="dl-grid">
            {downloads.map((d) => (
              <div key={d.href} className="dl-card">
                <div className="dl-card-body">
                  <span className="dl-type">{d.type}</span>
                  <h3 className="dl-title">{d.title}</h3>
                  <p className="dl-desc">{d.description}</p>
                </div>
                <a href={d.href} target="_blank" rel="noopener" className="btn dl-btn">
                  {d.label} ↗
                </a>
              </div>
            ))}
          </div>

          <h2 style={{ fontSize: 20, margin: '52px 0 20px' }}>Quality Certifications</h2>
          <div className="dl-cert-grid">
            {certifications.map((c) => (
              <div key={c.code} className="dl-cert-card">
                <strong className="dl-cert-code">{c.code}</strong>
                <span className="dl-cert-label">{c.label}</span>
                {c.pdf
                  ? <a href={c.pdf} target="_blank" rel="noopener" className="dl-cert-dl">Download ↗</a>
                  : <span className="dl-cert-soon">Certificate available on request</span>
                }
              </div>
            ))}
          </div>

          <h2 style={{ fontSize: 20, margin: '52px 0 20px' }}>R&amp;D &amp; Patents</h2>
          <div className="dl-grid">
            {certDownloads.map((d) => (
              <div key={d.href} className="dl-card">
                <div className="dl-card-body">
                  <span className="dl-type">PDF</span>
                  <h3 className="dl-title">{d.title}</h3>
                  <p className="dl-desc">{d.description}</p>
                </div>
                {publicFileExists(d.href)
                  ? <a href={d.href} target="_blank" rel="noopener" className="btn dl-btn">Download ↗</a>
                  : <Link href={`/contact/?type=${encodeURIComponent(d.title)}`} className="btn ghost dl-btn">Request a copy</Link>}
              </div>
            ))}
          </div>
        </div>
      </section>
      <CtaBand title="Need a document that isn't listed here?" text="Contact us and we'll send it directly." />
    </>
  );
}
