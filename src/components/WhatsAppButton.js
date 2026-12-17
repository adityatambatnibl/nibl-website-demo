import { company } from '@/data/company';

export default function WhatsAppButton() {
  if (!company.whatsapp) return null; // set company.whatsapp to show
  const text = encodeURIComponent('Hello NIBL, I would like a quote for bearings.');
  return (
    <a className="wa" href={`https://wa.me/${company.whatsapp}?text=${text}`} target="_blank" rel="noopener noreferrer">
      💬 WhatsApp sales
    </a>
  );
}
