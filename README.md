# Anand Super Speciality Eye Hospital — Website

Full client build: React + Vite + Tailwind CSS v4, with scroll animations (custom Reveal component) and motion (Framer Motion) on the hero and floating CTAs.

## Run it

```
npm install
npm run dev       # local dev server
npm run build     # production build -> dist/
npm run preview   # preview the production build
```

## Edit the client's content

Everything specific to the hospital — name, phone, address, hours, doctor bio, the 12 services, testimonials, gallery picks — lives in **`src/data/site.js`**. Nothing else needs touching for a content update.

- **Phone / WhatsApp**: `business.phoneTel` and `business.whatsapp` (used for `tel:` and `wa.me` links).
- **Address**: confirmed as *2nd Floor, Above Swapna General Store, Opp. Vaibhavam Shopping Mall, M.G. Road, Medak* from the hospital's Instagram and recent local posts. An older Google listing also shows a Brahman Street, Pagidimari address — **confirm the current patient entrance with reception before launch**.
- **Testimonials**: currently placeholders (`src/data/site.js` → `testimonials`). Replace with real Google reviews before going live — do not invent reviews.
- **Doctor bio**: `doctor` object. Verify Dr. Anand Manne's exact qualifications and designation directly with the hospital before publishing.
- **Images**: all 24 stock photos are in `src/assets/images/` (free, no-attribution Pexels images) and are referenced by filename in `site.js`. Swap any filename for a real hospital photo (same filename, or add a new file and reference its name) whenever the client supplies their own.

## Brand kit

Defined once in `src/index.css` under `@theme`:
- `--color-brand` (#0b5fa8, deep medical blue) — primary actions, headings
- `--color-accent` (#f0932b, warm orange) — CTAs, highlights
- Fonts: Poppins (headings) + Inter (body), loaded via Google Fonts in `index.html`

## What's left before a live launch

- Replace placeholder testimonials with real reviews
- Confirm address, hours, doctor credentials and services with the hospital
- Replace stock photography with real hospital/doctor photos where possible
- Wire the contact form to a real inbox or booking system (currently a local-only demo preview, as required — no data is sent or stored)
- Add a privacy policy if the contact form goes live
- Buy a domain and deploy (Vercel/Netlify both work out of the box with `npm run build`)

## Structure

```
src/
  components/   Navbar Hero TrustStrip Services About Gallery Testimonials Contact Footer WhatsAppFloat Reveal
  data/site.js  all business content — single source of truth
  assets/images/ stock photography + filename-lookup helper
```
