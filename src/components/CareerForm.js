'use client';
import { useState } from 'react';
import { company } from '@/data/company';
import { sendForm } from '@/lib/sendForm';

export default function CareerForm() {
  const [status, setStatus] = useState('idle');

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.target;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus('sending');
    const r = await sendForm(data, `Job application: ${data.Name}`);
    if (r === 'sent') form.reset();
    setStatus(r === 'mailto' ? 'idle' : r);
  }

  if (status === 'sent') {
    return <div className="career-form"><div className="okbox" style={{ display: 'block', marginTop: 0 }}><b>Thank you, your application has been sent.</b><p style={{ marginTop: 6 }}>Our HR team will contact you if your profile matches an opening. You can also email your CV to {company.email}.</p></div></div>;
  }

  return (
    <form className="career-form" onSubmit={onSubmit}>
      <h2>FILL IN THE FORM TO APPLY</h2>
      <label>Your name<input name="Name" required autoComplete="name" /></label>
      <label>Your email<input name="Email" type="email" required autoComplete="email" /></label>
      <label>Your number<input name="Phone" required autoComplete="tel" /></label>
      <label>Your address<input name="Address" autoComplete="street-address" /></label>
      <label>Your message<textarea name="Message" rows="5" placeholder="Position applied for, experience, qualification" /></label>
      <input type="text" name="_hp" tabIndex={-1} autoComplete="off" style={{ display: 'none' }} aria-hidden="true" />
      <button className="btn" type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Submit application'}</button>
      {status === 'error' && <p className="form-error">Sorry, that didn&apos;t go through. Please email your CV to {company.email}.</p>}
    </form>
  );
}
