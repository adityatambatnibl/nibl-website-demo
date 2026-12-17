import Link from 'next/link';

export const metadata = { title: 'Media & Events', description: 'NRB Industrial Bearings exhibitions, celebrations and industry events.' };

const events = [
  { title: 'IMTEX 2025', date: 'January 23–29, 2025', place: 'Bangalore International Exhibition Centre', image: '/images/reference/home_1.jpg', text: 'A strong presence at IMTEX 2025 with over 150 prospective customer interactions, new industry connections and a 20 sqm engineered display.' },
  { title: 'BIG 5 Global 2023', date: 'December 4–7, 2023', place: 'Dubai World Trade Center, Dubai', image: '/images/reference/BIG-5-Global-2023-3.webp', text: 'NIBL showcased industrial bearing solutions to 100 prospective customers and strengthened partnerships across the region.' },
  { title: 'ENGIMACH 2023', date: 'December 6–10, 2023', place: 'Helipad Exhibition Centre, Gandhinagar', image: '/images/reference/ea1.jpg', text: 'The 24 sqm stall welcomed 220 prospective customers and presented deep groove, cylindrical, spherical and tapered bearing solutions.' },
  { title: 'DMTX 2023', date: 'August 24–27, 2023', place: 'Pragati Maidan, New Delhi', image: '/images/reference/ea6.jpg', text: 'The NIBL Group displayed industrial bearing and precision linear motion solutions at IMTMA’s DMTX event.' },
  { title: 'IMTEX 2023', date: 'January 19–25, 2023', place: 'BIEC, Bangalore', image: '/images/reference/IMTEX-2023-slider-1.jpg', text: 'NIBL Group showcased machine tool, automation and industrial bearing solutions and participated in technical sessions.' },
];

export default function MediaPage() {
  return (
    <section className="page-top media-page"><div className="wrap">
      <p className="eyebrow">News &amp; media</p>
      <h1 className="t">Media &amp; Events</h1>
      <p className="lead">Exhibitions, industry engagements and milestones featuring NIBL.</p>
      <div className="media-list">
        {events.map((event) => (
          <article className="media-card" key={event.title}>
            <img src={event.image} alt={event.title} />
            <div><h2>{event.title}</h2><p className="media-meta">{event.date}<br />{event.place}</p><p>{event.text}</p></div>
          </article>
        ))}
      </div>
      <h2 className="media-subtitle">Team &amp; Celebrations</h2>
      <div className="celebration-grid">
        {[["Women's Day 2025",'women-day-scaled.jpeg'],['Diwali 2024','diwali.jpeg'],["Women's Day 2024",'womensday-2.png'],['Christmas Celebration','chrimas.png'],['CCQC Gold Award','award.png'],['Safety Workshop','workshop-1.png']].map(([title, file]) => (
          <div className="celebration-card" key={title}><img src={`/images/reference/${file}`} alt={title} /><h3>{title}</h3></div>
        ))}
      </div>
      <div className="media-cta"><h2>Find our distributor</h2><Link className="cta-button" href="/distributor/">Click Here</Link></div>
    </div></section>
  );
}
