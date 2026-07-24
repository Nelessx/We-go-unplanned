# Changelog

All work done on the `website-enhancements` branch.

## v3.4 — Components lit by the scene

With the twilight background in place, the foreground UI was re-treated so it looks **lit by
that scene** rather than floating on it (direction from a 5-lens component panel → synthesis).

- **One light model** — three tokens in `:root` express the scene's own light: `--lm-cool`
  (moonlight, upper-right), `--lm-warm` (horizon afterglow, below), `--lm-shd` (cool-black
  shadow = the sky floor, **never neutral black** — neutral black reads as a grey "sticker"
  halo on a teal sky). Every component draws from these.
- **Link cards → warm lit-glass slabs** — a moon-rim highlight on the top inner edge, a dark
  under-edge for glass *thickness*, a warm ember bloom pinned to the base, and a cool-black
  cast (offset **down-and-left**, away from the upper-right moon) that beds them into the sky.
  Hover lifts them 3px toward the moon: rim brightens, cast deepens, the brand glow blooms from
  below like the afterglow catching lifted glass. The lowest card gets a faint warm "seat"
  (it's nearest the horizon). Bodies stay warm espresso — cool only touches the 1px rim + shadow.
- **Icon chips** embossed (bone top-catch, recessed floor, brand-ignite on hover); **Share pill**
  re-treated as the same material (dropped its cold `bg-white`); **emblem** seated with a
  cool-black contact shadow + a faint cool moon-halo behind its warm rim; **wordmark** gets a
  cool-ground / warm-self-glow split; the desktop **column divider** now runs cool→warm.
- No `backdrop-filter` (the animated sky behind would force a re-blur every frame); glass is
  simulated with gradients + edge highlights + shadows. Text stays AA/AAA (muted ~7:1).

## v3.3 — "Golden-Hour Blue Hour": a realistic twilight regrade

The flat monochrome-brown scene became a physically-grounded dusk (direction from a 5-lens
colorist panel → art-director synthesis). The organising rule: **only the sky goes cool —
every piece of content furniture stays warm espresso.** That warm/cool split is the on-brand
cinematic teal-and-orange, and it keeps the golden-hour identity while finally reading real.

- **Vertical twilight gradient** — a deep, desaturated **teal-indigo zenith** (`#0c141a`,
  never a saturated navy) darkening through the mid-sky, then a warm **sunset afterglow staged
  LOW at the horizon**: belt-of-Venus rose seam → cool earth-shadow wedge → coral rise → hot
  amber/gold core. The warm glow lives behind the mountains so it glows up through the saddles
  — the correct dusk. (Warmth used to be — unrealistically — at the *top*.)
- **Layered mountains with atmospheric perspective** — the single flat teal ridgeline is now
  **three ranges**: a hazy, light, cool *far* range (`#3c4a5a`), a dark teal-slate *mid*, and
  a warm near-black *near* silhouette. Distance reads as haze; the afterglow pools in the
  valleys. Lowered on mobile so the ranges stay beneath the cards.
- **Teal-and-orange poles** — the crescent moon + starfield stay cool (the "teal" anchor);
  the amber horizon, ember accents, and **warm-bone frosted cards** stay warm (the "orange"
  anchor). Star colours now vary (warm giants + hot blue-white among cool-white) for realism;
  the key-light was re-anchored to *breathe the horizon afterglow*.
- **Readable by construction** — the 18–70vh content band is painted only by the dark base
  column (every warm/rose overlay is centred ≥73vh), so bone text stays ~17:1 and muted text
  ≥7:1 (AAA) through the mid-sky. `--color-bg`, `themeColor`, and manifest colours synced cool.

## v3.2 — Ambient sky + dev-issue fix

Fills the page's empty negative space with *background* motion — atmosphere the eye
feels but never fixates on (direction chosen by a 5-lens design panel + art-director
synthesis; the emblem tick-ring stays the only focal motion).

- **A "dusk-to-night sky"** in [`components/Atmosphere.tsx`](components/Atmosphere.tsx) —
  three register-contrasted layers, all composite-only (`transform`/`opacity`, idle
  repaint ≈0), behind the z-10 content:
  - **Key light** — the existing golden-hour glow now *breathes and drifts* slowly, so the
    upper void feels alive without adding any objects. Kept faint (peak α ≈0.08) so the
    darks stay deep — the premium is in the darkness.
  - **Starfield** — ~78 cold, sparse stars masked into the empty upper band (fades out
    before content and the ridgeline); ~half twinkle on desynced 5–11s cycles with a floor
    (they never blink fully off), nine faint "bright" haloed stars, and one *rare* (~43s),
    brief shooting star. Positions come from a seeded PRNG at module scope → SSR-deterministic,
    no `Math.random` at render, no hydration mismatch. No `will-change` on the field; thinned
    by half under 640px.
  - **Crescent moon** — a soft CSS-masked crescent with a lightly-soft terminator and a
    gentle cool halo, tucked in the empty upper corner (repositioned + shrunk on mobile so it
    never crowds the compass).
  - **Milky Way** — a barely-there cool diagonal haze for depth, masked to the same band.
  - **Mist** — two thin teal/bone hazes counter-drifting over the ridgeline base.
  - **Deeper base** — dropped the scene gradient + `--color-bg` darker (`#110E0B`→`#0D0A07`),
    eased the top glow, and deepened the vignette so the night reads moodier and the sky/
    content pop; `themeColor` + manifest colors kept in sync.
  - Degrades cleanly: **reduced-motion** freezes it to a still, faint dusk (shooting star
    off); **reduced-data** drops it entirely back to today's static scene.
- **Fixed the dev overlay's "1 Issue"** — the PWA manifest declared `shortcuts` pointing at
  external social URLs, which the spec forbids (shortcut `url`s must stay within `scope`),
  so the browser logged `property 'url' ignored, should be within scope`. Removed the
  invalid shortcuts; the manifest is now warning-free.
- Verified (headless Chrome): clean build + lint; 0 console errors at 360/390/1440 + reduced-
  motion; no horizontal scroll; 44px targets; the branded 404 carries the same sky.

## v3.1 — Motion & compass polish

Targeted refinements on top of the Golden Hour redesign, driven by user feedback.

- **The compass now turns.** The medallion's tick ring is a slow, continuous rotation
  (~80s/rev, composite-only `transform`, so idle repaint stays ~0) reading as a live
  precision instrument — while a **static compass rose** (N·E·S·W + a fine chapter ring)
  stays true beneath it. Densified to 72 machined ticks. Motion-safe: it holds still under
  `prefers-reduced-motion`.
  - Fixed an over-constraint bug (an absolutely-positioned SVG given both `inset` and
    `width/height:100%`) that shoved the rose off-centre and hid the E/S marks; each bezel
    layer now fills its own positioned wrapper. Cardinal letters are printed-cream with a
    dark halo so all four read evenly over the logo or the dark gap.
- **Removed the pointer "spotlight"** on the brand panel — its radial light clipped to a
  hard square at the panel edge, which looked cheap. Gone entirely (markup, effect, CSS).
- **Removed the "Official Links" kicker** above the logo; the emblem now opens the panel.
- **Richer, calmer entrances (Framer Motion).** A two-part wordmark reveal ("We Go" then
  the ember "Unplanned"), refined spring cascade, and a **touch-tuned stagger** — snappier
  on coarse-pointer devices so it never drags on a phone. All transform/opacity (composite).
- Verified (headless Chrome): clean build + lint; 0 console errors; no horizontal scroll and
  44px targets at 360/390/1440; reduced-motion holds; the branded 404 still renders.

## v3.0 — "Golden Hour" premium redesign

A full art-direction overhaul for a more premium, artistic, and efficient UI (informed by a
senior-designer panel and hardened by an adversarial review workflow).

- **Retoned to the emblem's own palette** — warm espresso `#110E0B` + ember `#E68A3C` +
  pine-teal decoration + bone ink, so the logo and page finally share one temperature
  (replaces the cold navy + rainbow accents).
- **Emblem** — replaced the spinning rainbow conic halo + blurred glow with a **struck
  brass compass medallion**: milled ring, static low-sun rim glint, inline-SVG bezel with
  60 ticks + N·E·S·W marks, and a one-shot draw-in entrance (no infinite spin).
- **Layout** — editorial two-column spread on desktop (brand panel / index of channels with
  a hairline divider), refined single column on mobile.
- **Type** — Fraunces serif wordmark ("Unplanned" in ember italic) + Inter body + Space Mono
  instrument labels (eyebrows, `@handles`, 01–04 index figures).
- **Links** — an "Index of Channels": numbered rows, brand-tinted icon chips that bloom on
  hover, up-right arrows — restrained at rest, recognizable, high-affordance.
- **Efficiency** — background is now 100% static (no `blur()` filters, no `backdrop-filter`,
  no animated blobs); motion is one-shot on load; the desktop pointer light is
  composite-only (transform, not repaint). Idle repaint ≈ 0. Adds a static topographic
  ridgeline + column rules + 4% grain for atmosphere at near-zero cost.
- **Adversarial-review fixes** — emblem glint confined to the brass rim (never washes the
  logo); footer contrast raised to AA; PWA manifest palette matched to espresso;
  desktop columns top-aligned; left eyebrows flush; SW registration made reliable.

## v2.0 — Next.js rebuild

Converted the static HTML/CSS/JS site into a modern **Next.js 16** app (App Router,
TypeScript, Tailwind CSS v4, Framer Motion 12) with a substantially richer UI, while
preserving every strength of the v1 static site.

**Architecture**
- Static-rendered App Router: `/`, `/_not-found`, `/manifest.webmanifest`, `/robots.txt`,
  `/sitemap.xml` all prerender to static content. Interactive parts are small client islands
  (`Background`, `LinkHub`, `SocialButton`, `ShareButton`, `ServiceWorker`).
- Single source of truth for content in [`lib/site.ts`](lib/site.ts); shared motion variants
  in [`lib/motion.ts`](lib/motion.ts); inline SVG brand icons (no icon-font dependency).

**UI / motion** (all motion-safe via `prefers-reduced-motion`)
- Drifting multi-colour aurora background + fine grain + a pointer-follow spotlight.
- Glass card with a rotating gradient border (animated `@property` angle — fixed edge, no
  corner sweep) and a spinning conic halo behind the floating logo.
- Sora display type; staggered spring entrances; **magnetic** social buttons with sheen,
  coloured hover glow, handles, and animated arrows.
- Web Share API with clipboard fallback + an `AnimatePresence` toast.

**Carried over from v1**
- SEO via the Metadata API (canonical, OpenGraph, Twitter `summary_large_image`, the
  1200×630 banner), JSON-LD `Organization` with `sameAs`, generated sitemap/robots/manifest.
- Installable PWA + offline service worker (stale-while-revalidate + cached shell).
  Fixed a registration race: register immediately when `document.readyState === "complete"`
  instead of only on the `load` event (which has usually already fired post-hydration).
- Accessibility (landmarks, aria, focus rings, high-contrast) and the branded 404.

**Verified** (headless Chrome, production build): clean build + TypeScript + ESLint;
SW activated with 7 cached entries; offline reload renders; JSON-LD intact; share toast
renders; zero console errors. Configure the deploy domain with `NEXT_PUBLIC_SITE_URL`.

---

_The sections below document the earlier v1 static-site enhancement rounds (findings
catalogued in [`REVIEW.md`](REVIEW.md)). They predate the Next.js rebuild._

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
