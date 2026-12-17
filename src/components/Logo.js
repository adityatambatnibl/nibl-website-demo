import Link from 'next/link';

// TODO: replace with the official NIBL logo (put logo.svg in /public and use <img>)
export default function Logo({ dark = false }) {
  return (
    <div className={`brand-lockup ${dark ? 'brand-lockup-dark' : ''}`}>
      <Link className="logo" href="/" aria-label="NRB Industrial Bearings home">
        <img
          src="/images/reference/logo.jpg"
          alt="NRB Industrial Bearings"
          style={{ height: dark ? 52 : 77, width: 'auto', objectFit: 'contain' }}
        />
      </Link>
      {!dark && (
        <div className="top-logos">
          <a href="https://nibc.in/" aria-label="NIBC"><img src="/images/reference/nibc-logo.png" alt="NIBC" /></a>
          <a href="https://niblkortaballscrews.in/" aria-label="NIBL Korta"><img src="/images/reference/nibl-korta-logo.jpg" alt="NIBL Korta" /></a>
        </div>
      )}
    </div>
  );
}
