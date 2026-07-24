# Project Review — We Go Unplanned (Link-in-Bio Site)

_Reviewed: 2026-07-11 · Branch: `website-enhancements`_

## 1. What the project is

A single-page "link in bio" (Linktree-style) landing page for **We Go Unplanned**, a
motorcycle-travel content brand. It presents a logo, title, tagline and four social
buttons (YouTube, Instagram, Facebook, TikTok).

**Stack:** hand-written static HTML + CSS. No build step, no JS. One raster image asset.

```
index.html        3.4 KB   markup + meta
style.css         5.2 KB   all styling
wegounplanned.jpg  13 KB   logo (also used as OG image + favicon)
```

## 2. What is already good

- Clean, semantic-ish structure (`main` > `section.card`).
- Responsive sizing via `clamp()` throughout — scales well without many breakpoints.
- Thoughtful accessibility touches: `aria-label`s on links, `aria-hidden` on icons,
  `:focus-visible` outlines, `prefers-reduced-motion` handling.
- Safe-area insets for notched phones.
- `rel="noopener noreferrer"` on external links.
- Basic Open Graph tags present.

## 3. Findings — what can be made better

### Performance (P)
- **P1 — Render-blocking Font Awesome CDN.** The whole Font Awesome 6 stylesheet is
  pulled from a third-party CDN just to render 4 brand glyphs. It blocks first paint,
  adds a DNS/TLS round-trip, and creates a privacy + availability dependency. → Replace
  with 4 inline SVG icons (zero requests, zero external dependency).
- **P2 — No resource hints.** No `preconnect`/`dns-prefetch`. (Moot once P1 removes the
  external dependency.)
- **P3 — No critical-CSS inlining / caching headers control.** Small enough that a single
  external CSS file is fine, but there's no versioning story.

### SEO & discoverability (S)
- **S1 — No `<link rel="canonical">`** and **no `og:url`** → duplicate-URL ambiguity.
- **S2 — No Twitter Card tags** → poor link previews on X.
- **S3 — No structured data.** A creator/brand link hub is the textbook use case for
  JSON-LD `Organization`/`Person` with a `sameAs` array of the social profiles — this is
  what tells Google these accounts belong to the same entity.
- **S4 — `og:image` is a relative path** and has no `og:image:alt`/dimensions.
- **S5 — No `robots.txt` / `sitemap.xml`.**

### Accessibility (A)
- **A1 — Icon-library dependency for meaning.** Icons are decorative (good), but if FA
  fails to load there is no visual affordance. Inline SVG fixes this too.
- **A2 — No `lang`/`dir` issues**, but the document could expose the brand better to AT
  via the JSON-LD + a visually-hidden heading context. Minor.
- **A3 — Contrast:** white text on the mid-tones of some gradients (e.g. Instagram
  orange `#f58529`) is borderline for large text. Worth verifying/tuning.

### UX / features (U)
- **U1 — No share affordance.** A link hub benefits hugely from a "share this page"
  button (Web Share API on mobile, copy-link fallback on desktop).
- **U2 — No PWA/installability.** No web manifest, so it can't be added to a home screen
  as an app — natural fit for a creator hub people revisit.
- **U3 — No offline support.** A service worker would make it load instantly on repeat
  visits and work with no connection.
- **U4 — No business-contact affordance.** Creators typically want a "business inquiries"
  email link. Absent.
- **U5 — No footer / copyright / handle.** Page ends abruptly after the last button.

### Design polish (D)
- **D1 — Static background.** The gradient is attractive but inert; a slow animated
  aurora would add life without cost (respecting reduced-motion).
- **D2 — Links appear all at once.** A subtle staggered entrance reads as more crafted.
- **D3 — Logo is inert.** No hover/interaction on the profile ring.

### Code quality / robustness (C)
- **C1 — No `.gitignore`, no README, no license.** Repo hygiene.
- **C2 — Tracking query params** left on Instagram/TikTok URLs (`igsh`, `utm_source`,
  `_r`, `_t`) — harmless but noisy; the canonical profile URLs are cleaner.
- **C3 — No print styles.**
- **C4 — No `404.html`** (relevant if hosted on GitHub Pages / Netlify).

## 4. Improvement plan (iterative)

1. **Foundation** — inline SVG icons (kill FA CDN), full SEO meta + JSON-LD, favicon set,
   PWA manifest, footer with contact + copyright.
2. **Design polish** — animated aurora background, staggered link entrance, logo &
   button micro-interactions, share button.
3. **Advanced** — service worker (offline), Web Share API + copy-link fallback.
4. **Final audit** — contrast/accessibility pass, print styles, repo hygiene
   (README, LICENSE, .gitignore, robots, 404), validation.

Progress against this plan is tracked in `CHANGELOG.md`.
