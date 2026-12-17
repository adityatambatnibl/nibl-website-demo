# NRB Industrial Bearings: website

A React website built with Next.js. It exports to plain static HTML, so it can be hosted on any web host: cPanel, Hostinger, GoDaddy, Netlify, Vercel or AWS S3. It needs no server or database.

## Run it on your computer

You need Node.js 20 or newer (https://nodejs.org).

```bash
npm install
npm run dev      # open http://localhost:3000
```

## Publish it

```bash
npm run build    # creates the finished website in the /out folder
```

Upload everything **inside** `/out` to your host's `public_html` (or web root) folder. That's the whole website.

## Where to edit content (no React knowledge needed)

| What | File |
|---|---|
| Phone, email, addresses, certifications, WhatsApp, CIN/GSTIN | `src/data/company.js` |
| Products (series, sizes, cages, descriptions) | `src/data/products.js` |
| Industries | `src/data/industries.js` |
| Investor documents (results, annual reports, policies) | `src/data/investors.js` |
| Product photos | `public/images/products/<product-slug>.jpg` |
| Industry photos | `public/images/industries/<industry-slug>.jpg` |
| PDFs (catalogue, certificates, investor files) | `public/downloads/`, `public/certificates/`, `public/investors/` |

## Before going live: checklist

1. Confirm every item marked **VERIFY** in `src/data/company.js`:
   - Mumbai office address: Fort 400 001 or Dhobi Talav 400 020
   - Plant PIN code: 431 201 or 431 154
   - Founding year: 1965 or 2012
   - Phone number, office hours, CIN, GSTIN
2. Add the WhatsApp number (`company.whatsapp`). The button appears automatically.
3. Replace the placeholder logo in `src/components/Logo.js` with the official logo.
4. Replace the product photos with high-resolution, real NIBL product photos. The current ones come from the 2020 brochure and some are very small.
5. Add the catalogue PDF and set `CATALOGUE_PDF` in `company.js`.
6. Add certificate PDFs and investor PDFs, then fill in the `pdf` and `file` fields.
7. Connect the quote form (see below).
8. Set `SHOW_VERIFY_MARKERS = false` in `company.js` to remove the yellow markers.

## Quote form

The site is static, so the form needs a form service to deliver enquiries by email. Here's how to set one up:

1. Create a free form at Formspree, Web3Forms or Getform, sending to marketing@nibl.in.
2. Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_FORM_ENDPOINT` to the form's URL.
3. Run `npm run build` again.

Until this is set, the form opens the visitor's email app with the enquiry already filled in.

## What's included

- **Pages:** Home, Products, a page for each of the 17 products, Industries, Engineering Support, About, Investors and Contact.
- **Size finder:** visitors enter a shaft (bore) or housing (OD) size to find matching bearing families. Filters stay in the URL, so search results can be shared.
- **Request-a-quote buttons:** every product has one, and it fills the product into the form.
- **SEO:**
  - a separate page for each product, with its own title and description
  - `sitemap.xml` and `robots.txt`
  - structured data (search-engine markup) for the company and each product
- **Investor section:** organised by the disclosure categories required under SEBI LODR Regulation 46.
- **Self-hosted fonts:** the site doesn't call Google Fonts.
