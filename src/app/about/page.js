import Verify from '@/components/Verify';
import CtaBand from '@/components/CtaBand';
import { locations, certifications, company } from '@/data/company';
import { products } from '@/data/products';
import { industries } from '@/data/industries';

export const metadata = {
  title: 'About NIBL: Plants, R&D and Certifications',
  description: 'NRB Industrial Bearings Limited: industrial bearing manufacturer headquartered in Mumbai with a manufacturing and R&D centre in Shendra, Chhatrapati Sambhajinagar.',
};

export default function AboutPage() {
  return (
    <>
      <section className="page-top"><div className="wrap split">
        <div>
          <div className="eyebrow">About NIBL</div>
          <h1 className="t" style={{ fontSize: 'clamp(28px,3.4vw,40px)' }}>Industrial bearing specialists, headquartered in Mumbai</h1>
          <p className="lead" style={{ marginBottom: 16 }}>{company.name} makes a wide range of bearings for the industrial market in India and overseas.</p>
          <p style={{ color: 'var(--ink2)', marginBottom: 16 }}>Our manufacturing and R&amp;D centre in Shendra, Chhatrapati Sambhajinagar (Aurangabad), develops custom bearing solutions that help customers improve the uptime, efficiency and reliability of their equipment while keeping operating costs low.</p>
          <p style={{ color: 'var(--ink2)' }}>With a wide distribution network and on-site engineering support, NIBL gives customers an edge in competitive markets.</p>
        </div>
        <Verify as="div" className="timeline">
          <div><b>{company.founded.heritage}</b><br /><span style={{ color: 'var(--ink2)' }}>Start of the NRB group&apos;s bearing heritage</span></div>
          <div><b>{company.founded.company}</b><br /><span style={{ color: 'var(--ink2)' }}>NRB Industrial Bearings Limited established</span></div>
          <div><b>Shendra plant</b><br /><span style={{ color: 'var(--ink2)' }}>Manufacturing and R&amp;D centre commissioned</span></div>
          <div><b>Today</b><br /><span style={{ color: 'var(--ink2)' }}>{products.length} product families across {industries.length}+ industries</span></div>
        </Verify>
      </div></section>

      <section className="bg"><div className="wrap">
        <div className="eyebrow">Manufacturing</div><h2 className="t" style={{ marginBottom: 28 }}>Plants &amp; offices</h2>
        <div className="grid g3">
          {locations.map((l) => (
            <div className="plant" key={l.name}>
              <div className="tag" style={{ marginBottom: 10 }}>{l.type}</div>
              <h4>{l.name}</h4>
              {l.verify ? <Verify as="p">{l.address}</Verify> : <p>{l.address}</p>}
              <p style={{ marginTop: 8 }}>Tel: {l.phone}</p>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 48 }}>
          <div className="eyebrow">Certifications</div>
          <Verify as="div" className="certs">
            {certifications.map((c) => {
              const inner = <><b>{c.code}</b><span>{c.label}</span></>;
              return c.pdf
                ? <a className="cert" key={c.code} href={c.pdf} target="_blank" rel="noopener" style={{ textDecoration: 'none' }}>{inner}</a>
                : <div className="cert" key={c.code}>{inner}</div>;
            })}
          </Verify>
        </div>
      </div></section>
      <CtaBand />
    </>
  );
}
