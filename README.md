# Vani Sarees — Brand & Catalogue Website

A static brand and catalogue site for **Vani Sarees**, Chinnalapatti.
Built with Next.js 16 (App Router), React 19, Tailwind CSS 4, Framer Motion and Lucide icons.
No backend, so enquiries go to WhatsApp.

## Run

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build (the page prerenders as static content)
npm start
```

## Deploy on Vercel

1. In Vercel, choose **Add New → Project** and import this GitHub repository.
2. Vercel detects Next.js automatically. Keep the default settings: framework *Next.js*,
   build command `npm run build`, install command `npm install`, root directory `./`.
3. Click **Deploy**. No environment variables are required.

The site URL used for share previews, `sitemap.xml` and `robots.txt` is picked up automatically
from Vercel's production domain. When you connect a custom domain, add the environment variable
`NEXT_PUBLIC_SITE_URL` (for example `https://www.vanisarees.in`) and redeploy.

## Structure

```
app/
  layout.tsx      shared shell: fonts, SEO metadata, JSON-LD, navbar, footer
  page.tsx        home: hero, collections, about, products & services, gallery preview, contact
  gallery/        /gallery: the full catalogue with filters and lightbox
  globals.css     theme colours and utilities
components/     Navbar, Hero, SignatureCollections, About, Services, GalleryPreview,
                SareeGallery, ProductCard, ProductLightbox, Contact, ContactForm, Footer, shared UI
data/
  business.ts     verified business details (address, phones, email, GSTIN, WhatsApp number)
  products.ts     catalogue designs: code, photo, colour family, optional collection
  collections.ts  Sungudi / Embroidery / Stone Work collections
  navigation.ts   menu links (home-page sections and /gallery)
lib/whatsapp.ts  WhatsApp enquiry links
public/
  products/     one photo per design, cropped from "Vani Saree - Book.pdf"
  images/       hero, cover inset and fabric close-ups (also from the catalogue)
```

## Updating content

- **Add a design:** save a portrait WebP in `public/products/` and add a line to `data/products.ts`.
- **Tag a design with a collection:** set `category: "sungudi" | "embroidery" | "stone-work"` on the product.
  A filter for that collection appears in the gallery automatically.
- **Collection photos:** add an `image` path to the collection in `data/collections.ts`.
  Until then, the cards show a textile pattern instead of a photo.

## Points to confirm with the client

1. **Duplicate design number:** catalogue page 6 (yellow saree) is printed "D.No 5008", the same number as page 5.
   The sequence suggests it may be 5010. The site shows the printed number. Update `data/products.ts` (id `5008-b`) once this is confirmed.
2. The catalogue's index page lists 4011–4014, while the product pages print 5011–5014. The site uses the numbers printed on the product pages.
3. None of the catalogue designs is labelled Sungudi, Embroidery or Stone Work, so they are not tagged with those collections.
