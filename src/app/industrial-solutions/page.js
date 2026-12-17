import Link from 'next/link';
import CtaBand from '@/components/CtaBand';
import { solutions, solutionImage } from '@/data/solutions';

export const metadata = {
  title: 'Industrial Solutions',
  description: 'Choose your application to see the NIBL bearings recommended for it: textile, renewable, paper & pulp, oil & gas, power, mining, material handling, metals, medical, transmission, machine tool, electrical, food & beverage, automation and fluid machinery.',
};

export default function IndustrialSolutionsPage() {
  return (
    <>
      <section className="page-top"><div className="wrap">
        <p className="eyebrow">Industries</p>
        <h1 className="t">Industrial Solutions</h1>
        <p className="lead agency-lead">NIBL bearings support heavy-duty mining and steel applications as well as light-duty food and beverage equipment, helping manufacturers increase uptime and lower maintenance costs. Select your application to see the bearings we recommend for it.</p>
        <div className="solutions-grid">
          {solutions.map((s) => {
            const img = solutionImage(s);
            return (
              <Link className={`solution-card ${img ? '' : 'noimg'}`} href={`/industrial-solutions/${s.slug}/`} key={s.slug}>
                {img && <img src={img} alt={s.name} loading="lazy" />}
                <h2>{s.name}</h2>
                <span>View recommended bearings →</span>
              </Link>
            );
          })}
        </div>
      </div></section>
      <CtaBand title="Don't see your application?" text="Tell us about your machine. We'll recommend a bearing or develop one for it." />
    </>
  );
}
