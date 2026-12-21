# Imran Brothers

Next.js site for Imran Brothers Bus Body Makers, Lahore (a Shahbaz Sons Group company).

## Stack

- Next.js (App Router)
- Tailwind CSS
- IBM Plex Serif / Sans / Mono
- Dark theme only

## Pages

- `/` — Home
- `/about` — About Us
- `/products` — Our Buses, plus 12 bus type pages (`/products/[slug]`) and 2 service pages (`/services/[slug]`)
- Completed projects are shown on the home page (`/#work`); `/projects` and `/portfolio` redirect there
- `/contact` — Contact and quotation form (`?type=<slug>` pre-selects the project type)

## Content

- `lib/site.ts` — company constants (phones, WhatsApp, workshop, established year, stats) and page copy
- `lib/products.ts` — the 14 products and services; detail pages are generated from it
- `lib/projects.ts` — completed projects, linked to products by `category`
- Bus photos live in `public/images/buses/` and are listed under `images` in `lib/products.ts` and `lib/projects.ts`; entries without photos show `components/MediaPlaceholder.tsx`

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Brand

- Primary: `#A60002`
- Neutral: `#F8F9FA` / `#E5E7EB`
- Dark: `#0A0A0A` / `#111827`
- Accent gold: `#C9A46C`
