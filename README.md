# We Go Unplanned — Official Links

A polished, installable **link-in-bio** app for the *We Go Unplanned* motorcycle-travel
brand, rebuilt in **Next.js**. One glassmorphic card, four social buttons, cinematic motion —
and still fast, accessible, SEO-rich, and fully offline-capable.

<p align="center">
  <img src="public/og-image.png" alt="We Go Unplanned" width="640" />
</p>

<p align="center">
  <a href="https://we-go-unplanned.vercel.app/"><strong>🌙 Live demo → we-go-unplanned.vercel.app</strong></a>
</p>

## Stack

| | |
|---|---|
| Framework | **Next.js 16** (App Router, static-rendered) |
| Language | **TypeScript** |
| Styling | **Tailwind CSS v4** + a little hand-written CSS |
| Animation | **Framer Motion 12** |
| Fonts | Fraunces (display serif) + Inter (body) + Space Mono (labels) via `next/font` |
| PWA | Web app manifest + service worker (offline) |

## Highlights

- **"Golden Hour" editorial art direction** — a warm espresso-and-ember palette pulled from
  the emblem, a two-column magazine spread on desktop / refined single column on mobile,
  a Fraunces serif wordmark with an ember-italic accent, and a struck brass **compass
  medallion** with a slowly rotating machined tick-ring and a static N·E·S·W rose (no
  glowing halo).
- **Realistic twilight ("Golden-Hour Blue Hour")** — a physically-grounded dusk: a deep,
  desaturated teal-indigo zenith darkening through the mid-sky, then a warm sunset afterglow
  low at the horizon glowing up through the saddles of **three atmospheric-perspective mountain
  ranges** (hazy-light far → near-black near). Only the sky goes cool; the cards, ember accents
  and horizon stay warm espresso — the on-brand teal-and-orange.
- **Ambient sky motion** — the horizon afterglow breathes, a cold star-coloured field twinkles
  (with one rare shooting star), and a soft crescent moon + faint Milky Way sit in the upper
  sky. All felt, never fixated on.
- **Components lit by the scene** — one light model (`--lm-cool` moonlight / `--lm-warm`
  afterglow / `--lm-shd` cool-black shadow) treats the cards, chips, share pill and emblem as
  warm lit-glass: a moon-rim highlight on top, an ember bloom at the base, and a cool-black cast
  that beds them into the twilight. No `backdrop-filter` (simulated glass), text stays AA.
- **Efficient by construction** — every route prerenders to static HTML; there are no blur
  filters, no `backdrop-filter`, and no animated blobs. Entrances are one-shot Framer Motion
  (transform/opacity, touch-tuned); all continuous motion — the emblem ring plus the ambient
  sky — is composite-only (`transform`/`opacity`), so idle repaint stays ~0. Star positions
  are SSR-deterministic (seeded, no `Math.random` at render). Everything respects
  `prefers-reduced-motion` / `-data` (the sky freezes, then drops entirely).
- **Installable PWA** — add to home screen, launches standalone, works offline after the
  first visit (service worker with stale-while-revalidate + a cached app shell).
- **SEO-ready** — Metadata API drives canonical/OpenGraph/Twitter tags, a 1200×630 share
  banner, JSON-LD `Organization` (`sameAs` ties every social profile to one entity), plus
  generated `sitemap.xml`, `robots.txt`, and manifest.
- **Accessible** — semantic landmarks, `aria-label`s, visible focus rings, high-contrast
  support, motion-safe animation.
- **Share** — native share sheet on mobile (Web Share API) with a copy-link + toast
  fallback on desktop.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
```

```bash
npm run build    # production build (static)
npm run start    # serve the production build
npm run lint     # eslint
```

> The service worker only registers in **production** (`npm run build && npm run start`) so
> it never caches the dev server.

## Project structure

```
app/
  layout.tsx        Fonts, metadata/SEO, viewport, JSON-LD
  page.tsx          Home (server) → Background + LinkHub islands
  not-found.tsx     Branded 404
  manifest.ts       PWA manifest  (/manifest.webmanifest)
  sitemap.ts        /sitemap.xml
  robots.ts         /robots.txt
  globals.css       Theme tokens, static warm-dusk scene, emblem, rows, reduced-motion
components/
  Background.tsx    Static scene: twilight gradient + vignette + column rules + 3-range mountains + grain
  Atmosphere.tsx    Ambient sky: key-light + starfield + crescent moon + Milky Way + mist
  LinkHub.tsx       Editorial layout: brand panel + index of links, orchestrates stagger (client)
  Emblem.tsx        Compass medallion: rotating tick-ring + static N·E·S·W rose (client)
  LinkRow.tsx       Numbered "index of channels" row, brand-tinted on hover (client)
  ShareButton.tsx   Web Share / clipboard + animated toast (client)
  ServiceWorker.tsx Registers /sw.js in production (client)
  icons.tsx         Inline SVG brand icons (no icon-font dependency)
lib/
  site.ts           Site config + social links (single source of truth)
  motion.ts         Shared Framer Motion variants
public/
  sw.js             Service worker
  wegounplanned.jpg, og-image.png, icons/*
```

## Configuration

Absolute URLs (canonical, OG, sitemap, robots) come from **`NEXT_PUBLIC_SITE_URL`**, which
defaults to `https://we-go-unplanned.vercel.app`. Set it to your real domain before deploying:

```bash
# .env.local
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

Everything else — links, handles, colours, copy — lives in [`lib/site.ts`](lib/site.ts).

## Deployment

- **Vercel** (recommended): import the repo, set `NEXT_PUBLIC_SITE_URL`, deploy.
- All routes are static, so it also works on any static host via `output: "export"` in
  `next.config.ts` (then `npm run build` emits an `out/` folder).

## Maintenance

- `og-image.png` and `public/icons/*` are generated from `public/wegounplanned.jpg`.
  Regenerate with an image tool (e.g. `sharp`) if the logo changes.
- Bump the `CACHE` version in [`public/sw.js`](public/sw.js) whenever precached assets change
  so returning visitors get the update.

---

© We Go Unplanned. All rights reserved.
