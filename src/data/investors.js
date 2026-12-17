// Investor disclosures (SEBI LODR Regulation 46).
// Put PDFs in /public/investors/ and set `file` to '/investors/<name>.pdf'.
// Entries with an empty file show as "Coming soon".
export const investorSections = [
  {
    title: 'Financial results',
    docs: [
      { name: 'Q2 FY2026-27 results', file: '' },
      { name: 'Q1 FY2026-27 results', file: '' },
      { name: 'Q4 FY2025-26 results', file: '' },
    ],
  },
  {
    title: 'Annual reports',
    docs: [
      { name: 'Annual Report 2025-26', file: '' },
      { name: 'Annual Report 2024-25', file: '' },
      { name: 'Annual Report 2023-24', file: '' },
    ],
  },
  {
    title: 'Shareholding pattern',
    docs: [
      { name: 'Quarter ended September 2026', file: '' },
      { name: 'Quarter ended June 2026', file: '' },
    ],
  },
  {
    title: 'Corporate governance',
    docs: [
      { name: 'Corporate governance report', file: '' },
      { name: 'Board of directors & committees', file: '' },
      { name: 'Familiarisation programme for independent directors', file: '' },
    ],
  },
  {
    title: 'Policies & codes',
    docs: [
      { name: 'Code of conduct', file: '' },
      { name: 'Related party transactions policy', file: '' },
      { name: 'Whistle-blower / vigil mechanism policy', file: '' },
      { name: 'CSR policy', file: '' },
    ],
  },
  {
    title: 'AGM & notices',
    docs: [
      { name: 'Notice of AGM', file: '' },
      { name: 'Voting results', file: '' },
      { name: 'Postal ballot notices', file: '' },
    ],
  },
  {
    title: 'Stock exchange filings',
    docs: [{ name: 'Announcements to NSE / BSE', file: '' }],
  },
];

// VERIFY: fill in before launch
export const investorContact = {
  officer: 'Company Secretary & Compliance Officer',
  email: '',
  rta: '',
};
