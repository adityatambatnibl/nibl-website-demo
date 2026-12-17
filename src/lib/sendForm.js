import { company } from '@/data/company';

/** Sends a website form to the sales inbox through Web3Forms.
 *  Returns 'sent', 'error', or 'mailto' (no key set: email app opened). */
export async function sendForm(data, subject) {
  if (data._hp) return 'sent'; // spam bot filled the hidden field: pretend success
  delete data._hp;
  const key = process.env.NEXT_PUBLIC_WEB3FORMS_KEY || company.formKey;

  if (!key) {
    const body = Object.entries(data).filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join('\n');
    window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    return 'mailto';
  }
  try {
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ access_key: key, subject, from_name: 'NIBL website', replyto: data.Email, ...data }),
    });
    const json = await res.json().catch(() => ({}));
    return res.ok && json.success !== false ? 'sent' : 'error';
  } catch {
    return 'error';
  }
}
