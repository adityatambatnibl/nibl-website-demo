'use client';
import { useSearchParams } from 'next/navigation';
import { useState } from 'react';
import { company } from '@/data/company';
import { sendForm } from '@/lib/sendForm';

// Fields and wording as on nrbindustrialbearings.com/contact.html
export default function RfqForm() {
  const params = useSearchParams();
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.target;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus('sending');
    const r = await sendForm(data, `Website enquiry${data['Product Interested'] ? `: ${data['Product Interested']}` : ''}`);
    if (r === 'sent') form.reset();
    setStatus(r === 'mailto' ? 'idle' : r);
  }

  if (status === 'sent') {
    return <div className="okbox" style={{ display: 'block' }}><b>Thank you, your message has been sent.</b></div>;
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <div><label htmlFor="f-name">Your name*</label><input id="f-name" name="Name" required autoComplete="name" /></div>
      <div><label htmlFor="f-email">Your email*</label><input id="f-email" name="Email" type="email" required autoComplete="email" /></div>
      <div><label htmlFor="f-phone">Your Mobile Number</label><input id="f-phone" name="Mobile" autoComplete="tel" /></div>
      <div><label htmlFor="f-addr">Your Address</label><input id="f-addr" name="Address" autoComplete="street-address" /></div>
      <div className="full"><label htmlFor="f-prod">Product Interested</label><input id="f-prod" name="Product Interested" defaultValue={params.get('product') || ''} /></div>
      <div className="full"><label htmlFor="f-req">Tell Us Your Requirement</label><textarea id="f-req" name="Requirement" rows={4} /></div>
      <input type="text" name="_hp" tabIndex={-1} autoComplete="off" style={{ display: 'none' }} aria-hidden="true" />
      <div className="full">
        <button className="btn" type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'SEND MESSAGE'}</button>
        {status === 'error' && <p className="form-error">Sorry, that didn&apos;t go through. Please email {company.email}.</p>}
      </div>
    </form>
  );
}
