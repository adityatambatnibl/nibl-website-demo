import Link from 'next/link';
import { publicFileExists } from '@/lib/fileExists';

// Wording from nrbindustrialbearings.com/media.html
export const metadata = { title: 'Media', description: 'NRB Industrial Bearings Limited Makes a Strong Impact at IMTEX 2025' };

const events = [
  {
    "title": "IMTEX 2025",
    "date": "JANUARY 23RD TO JANUARY 29TH, 2025",
    "place": "BANGALORE INTERNATIONAL EXHIBITION CENTRE",
    "image": "/images/reference/home_1.jpg",
    "head": "NRB Industrial Bearings Limited Makes a Strong Impact at IMTEX 2025",
    "text": "NRB Industrial Bearings Limited marked a significant presence at IMTEX 2025, one of the most prestigious manufacturing and engineering exhibitions, held at the Bangalore International Exhibition Centre from January 23rd to January 29th, 2025. With a meticulously designed 20 sqm stall, the company captivated attendees by displaying its latest industrial bearing solutions, attracting a diverse audience of industry professionals, potential clients, and key stakeholders."
  },
  {
    "title": "BIG 5 Global 2023",
    "date": "04th to 07th DECEMBER 2023",
    "place": "DUBAI WORLD TRADE CENTER, DUBAI",
    "image": "/images/reference/BIG-5-Global-2023-3.webp",
    "head": "NRB Industrial Bearings Limited Shines at BIG 5 Global 2023 Exhibition in Dubai",
    "text": "In a testament to its commitment to innovation and excellence in the industrial sector, NRB Industrial Bearings Limited made a noteworthy appearance at the BIG 5 Global 2023 exhibition held in Dubai from December 4th to December 7th, 2023. With a strategically designed 15 sqm stall, the company left a lasting impression on attendees, attracting 100 prospective customers and receiving positive feedback that underscored the success of their participation."
  },
  {
    "title": "ENGIMACH 2023",
    "date": "06th to 10th DECEMBER 2023",
    "place": "HELIPAD EXHIBITION CENTRE, GANDHINAGAR",
    "image": "/images/reference/ea1.jpg",
    "head": "NRB INDUSTRIAL BEARINGS LIMITED participated in the ENGIMACH 2023 Exhibition",
    "text": "NRB INDUSTRIAL BEARINGS LIMITED, a leading player in the industrial bearings market, showcased its cutting-edge products and services at the ENGIMACH 2023 exhibition held from 6th to 10th December 2023. The five-day event, conducted at the prestigious helipad exhibition centre in Gandhinagar, witnessed a substantial footfall of prospective customers at the company's 24 sqm stall."
  },
  {
    "title": "DMTX 2023",
    "date": "24th to 27th August 2023",
    "place": "PRAGATI MAIDAN, NEW DELHI",
    "image": "/images/reference/ea6.jpg",
    "head": "A Remarkable Showcase of NIBL Group’s products at DMTX 2023, Delhi.",
    "text": "The NIBL Group - NRB Industrial Bearings Limited, NRB-IBC Bearings Pvt Ltd & NIBL-Korta Engineering Pvt Ltd, participated in the prestigious DMTX 2023 event organized by the esteemed Indian Machine Tool Manufacturers' Association IMTMA. NIBL Group, a name synonymous with precision and reliability in the industrial bearings sector & in linear motion, displayed their products from August 24th to August 27th, 2023 at Pragati Maidan, Delhi."
  },
  {
    "title": "IMTEX 2023",
    "date": "19th to 25th January 2023",
    "place": "BIEC, Bangalore",
    "image": "/images/reference/IMTEX-2023-slider-1.jpg",
    "head": "",
    "text": "NRB Industrial Group, representing NRB-IBC Bearings Pvt. Ltd., NRB Industrial Bearings Limited and NIBL-Korta Engineering Pvt. Ltd. participated at IMTEX 2023 in BIEC, Bangalore, India. The trade show provided us with an excellent platform to showcase our products and solutions for the machine tool industry, and to engage with customers, partners, and industry experts."
  }
];

const celebrations = [["CELEBRATING WOMEN'S DAY - 2025", "women-day-scaled.jpeg"], ["DIWALI CELEBRATION - 2024", "diwali.jpeg"], ["CELEBRATING WOMEN'S DAY - 2024", "womensday-2.png"], ["CHRISTMAS CELEBRATION", "chrimas.png"], ["Team NIBC won the Gold award For their Kaizen at the CCQC - 2024 Chapter convention", "award.png"], ["Conducted Daily Safety Themed workshops safety Week On March 4 to 11 2024", "workshop-1.png"]];

export default function MediaPage() {
  return (
    <section className="page-top media-page"><div className="wrap">
      <h1 className="t">Media</h1>
      <div className="media-list">
        {events.map((event) => (
          <article className="media-card" key={event.title}>
            <img src={event.image} alt={event.title} />
            <div>
              <h2>{event.title}</h2>
              <p className="media-meta">{event.date}<br />{event.place}</p>
              {event.head && <h3 className="media-head">{event.head}</h3>}
              <p>{event.text}</p>
            </div>
          </article>
        ))}
      </div>
      <div className="celebration-grid" style={{ marginTop: 48 }}>
        {celebrations.filter(([, file]) => publicFileExists(`/images/reference/${file}`)).map(([title, file]) => (
          <div className="celebration-card" key={title}><img src={`/images/reference/${file}`} alt={title} /><h3>{title}</h3></div>
        ))}
      </div>
      <div className="media-cta"><h2>Find our distributor</h2><Link className="cta-button" href="/distributor/">Click Here</Link></div>
    </div></section>
  );
}
