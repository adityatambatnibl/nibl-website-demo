import InvestorTabs from '@/components/InvestorTabs';
import Verify from '@/components/Verify';
import { investorContact } from '@/data/investors';

export const metadata = {
  title: 'Investors',
  description: 'NRB Industrial Bearings Limited investor information: financial results, annual reports, shareholding pattern, governance, policies and stock exchange filings.',
};

export default function InvestorsPage() {
  return (
    <section className="page-top"><div className="wrap">
      <div className="eyebrow">Investor relations</div>
      <h1 className="t" style={{ fontSize: 'clamp(28px,3.4vw,40px)' }}>Investors</h1>
      <p className="lead" style={{ marginBottom: 36 }}>Disclosures under Regulation 46 of SEBI (LODR) Regulations, 2015. Documents are listed newest first.</p>
      <InvestorTabs />
      <div className="plant" style={{ marginTop: 24 }}>
        <h4>Investor grievances</h4>
        <Verify as="p">{investorContact.officer}{investorContact.email ? ` · ${investorContact.email}` : ' · email to be added'}{investorContact.rta ? ` · RTA: ${investorContact.rta}` : ' · RTA details to be added'}</Verify>
      </div>
    </div></section>
  );
}
