'use client';
import { useSearchParams } from 'next/navigation';
import { useState } from 'react';
import { industries } from '@/data/industries';
import { company } from '@/data/company';
import { sendForm } from '@/lib/sendForm';

const TYPES = ['Quote for bearings', 'Custom / OEM development', 'Technical support', 'Failure analysis', 'Become a distributor', 'Supplier registration', 'Careers'];

export default function RfqForm() {
  const params = useSearchParams();
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const initialType = TYPES.includes(params.get('type')) ? params.get('type') : TYPES[0];

  async function onSubmit(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target).entries());
    const form = e.target;
    setStatus('sending');
    const r = await sendForm(data, `Website enquiry: ${data.Purpose}`);
    if (r === 'sent') form.reset();
    setStatus(r === 'mailto' ? 'idle' : r);
  }

  if (status === 'sent') {
    return <div className="okbox" style={{ display: 'block' }}><b>Thank you, your enquiry has been sent.</b><p style={{ marginTop: 6 }}>Our sales team will contact you shortly.</p></div>;
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <div><label htmlFor="f-name">Name *</label><input id="f-name" name="Name" required autoComplete="name" /></div>
      <div><label htmlFor="f-co">Company *</label><input id="f-co" name="Company" required autoComplete="organization" /></div>
      <div><label htmlFor="f-email">Email *</label><input id="f-email" name="Email" type="email" required autoComplete="email" /></div>
      <div><label htmlFor="f-phone">Phone</label><input id="f-phone" name="Phone" autoComplete="tel" /></div>
      <div><label htmlFor="f-type">Enquiry type</label>
        <select id="f-type" name="Purpose" defaultValue={initialType}>{TYPES.map((t) => <option key={t}>{t}</option>)}</select></div>
      <div><label htmlFor="f-ind">Industry</label>
        <select id="f-ind" name="Industry" defaultValue=""><option value="">Select</option>{industries.map((i) => <option key={i.slug}>{i.name}</option>)}</select></div>
      <div><label htmlFor="f-part">Part number / series</label><input id="f-part" name="Part" defaultValue={params.get('product') || ''} placeholder="e.g. 6205-2RS, NU 2210" /></div>
      <div><label htmlFor="f-qty">Annual quantity</label><input id="f-qty" name="Quantity" placeholder="e.g. 5,000 pcs" /></div>
      <div className="full"><label htmlFor="f-det">Application details</label><textarea id="f-det" name="Details" rows={4} placeholder="Machine, load, speed, operating temperature, current bearing brand" /></div>
      <input type="text" name="_hp" tabIndex={-1} autoComplete="off" style={{ display: 'none' }} aria-hidden="true" />
      <div className="full">
        <button className="btn" type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Send enquiry'}</button>
        {status === 'error' && <p className="form-error">Sorry, that didn&apos;t go through. Please email {company.email}.</p>}
      </div>
    </form>
  );
}
