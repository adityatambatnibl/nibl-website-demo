import Link from 'next/link';

// Wording from nrbindustrialbearings.com
export default function CtaBand({ title = 'Find our distributor', text = '', button = 'Click Here', href = '/distributor/' }) {
  return (
    <div className="cta-band"><div className="wrap">
      <div><h2>{title}</h2>{text && <p>{text}</p>}</div>
      <Link className="btn light" href={href}>{button}</Link>
    </div></div>
  );
}
