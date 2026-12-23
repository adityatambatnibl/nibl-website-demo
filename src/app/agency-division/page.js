import Link from 'next/link';
import { publicFileExists } from '@/lib/fileExists';

const IBC_IMG = '/images/reference/IBC_Walzlager_gmbh.jpg';
const NADELLA_IMG = '/images/reference/Nadella_linear.jpg';

export const metadata = {
  title: 'Agency Division',
  description: 'NIBL has partnered with reputed global manufacturers to supply its customers with a gamut of bearings.',
};

export default function AgencyDivisionPage() {
  return (
    <section className="page-top"><div className="wrap">
      <h1 className="t">Agency Division</h1>
      <p className="lead agency-lead">NIBL has partnered with reputed global manufacturers to supply its customers with a gamut of bearings. We work in close collaboration with companies who have built up decades of experience in their field to provide our customers with reliable solutions from one source.</p>
      <div className="agency-grid">
        <article className="agency-card">
          {publicFileExists(IBC_IMG) ? <img src={IBC_IMG} alt="IBC WÄLZLAGER GMBH Super Precision Bearings" /> : <div className="agency-mark" aria-hidden="true"><strong>IBC</strong><span>Wälzlager GmbH · Germany</span></div>}
          <h2>IBC WÄLZLAGER GMBH Super Precision Bearings</h2>
          <Link className="read-more" href="/contact/?product=IBC%20W%C3%84LZLAGER%20GMBH%20Super%20Precision%20Bearings">Enquire Now →</Link>
        </article>
        <article className="agency-card">
          {publicFileExists(NADELLA_IMG) ? <img src={NADELLA_IMG} alt="Nadella linear guides" /> : <div className="agency-mark agency-mark--alt" aria-hidden="true"><strong>Nadella</strong><span>Linear guides &amp; motion</span></div>}
          <h2>Nadella Linear Guides</h2>
          <Link className="read-more" href="/contact/?product=Nadella%20Linear%20Guides">Enquire Now →</Link>
        </article>
      </div>
    </div></section>
  );
}
