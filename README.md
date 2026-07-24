# We Go Unplanned — Official Links

A fast, installable **link-in-bio** landing page for the *We Go Unplanned* motorcycle-travel
brand. One card, four social buttons, no framework, no build step, no tracking, and no
third-party requests — it works offline and can be added to a phone's home screen as an app.

![We Go Unplanned](wegounplanned.jpg)

## Features

- **Zero dependencies / zero external requests.** Brand icons are inline SVG (no icon-font
  CDN), so first paint isn't blocked by a third party.
- **Installable PWA.** Web app manifest + service worker → add-to-home-screen and full
  offline support after the first visit.
- **Share button.** Native share sheet on mobile (Web Share API) with a copy-to-clipboard
  fallback + toast on desktop.
- **SEO-ready.** Canonical URL, Open Graph, Twitter Card, and JSON-LD `Organization`
  structured data (`sameAs` links every social profile to one brand entity).
- **Accessible & responsive.** Semantic landmarks, `aria-label`s, visible focus rings,
  fluid `clamp()` sizing, safe-area insets, `prefers-reduced-motion` support.
- **Polished.** Animated aurora background, staggered button entrance, and subtle
  micro-interactions — all motion-safe.

## Structure

```
index.html          Markup + all meta / structured data
style.css           All styling (dark theme, animations, print styles)
app.js              Year, share button, service-worker registration
sw.js               Service worker (offline cache)
site.webmanifest    PWA manifest
wegounplanned.jpg   Logo (also OG image + favicon fallback)
icons/              Generated PWA icons (192, 512, maskable, apple-touch, favicons)
404.html            Friendly not-found page
robots.txt          Crawl directives + sitemap pointer
sitemap.xml         Single-URL sitemap
```

## Deploy (GitHub Pages)

1. Push the branch and enable Pages (Settings → Pages → deploy from branch).
2. The site is served at `https://nelessx.github.io/We-go-unplanned/`.

> **Configuration:** the canonical/OG/sitemap URLs and `sw.js` scope assume that GitHub
> Pages path. If you move to a **custom domain**, update the absolute URLs in
> `index.html` (`<link rel="canonical">`, `og:url`, `og:image`, `twitter:image`,
> JSON-LD `url`/`logo`), `robots.txt`, and `sitemap.xml`.

## Updating the icons

Icons in `icons/` are generated from `wegounplanned.jpg`. To regenerate after changing the
logo, run a small [sharp](https://sharp.pixelplumbing.com/) script (see project notes) or
any image tool to produce 192/512/maskable-512/apple-touch (180)/favicon (32,16) PNGs.

## Cache busting

When you change `style.css`, `app.js`, or any precached asset, bump the `CACHE` version in
[`sw.js`](sw.js) (e.g. `wgu-v1` → `wgu-v2`) so returning visitors get the update.

---

© We Go Unplanned. All rights reserved.
