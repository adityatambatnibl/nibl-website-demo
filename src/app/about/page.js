import CtaBand from '@/components/CtaBand';
import { locations, certifications } from '@/data/company';

// All wording on this page is taken from nrbindustrialbearings.com/about.html
export const metadata = {
  title: 'About Us',
  description: 'NRB Industrial Bearings Limited, headquartered in Fort, Mumbai, is a prominent manufacturer in India, specialising in a comprehensive range of ball and roller bearings.',
};

export default function AboutPage() {
  return (
    <>
      <section className="page-top"><div className="wrap about-live">
        <div className="eyebrow">About Us</div>
        <h1 className="t" style={{ fontSize: 'clamp(28px,3.4vw,40px)', marginBottom: 20 }}>NRB Industrial Bearings Limited</h1>
        <p className="lead" style={{ marginBottom: 16 }}>NRB Industrial Bearings Limited, headquartered in Fort, Mumbai, is a prominent manufacturer in India, specialising in a comprehensive range of ball and roller bearings designed primarily for the industrial sector in both domestic and international markets. Established in October 2012, NIBL has solidified its presence as a leading provider in the field.</p>
        <p style={{ color: 'var(--ink2)', marginBottom: 16 }}>NIBL&apos;s industrial bearings find application across a diverse spectrum of industries, including but not limited to machine tools, textiles, industrial gearboxes, cranes and conveyors, cement production, mining and minerals, fluid machinery (such as pumps, fans, and blowers), harvesters, metals, process industries (including fertiliser, sugar, paper, and pulp), bottling, canning, packaging, medical equipment (such as X-ray and imaging machines), industrial electrical components (including electric motors and circuit breakers), and industrial automation.</p>
        <p style={{ color: 'var(--ink2)', marginBottom: 16 }}>NIBL operates from its state-of-the-art manufacturing and Research and Development (R&amp;D) Center in Shendra, Chhatrapati Sambhaji Nagar, demonstrating specialised engineering expertise. Since its inception, NIBL has consistently invested significant efforts in enhancing its products and processes to align with international standards of quality and safety. These efforts have been validated by reputable external agencies, resulting in certifications that include IATF 16949, ISO 9001-2015, ISO 10002-2018, ISO 14001-2015, ISO 26000-2010, ISO 45001-2018, and ISO 50001-2018. Furthermore, our in-house NIBL R&amp;D Center is registered with the Department of Scientific &amp; Industrial Research, Government of India. In recognition of our commitment to excellence, we were honoured with the prestigious JIPM Award for TPM Excellence in Category &apos;A&apos; in 2022.</p>
        <p style={{ color: 'var(--ink2)' }}>At NIBL, our dedication lies in developing tailor-made solutions that empower our clients to optimize equipment uptime, enhance efficiency, and bolster reliability while keeping operational costs at a minimum. We achieve this through a dedicated sales force, application engineering, an extensive distribution network, and comprehensive industry engineering support, providing our customers with a competitive advantage in today&apos;s challenging market environment.</p>
      </div></section>

      <section className="bg"><div className="wrap">
        <h2 className="t" style={{ marginBottom: 28 }}>Contact</h2>
        <div className="grid g3">
          {locations.map((l) => (
            <div className="plant" key={l.type}>
              <div className="tag" style={{ marginBottom: 10 }}>{l.type}</div>
              <h4>{l.name}</h4>
              <p>{l.address}</p>
              {l.phone && <p style={{ marginTop: 8 }}>Tel: {l.phone}</p>}
            </div>
          ))}
        </div>
        <div style={{ marginTop: 48 }}>
          <div className="eyebrow">Certifications</div>
          <div className="certs">
            {certifications.map((c) => (
              c.pdf
                ? <a className="cert" key={c.code} href={c.pdf} target="_blank" rel="noopener" style={{ textDecoration: 'none' }}><b>{c.code}</b></a>
                : <div className="cert" key={c.code}><b>{c.code}</b></div>
            ))}
          </div>
        </div>
      </div></section>
      <CtaBand />
    </>
  );
}
