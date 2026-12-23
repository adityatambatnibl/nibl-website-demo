import { Suspense } from 'react';
import RfqForm from '@/components/RfqForm';
import { company, locations } from '@/data/company';

// Wording from nrbindustrialbearings.com/contact.html
export const metadata = {
  title: 'Contact Us',
  description: 'NRB Industrial Bearings Limited, 3rd floor, Metro House, Dhobi Talav, New Marine Lines Junction, Above Metro Cinemas, Mumbai 400020.',
};

export default function ContactPage() {
  const [mumbai, plant, zonal] = locations;
  return (
    <section className="page-top"><div className="wrap">
      <h1 className="t" style={{ fontSize: 'clamp(28px,3.4vw,40px)', marginBottom: 36 }}>WE ARE READY TO HELP YOU</h1>
      <div className="split contact-split">
        <div><Suspense fallback={null}><RfqForm /></Suspense></div>
        <div className="side">
          <div>
            <h4>HEAD OFFICE INFO</h4>
            <p><b>Mumbai Address :</b><br />{mumbai.address}</p>
            <p>Tel : {mumbai.phone}<br />Fax : {company.fax}</p>
            <p>Email : <a href={`mailto:${company.email}`} style={{ color: '#fff' }}>{company.email}</a></p>
          </div>
          <div>
            <h4>PLANT ADDRESS</h4>
            <p>{plant.address}</p>
            <p>Tel : {plant.phone}</p>
          </div>
          <div>
            <h4>ZONAL OFFICE</h4>
            <p><b>Bengaluru Address :</b><br />{zonal.address}</p>
          </div>
        </div>
      </div>
    </div></section>
  );
}
