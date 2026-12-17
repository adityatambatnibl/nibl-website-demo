import { Suspense } from 'react';
import Link from 'next/link';
import RfqForm from '@/components/RfqForm';
import Verify from '@/components/Verify';
import { company, locations } from '@/data/company';

export const metadata = {
  title: 'Request a Quote & Contact',
  description: 'Request a quote for NIBL bearings, ask for technical support or become a distributor. Contact our Mumbai office and Shendra plant.',
};

export default function ContactPage() {
  return (
    <section className="page-top"><div className="wrap">
      <div className="eyebrow">Contact &amp; quotes</div>
      <h1 className="t" style={{ fontSize: 'clamp(28px,3.4vw,40px)' }}>Request a quote</h1>
      <Verify as="p" className="lead" style={{ marginBottom: 36 }}>Tell us the part number or application. A sales engineer will reply within one working day.</Verify>
      <div className="split" style={{ alignItems: 'start', gridTemplateColumns: '1.5fr 1fr' }}>
        <div><Suspense fallback={null}><RfqForm /></Suspense></div>
        <div className="side">
          <div><h4>Sales &amp; marketing</h4><p><a href={`mailto:${company.email}`}>{company.email}</a></p><Verify as="p">{company.phone}</Verify></div>
          <div><h4>Plant: Shendra</h4><p>{locations[1].phone}</p></div>
          <div><h4>Find a distributor</h4><p><Link href="/distributor/" style={{ color: '#fff', textDecoration: 'underline' }}>Browse regional distributors →</Link></p></div>
          <div><h4>Office hours</h4><Verify as="p">{company.hours}</Verify></div>
        </div>
      </div>
    </div></section>
  );
}
