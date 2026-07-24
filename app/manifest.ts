import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: site.shortName,
    description: site.description,
    start_url: "/?source=pwa",
    scope: "/",
    display: "standalone",
    orientation: "any",
    background_color: "#0C141A",
    theme_color: "#0C141A",
    lang: "en",
    categories: ["travel", "lifestyle", "entertainment"],
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      {
        src: "/icons/icon-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
    screenshots: [
      {
        src: "/icons/screenshot-narrow.png",
        sizes: "412x915",
        type: "image/png",
        form_factor: "narrow",
        label: "We Go Unplanned link hub",
      },
    ],
    // No `shortcuts`: manifest shortcut URLs must stay within `scope` (same-origin),
    // so they can't deep-link to external social profiles — the browser rejects those
    // ("property 'url' ignored, should be within scope"). Omitting them keeps it valid.
  };
}
