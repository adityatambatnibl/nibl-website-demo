import CtaBand from '@/components/CtaBand';
import { publicFileExists } from '@/lib/fileExists';

export const metadata = {
  title: 'R&D',
  description: 'NIBL’S R&D CENTER: DRIVING INNOVATION IN BEARING TECHNOLOGY',
};

export default function SupportPage() {
  return (
    <>
      <section className="page-top rd-page"><div className="wrap">
        <div className="rd-grid">
          <div className="rd-text">
            <h1>NIBL’S R&amp;D CENTER: DRIVING INNOVATION IN BEARING TECHNOLOGY</h1>
            <p>Our state-of-the-art in-house R&amp;D center is a hub of innovation in bearing technology, committed to enhancing the performance, reliability, and efficiency of our products. Our expert engineers and researchers utilise advanced tools and methodologies to explore new frontiers in the field.</p>
            <p>From precision engineering to the adoption of new technologies, our R&amp;D initiatives are geared towards delivering solutions that meet the evolving needs of industries worldwide. Our commitment to excellence and continuous improvement ensures that we remain a global leader in bearing manufacturing.</p>

            <div className="rd-disciplines">
              <div className="rd-disciplines-row">
                <div className="rd-number">01</div>
                <div><h4>PRODUCT ENGINEERING:</h4><p>Design, develop, and optimise products for peak performance across various applications, incorporating value engineering to maintain competitiveness.</p></div>
              </div>
              <div className="rd-disciplines-row">
                <div className="rd-number">02</div>
                <div><h4>PRODUCTION ENGINEERING:</h4><p>Design and develop tooling and fixtures, as well as refine and improve manufacturing processes to enhance efficiency.</p></div>
              </div>
              <div className="rd-disciplines-row">
                <div className="rd-number">03</div>
                <div><h4>RELIABILITY AND TESTING ENGINEERING:</h4><p>Conduct product verification and validation, along with reliability and durability analysis to ensure the highest standards of quality.</p></div>
              </div>
              <div className="rd-disciplines-row">
                <div className="rd-number">04</div>
                <div><h4>TRIBOLOGY:</h4><p>Engage in mechanical testing, lubricant studies, and product sealing investigations to advance our understanding of friction, wear, and lubrication.</p></div>
              </div>
            </div>
          </div>

          <div className="rd-image">
            <img src="/images/reference/randd.avif" alt="NIBL’S R&D CENTER" />
          </div>
        </div>

        <p className="rd-footer">Our R&amp;D centre is recognized by the Department of Scientific and Industrial Research (DSIR), Government of India, and is equipped with life testing facilities, as well as metrology, chemical, and metallurgy labs. This facility is designed to absorb and develop technology, providing tailored bearing solutions for our customers. We also utilize advanced design and application engineering software to simulate real-world conditions, optimize designs, and accelerate the development of high-performance bearings.</p>
        <p className="rd-footer">NIBL has been granted two patents by the Government of India&apos;s Patent Office for innovations in bearing technology: &apos;An Integrated Needle Bearing Assembly&apos; and &apos;An Idler Roller for a Jute Slip Draft Spinning Frame.&apos; These patented technologies, coupled with our software-driven research approach, enable us to deliver superior bearing solutions that set new industry benchmarks.</p>
        <p className="rd-footer">Join us in exploring the future of bearings, where innovation drives unparalleled performance.</p>
      </div></section>

      <section className="rd-certificates">
        <div className="wrap">
          <h2>OUR CERTIFICATES</h2>
          <div className="certificates-grid">
            <div className="certificate-card">
              <img src="/images/reference/certificate-1.png" alt="Recognition of In-House R&D Unit – DSIR" />
              <h4>Recognition of In-House R&amp;D Unit – DSIR</h4>
              {publicFileExists("/certificates/DSIR-RENEWAL-Certificate-2023-2026-1.pdf") ? <a className="download-btn" href="/certificates/DSIR-RENEWAL-Certificate-2023-2026-1.pdf" target="_blank" rel="noopener">DOWNLOAD NOW</a> : <a className="download-btn" href="https://nrbindustrialbearings.com/pdf/DSIR-RENEWAL-Certificate-2023-2026-1.pdf" target="_blank" rel="noopener">DOWNLOAD NOW</a>}
            </div>
            <div className="certificate-card">
              <img src="/images/reference/patent-1.png" alt="Patent 1 – An Integrated Needle Bearing Assembly" />
              <h4>Patent 1 – An Integrated Needle Bearing Assembly</h4>
              {publicFileExists("/certificates/Patent-2019-An-Integrated-Needle-Bearing-Assembly.pdf") ? <a className="download-btn" href="/certificates/Patent-2019-An-Integrated-Needle-Bearing-Assembly.pdf" target="_blank" rel="noopener">DOWNLOAD NOW</a> : <a className="download-btn" href="https://nrbindustrialbearings.com/pdf/Patent-2019-An-Integrated-Needle-Bearing-Assembly.pdf" target="_blank" rel="noopener">DOWNLOAD NOW</a>}
            </div>
            <div className="certificate-card">
              <img src="/images/reference/patent-2.png" alt="Patent 2 – An Idler Roller for a Jute Slip Draft Spinning Frame" />
              <h4>Patent 2 – An Idler Roller for a Jute Slip Draft Spinning Frame</h4>
              {publicFileExists("/certificates/Patent-2020-An-Idler-Roller-for-a-Jute-Slip-Draft-Spinning-Frame.pdf") ? <a className="download-btn" href="/certificates/Patent-2020-An-Idler-Roller-for-a-Jute-Slip-Draft-Spinning-Frame.pdf" target="_blank" rel="noopener">DOWNLOAD NOW</a> : <a className="download-btn" href="https://nrbindustrialbearings.com/pdf/Patent-2020-An-Idler-Roller-for-a-Jute-Slip-Draft-Spinning-Frame.pdf" target="_blank" rel="noopener">DOWNLOAD NOW</a>}
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
