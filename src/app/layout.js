// Fonts are self-hosted (no Google request at runtime or build time)
import '@fontsource/archivo/500.css';
import '@fontsource/archivo/700.css';
import '@fontsource/archivo/800.css';
import '@fontsource/ibm-plex-sans/400.css';
import '@fontsource/ibm-plex-sans/500.css';
import '@fontsource/ibm-plex-sans/600.css';
import '@fontsource/ibm-plex-mono/400.css';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import MotionInit from '@/components/MotionInit';
import LoginGate, { loginBootScript } from '@/components/LoginGate';
import { LOGIN_ENABLED } from '@/data/login';
import Script from 'next/script';

// Applies the saved light/dark choice before first paint (see ThemeToggle).
const themeBootScript = "try{if(localStorage.getItem('nibl-theme')==='dark')document.documentElement.dataset.theme='dark'}catch(e){}";
import { company, SITE_URL, locations } from '@/data/company';

// Same Google Analytics property as the live site, so visitor history continues
const GA_ID = 'G-XRD33LMDD5';


export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: 'NRB Industrial Bearings | Ball & Roller Bearings Manufacturer | Top Bearing Manufacturers in India', template: '%s | NRB Industrial Bearings' },
  description: 'NRB Industrial Bearings Limited is a leading manufacturer of ball and roller bearings for the industrial market.',
  openGraph: { type: 'website', siteName: company.name, images: ['/images/hero.jpg'] },
  // a site behind a login shouldn't appear in Google
  ...(LOGIN_ENABLED ? { robots: { index: false, follow: false } } : {}),
};

// Organization structured data for Google
const orgLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: company.name,
  url: SITE_URL,
  email: company.email,
  telephone: company.phone,
  address: { '@type': 'PostalAddress', streetAddress: locations[0].address, addressCountry: 'IN' },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={LOGIN_ENABLED ? 'login-on' : undefined} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeBootScript }} />{LOGIN_ENABLED && <script dangerouslySetInnerHTML={{ __html: loginBootScript }} />}</head>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgLd) }} />
        <LoginGate />
        <div className="site-shell">
          <Header />
          <main>{children}</main>
          <Footer />
          <WhatsAppButton />
        </div>
        <MotionInit />
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
        <Script id="ga" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`}</Script>
      </body>
    </html>
  );
}
