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
  tagline: 'NRB Industrial Bearings Limited is a leading manufacturer of ball and roller bearings for the industrial market.',
  email: 'marketing@nibl.in',
  // Web3Forms access key (free): get it at https://web3forms.com with marketing@nibl.in.
  // Website forms email every enquiry to that inbox. Empty = forms fall back to mailto.
  formKey: '',
  phone: '022-45417500',
  fax: '9122 - 2270 4207',
  whatsapp: '', // VERIFY: e.g. '919800000000' (country code, no +). Button hides if empty.
  cin: '', // VERIFY
  gstin: '27AADCN5657L1ZY',
  hours: '',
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
    type: 'Office Address',
    name: 'Mumbai',
    // wording as on nrbindustrialbearings.com
    address: 'NRB Industrial Bearings Limited, 3rd floor, Metro House, Dhobi Talav, New Marine Lines Junction, Above Metro Cinemas, Mumbai 400020.',
    phone: '022-45417500',
  },
  {
    type: 'Plant Address',
    name: 'Shendra, Chhatrapati Sambhajinagar',
    address: 'NRB Industrial Bearing Ltd, B-18, B - Block, Five Star MIDC Area, Shendra, Chhatrapati Sambhajinagar, 431154 Maharashtra India',
    phone: '[0240] 2622180',
  },
  {
    type: 'Zonal Office',
    name: 'Bengaluru',
    address: 'No.163, 10th Main Road, 3rd Phase, Peenya Industrial Area, Bengaluru- 560 058 INDIA',
    phone: '',
  },
];

// Certifications exactly as listed on nrbindustrialbearings.com
export const certifications = [
  { code: 'IATF 16949', label: '', pdf: '' },
  { code: 'ISO 9001-2015', label: '', pdf: '' },
  { code: 'ISO 10002-2018', label: '', pdf: '' },
  { code: 'ISO 14001-2015', label: '', pdf: '' },
  { code: 'ISO 26000-2010', label: '', pdf: '' },
  { code: 'ISO 45001-2018', label: '', pdf: '' },
  { code: 'ISO 50001-2018', label: '', pdf: '' },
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
