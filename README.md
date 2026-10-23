# Kalapa Bali — website

Redesign of kalapabali.com (Kalapa Boutique Resort & Yoga Retreat, Canggu) in Next.js 16 (App Router, statically generated), Tailwind CSS v4, GSAP + ScrollTrigger, Lenis, and Framer Motion.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Where things live

- `src/content/`: all copy, prices, and image references as typed data (`types.ts`). To edit the site's text, change these files.
- `src/app/`: the routes: `/`, `/stay`, `/stay/[slug]`, `/rasa`, `/yoga`, `/wellness`, `/packages`, `/packages/[slug]`, `/experiences`, `/rates`, `/location`, `/site-plan`.
- `src/components/motion/`: the reveal, split-text, scrub-text, parallax media, and marquee primitives.
- `src/app/globals.css`: the design tokens (ivory / gold / teak / jungle palette and the type scale).
- `public/images/`: the original site photography, downloaded by `node scripts/fetch-assets.mjs`. `public/brand/` holds the logo variants.

## Notes

- The font is **Rokkitt**, the closest Google Font to the slab-serif "kalapa" logo wordmark. It is used site-wide.
- Every booking button links to the Cloudbeds engine (`site.bookingUrl` in `src/content/site.ts`).
- The yoga time comes from the resort's September 2026 "Enrich your stay" card (10:00, Monday–Saturday), which replaces the older 11:00 / 17:00 timetable.
