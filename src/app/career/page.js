import CareerForm from '@/components/CareerForm';

export const metadata = { title: 'Careers', description: 'Build a career with NRB Industrial Bearings Limited.' };

export default function CareerPage() {
  return (
    <section className="page-top"><div className="wrap career-grid">
      <div>
        <p className="eyebrow">Careers</p>
        <h1 className="t">Experience a better career with us</h1>
        <p className="lead">Working at NIBL means more than a job. We welcome motivated, self-driven people who value teamwork, integrity, openness and customer focus.</p>
        <div className="career-points"><h3>WHY WORK WITH US</h3><p>Built on strong ethics and customer focus, NIBL provides opportunities across technical, commercial, design, project management, asset management and group functions.</p><h3>HELPING YOU GROW</h3><p>We offer a career, challenges and room for each idea to contribute to the success of our manufacturing industry.</p></div>
      </div>
      <CareerForm />
    </div></section>
  );
}
