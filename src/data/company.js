// ─────────────────────────────────────────────────────────────
// Company facts. Edit here — every page reads from this file.
// Items marked VERIFY conflict between the 2020 brochure and the
// old website. Confirm them before going live.
// ─────────────────────────────────────────────────────────────

// Set to false before launch to hide the yellow "verify" markers.
export const SHOW_VERIFY_MARKERS = false;

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://www.nrbindustrialbearings.com';

export const company = {
  name: 'NRB Industrial Bearings Limited',
  short: 'NIBL',
  tagline: 'Industrial bearings engineered for uptime.',
  email: 'marketing@nibl.in',
  // Web3Forms access key (free): get it at https://web3forms.com with marketing@nibl.in.
  // Website forms email every enquiry to that inbox. Empty = forms fall back to mailto.
  formKey: '',
  phone: '+91 22 4541 7500', // VERIFY
  whatsapp: '', // VERIFY: e.g. '919800000000' (country code, no +). Button hides if empty.
  cin: '', // VERIFY
  gstin: '', // VERIFY
  hours: 'Mon–Sat, 9:30 am – 6:00 pm IST', // VERIFY
  founded: { heritage: '1965', company: '2012' }, // VERIFY: brochure says "since 1965", old site says "established 2012"
  social: {
    linkedin: '',
    youtube: '',
    facebook: '',
    instagram: '',
  },
};

export const locations = [
  {
    type: 'Corporate office',
    name: 'Mumbai',
    // VERIFY: brochure = Fort 400 001; old website = Dhobi Talav 400 020
    address: 'Dhannur, 2nd Floor, Sir P. M. Road, Fort, Mumbai 400 001, Maharashtra, India',
    phone: '+91 22 4541 7500',
    verify: true,
  },
  {
    type: 'Plant + R&D centre',
    name: 'Shendra, Chhatrapati Sambhajinagar',
    // VERIFY: brochure PIN 431 201; old website PIN 431 154
    address: 'B-18, Five Star MIDC Area, D-Zone, Shendra 431 201, Chhatrapati Sambhajinagar (Aurangabad), Maharashtra, India',
    phone: '+91 240 262 2180',
    verify: true,
  },
  {
    type: 'Group plant',
    name: 'NIBL-Korta, Bengaluru',
    address: '163, 10th Main Road, Phase 3, Peenya, Bengaluru 560 058, Karnataka, India',
    phone: '+91 80 2839 6422',
  },
];

// ISO 26000 and ISO 10002 were removed: they are guidance standards and
// cannot be certified. Add certificate PDFs to /public/certificates/.
export const certifications = [
  { code: 'IATF 16949', label: 'Automotive quality management', pdf: '' },
  { code: 'ISO 9001:2015', label: 'Quality management', pdf: '' },
  { code: 'ISO 14001:2015', label: 'Environmental management', pdf: '' },
  { code: 'ISO 45001:2018', label: 'Occupational health & safety', pdf: '' },
  { code: 'ISO 50001:2018', label: 'Energy management', pdf: '' },
];

// The supplied dimensional catalogue is stored under /public/downloads/.
export const CATALOGUE_PDF = '/downloads/Rolling-Bearing-NIBL-dimensional-catalogue.pdf';

export const nav = [
  { href: '/products/', label: 'Products' },
  { href: '/industries/', label: 'Industries' },
  { href: '/support/', label: 'Engineering Support' },
  { href: '/about/', label: 'About' },
  { href: '/investors/', label: 'Investors' },
  { href: '/contact/', label: 'Contact' },
];
