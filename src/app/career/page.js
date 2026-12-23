import CareerForm from '@/components/CareerForm';

// Wording from nrbindustrialbearings.com/career.html
export const metadata = { title: 'Career', description: 'Working at NIBL is more than just a job.' };

export default function CareerPage() {
  return (
    <section className="page-top"><div className="wrap career-grid">
      <div>
        <h1 className="t">EXPERIENCE A BETTER CAREER WITH US</h1>
        <p className="lead">NRB Industrial Bearings Limited is a growing business. We are a dynamic and innovative company in India with global aspirations. Whether your interest is technical, commercial, design, project management, asset management or in group functions, we can help you grow.</p>
        <div className="career-points">
          <h3>WHY WORK WITH US</h3>
          <p>Working at NIBL is more than just a job. Built on strong ethics, team work, communication, openness, integrity and a strong customer focus, we welcome people who are motivated, self-driven and want to find the next big idea.</p>
          <h3>HELPING YOU GROW</h3>
          <p>At NIBL, we believe that we grow if our people grow. We don’t just offer a job, we offer a career. We offer challenges. We believe each idea takes us to our goal; it helps us move the wheels of the manufacturing industry.</p>
        </div>
      </div>
      <CareerForm />
    </div></section>
  );
}
