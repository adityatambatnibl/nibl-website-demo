import Link from 'next/link';

export default function CtaBand({ title = 'Have a part number or a drawing?', text = 'Send it to us. Our sales engineers reply with availability and a quote.' }) {
  return (
    <div className="cta-band"><div className="wrap">
      <div><h2>{title}</h2><p>{text}</p></div>
      <Link className="btn light" href="/contact/">Request a quote</Link>
    </div></div>
  );
}
