import Link from 'next/link';
import CtaBand from '@/components/CtaBand';
import { solutions, solutionImage } from '@/data/solutions';

export const metadata = {
  title: 'Industrial Solutions',
  description: 'NIBL’s bearings are used in a range of applications across different industries.',
};

export default function IndustrialSolutionsPage() {
  return (
    <>
      <section className="page-top"><div className="wrap">
        <h1 className="t">Industrial Solutions</h1>
        <p className="lead agency-lead">NIBL’s bearings are used in a range of applications across different industries. From heavy duty applications such as mining and steel to light applications like food &amp; beverage, our bearings help manufacturers increase uptime and keep maintenance costs low.</p>
        <div className="solutions-grid">
          {solutions.map((s) => {
            const img = solutionImage(s);
            return (
              <Link className={`solution-card ${img ? '' : 'noimg'}`} href={`/industrial-solutions/${s.slug}/`} key={s.slug}>
                {img && <img src={img} alt={s.name} loading="lazy" />}
                <h2>{s.name}</h2>
                <span>Read More →</span>
              </Link>
            );
          })}
        </div>
      </div></section>
      <CtaBand />
    </>
  );
}
