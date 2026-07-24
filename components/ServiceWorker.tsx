"use client";

import { useEffect } from "react";

export default function ServiceWorker() {
  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;
    if (process.env.NODE_ENV !== "production") return; // avoid caching the dev server
    // Register directly on mount (the effect runs post-hydration). This is
    // more reliable than gating on the `load` event, which may already have
    // fired — or, with a heavy asset set, fire late.
    const id = window.setTimeout(() => {
      navigator.serviceWorker.register("/sw.js").catch(() => {
        /* offline support is progressive — page works fully without it */
      });
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

  return null;
}
