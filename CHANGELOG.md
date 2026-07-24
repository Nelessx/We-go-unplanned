# Changelog

All work done on the `website-enhancements` branch. Grouped by improvement round; the
findings these address are catalogued in [`REVIEW.md`](REVIEW.md).

## Round 1 — Foundation

- **Dropped the Font Awesome CDN** (finding P1/A1): the four brand glyphs are now inline
  SVG. Removes a render-blocking third-party stylesheet, a DNS/TLS round-trip, and a
  privacy/availability dependency. Page now makes **zero external requests**.
- **Full SEO/meta** (S1–S4): added `<link rel="canonical">`, `og:url`, `og:site_name`,
  absolute `og:image` + dimensions + alt, and a Twitter `summary` card.
- **JSON-LD structured data** (S3): `Organization` with a `sameAs` array tying all four
  social profiles to one brand entity.
- **Favicon set + PWA manifest** (U2): generated 192/512/maskable-512/apple-touch(180)/
  favicon(32,16) icons into `icons/`; added `site.webmanifest`.
- **Footer** (U5): share button + dynamic copyright line.
- Cleaned tracking query params off the Instagram/TikTok URLs (C2).

## Round 2 — Design polish

- **Animated aurora background** (D1): two motion-safe drifting gradient blobs.
- **Staggered button entrance** (D2): each social link fades up in sequence; footer follows.
- **Logo micro-interaction** (D3): gentle float + hover scale/tilt.
- **Legibility hardening** (A3): subtle text-shadow guarantees label contrast over the
  lighter regions of gradients (e.g. Instagram orange).

## Round 3 — Advanced

- **Service worker** (U3): precaches all assets (network-first for navigation, cache-first
  for static). Verified: registers, caches 12 entries, and the page **loads fully offline**.
- **Share** (U1): Web Share API on mobile, clipboard copy + toast fallback on desktop.
  Verified both paths.

## Round 4 — Final audit & hygiene

- **Print styles** (C3): high-contrast, ink-friendly layout that also prints each link's URL.
- **Repo hygiene** (C1/S5/C4): `README.md`, `.gitignore`, `robots.txt`, `sitemap.xml`,
  branded `404.html`.
- Accessibility pass: `nav` landmark + `aria-label` on link groups, `aria-live` toast,
  reduced-motion disables the aurora, float, and entrance animations.

## Round 5 — Hardening & PWA polish

- **Strict Content-Security-Policy** (new): now that the page makes zero external requests,
  it's locked to `default-src 'self'` (+ inline styles). Verified it does not block the
  JSON-LD, `app.js`, styles, or manifest. Added a `referrer` policy too.
- **iOS standalone web-app** meta (`apple-mobile-web-app-*`) + `mobile-web-app-capable`.
- **Manifest shortcuts** (long-press the installed icon → jump to YouTube/Instagram/TikTok)
  and an **install screenshot** for Chrome's richer install UI.
- **`prefers-contrast: more`** boost for stronger borders/text on high-contrast displays.

## Round 6 — Social share banner

- **1200×630 Open Graph / Twitter `summary_large_image` banner** (`og-image.png`,
  addresses finding S4): replaces the tiny square logo in link previews on
  Facebook/WhatsApp/LinkedIn/X with a branded card (logo + title + tagline + platforms).

## Notes

- `og-image.png` and `icons/*` are generated from `wegounplanned.jpg` (sharp). Regenerate
  if the logo or brand text changes.
- All absolute URLs assume GitHub Pages (`https://nelessx.github.io/We-go-unplanned/`).
  Update them in `index.html`, `robots.txt`, and `sitemap.xml` for a custom domain.
- Bump `CACHE` in `sw.js` whenever a precached asset changes.
