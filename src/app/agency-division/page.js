import Link from 'next/link';

export const metadata = {
  title: 'Agency Division',
  description: 'Agency Division partner products and industrial solutions from IBC Wälzlager and Nadella.',
};

export default function AgencyDivisionPage() {
  return (
    <section className="page-top"><div className="wrap">
      <p className="eyebrow">Partner brands</p>
      <h1 className="t">Agency Division</h1>
      <p className="lead agency-lead">NIBL has partnered with reputed global manufacturers to supply customers with a comprehensive range of bearings and linear motion solutions.</p>
      <div className="agency-grid">
        <article className="agency-card">
          <div className="agency-mark" aria-hidden="true"><strong>IBC</strong><span>Wälzlager GmbH · Germany</span></div>
          <h2>IBC WÄLZLAGER GMBH Super Precision Bearings</h2>
          <p>Precision rolling bearings and linear motion bearings developed for demanding machine tool and industrial applications.</p>
          <ul><li>Spindle and super-precision bearings</li><li>Angular contact and cylindrical roller bearings</li><li>High-precision locknuts and bearing units</li><li>Linear technology and ATCoat coating</li></ul>
          <Link className="read-more" href="/contact/?type=IBC%20agency%20division">Enquire about IBC products →</Link>
        </article>
        <article className="agency-card">
          <div className="agency-mark agency-mark--alt" aria-hidden="true"><strong>Nadella</strong><span>Linear guides &amp; motion</span></div>
          <h2>Nadella Linear Guides</h2>
          <p>Linear guide rails and rollers for light and heavy loads, high speed and low-noise operation in aggressive environments.</p>
          <ul><li>Curved and straight linear guide rails</li><li>Guide rollers for ball, needle and tapered bearings</li><li>Stainless-steel and aluminium configurations</li><li>Gear-belt-driven linear modules and telescopic rails</li></ul>
          <Link className="read-more" href="/contact/?type=Nadella%20agency%20division">Enquire about Nadella products →</Link>
        </article>
      </div>
    </div></section>
  );
}
