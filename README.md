# Siyak Steel International — Website

A new, fully animated React website for Siyak Steel International, an ISO 9001:2015
certified exporter and stockist of pipes, tubes, flanges, fittings, fasteners, bars,
plates and valves.

This is a brand-new build — it does **not** reuse any code, images, or content from
the old siyaksteel.com site. The product range and contact details were carried over
since they're real company facts; everything else (design, animation, layout, copy)
is new.

## What's inside

- **React 19 + Vite** — fast dev server, optimized production build
- **React Router** — multi-page site (Home, About, Products, Product Detail,
  Industries, Quality, Contact, 404)
- **Tailwind CSS v4** — utility-first styling with a custom theme matching the
  Siyak logo's teal palette
- **Framer Motion** — scroll-reveal animations, animated hero slider, hover
  interactions, page transitions
- **Lucide Icons** — lightweight icon set throughout

No backend is included. The contact form opens the visitor's email client with the
enquiry pre-filled (via `mailto:`) — see "Connecting the contact form" below if you'd
like a real backend instead.

## Getting started

```bash
npm install
npm run dev       # starts a local dev server, usually at http://localhost:5173
npm run build     # builds the production site into /dist
npm run preview   # serves the /dist build locally to sanity-check it
```

## Project structure

```
src/
  assets/             Logo files (processed from the client-supplied logo)
  components/         Reusable UI: Navbar, Footer, Hero, cards, floating buttons...
  data/products.js    All product categories, industries, stats, company info —
                       edit this file to change any text content across the site
  hooks/               Small custom hooks (scroll-reveal, count-up animation)
  pages/               One file per route
public/
  favicon-*.png        Favicons generated from the logo
  _redirects           Netlify SPA routing config
vercel.json            Vercel SPA routing config
```

## Adding real product images

Every product card, the hero panel, and the About/Industries pages currently show a
placeholder block (a dark card with an image icon and a label) instead of a photo —
this was intentional, since the brief was to build the site structure and animation
system first and drop in real photography afterwards.

To swap in a real image:

1. Drop the image file into `src/assets/` (e.g. `src/assets/flanges.jpg`).
2. In the relevant component, import it: `import flangesImg from "../assets/flanges.jpg"`.
3. Replace the `<ImagePlaceholder ... />` usage with a normal `<img src={flangesImg} className="..." />`,
   keeping the same wrapper classes so the layout doesn't shift.

The places that currently use `ImagePlaceholder` are:
- `src/components/FeaturedProducts.jsx` (homepage product grid)
- `src/pages/Products.jsx` (full catalogue grid)
- `src/pages/ProductDetail.jsx` (single product page + related products)
- `src/pages/About.jsx` (company facility photo)
- `src/pages/Industries.jsx` (one image per industry)
- `src/pages/Contact.jsx` (map placeholder — swap for a real embedded Google Map
  iframe if you have an address pin)

If you'd like, you can also add a `src/data/productImages.js` map of
`{ slug: importedImage }` and pass an `image` prop down instead of editing every
component — useful once you have all 13 product photos ready at once.

## Editing content

Almost everything text-based lives in **`src/data/products.js`**:
- `productCategories` — the 13 product lines, their grades/sizes/standards/items
- `industries` — the six sectors served
- `stats` — the four animated counters on the homepage
- `whyUs` — the six "Why Choose Us" cards
- `companyInfo` — address, phone numbers, emails, WhatsApp number

Editing this one file updates the homepage, the navbar mega-menu, the products
listing, every product detail page, the footer, and the contact page consistently.

## Connecting the contact form to a real inbox

Right now, submitting the contact form opens the visitor's default email app with
the message pre-filled — no server required, but it does rely on the visitor having
a configured email client.

For a no-code alternative that emails you directly without that dependency, services
like **Formspree**, **Web3Forms**, or **Netlify Forms** can be wired in by changing
the `handleSubmit` function in `src/pages/Contact.jsx` to `fetch()` their endpoint
instead of setting `window.location.href`. Each of those has a free tier and a short
integration snippet in their docs.

## Deploying

The site is a static build (`npm run build` → `dist/`), so it can be hosted on
**Netlify**, **Vercel**, **Cloudflare Pages**, GitHub Pages, or any static host.

- `public/_redirects` is already set up for Netlify so that routes like `/products/flanges`
  work correctly on page refresh.
- `vercel.json` does the same for Vercel.
- For Nginx/Apache or other static hosts, the deployer will need to add an
  equivalent "redirect all unknown paths to index.html" rule, since this is a
  single-page app using client-side routing.

## Design notes

- **Palette**: derived directly from the supplied logo — deep teal (`#0b3537`),
  primary teal (`#0f8a8c`), bright aqua accent (`#14b8ad`), near-black ink
  (`#07191a`) for dark sections, and an off-white paper tone (`#f7f9f9`) for light
  sections.
- **Type**: Oswald (condensed, industrial) for headings; Inter for body copy.
- **Signature motifs**: a scanning grid/scan-line effect in the hero (echoing
  technical schematics), and an animated upward trajectory line that echoes the
  arrow in the Siyak logo itself.
- The animated hero slider, scroll-reveal sections, animated counters, hover-lift
  product cards, infinite certification marquee, and floating WhatsApp / scroll-to-top
  buttons were all built fresh for this project, inspired by the interaction *patterns*
  common to modern industrial-exporter sites — no code or assets were copied from any
  reference site.
