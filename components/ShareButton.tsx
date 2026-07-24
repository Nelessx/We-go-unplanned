"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { fadeUp } from "@/lib/motion";
import { ShareIcon } from "./icons";
import { site } from "@/lib/site";

export default function ShareButton() {
  const [toast, setToast] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const flash = useCallback((msg: string) => {
    setToast(msg);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(null), 2200);
  }, []);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  const onShare = useCallback(async () => {
    const url = typeof window !== "undefined" ? window.location.href : site.url;
    const data = {
      title: site.name,
      text: "Follow We Go Unplanned across every platform.",
      url,
    };
    if (navigator.share) {
      try {
        await navigator.share(data);
        return;
      } catch {
        return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      flash("Link copied to clipboard");
    } catch {
      flash("Copy this link: " + url);
    }
  }, [flash]);

  return (
    <>
      <motion.button
        type="button"
        variants={fadeUp}
        onClick={onShare}
        aria-label="Share this page"
        className="group inline-flex min-h-[44px] items-center gap-2.5 rounded-full border border-line bg-[linear-gradient(180deg,rgba(244,237,225,0.055),rgba(244,237,225,0.018))] px-5 text-[13px] font-semibold tracking-wide text-muted outline-none shadow-[inset_0_1px_0_0_rgba(206,220,236,0.09),0_1px_2px_0_rgba(4,6,11,0.45),0_10px_22px_-14px_rgba(4,6,11,0.7)] transition-[color,background,box-shadow,border-color,transform] duration-300 hover:-translate-y-px hover:border-[color-mix(in_srgb,var(--color-brass)_50%,transparent)] hover:bg-[linear-gradient(180deg,rgba(244,237,225,0.08),rgba(244,237,225,0.028))] hover:text-ink hover:shadow-[inset_0_1px_0_0_rgba(206,220,236,0.14),inset_0_-12px_18px_-16px_rgba(238,146,66,0.18),0_2px_4px_0_rgba(4,6,11,0.45),0_16px_30px_-16px_rgba(4,6,11,0.74)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brass)]"
      >
        <ShareIcon className="h-[16px] w-[16px] text-brass transition-transform duration-300 group-hover:-rotate-6" />
        Share
      </motion.button>

      <AnimatePresence>
        {toast && (
          <motion.div
            key="toast"
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 22, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: 14, x: "-50%" }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
            className="fixed bottom-[max(24px,env(safe-area-inset-bottom))] left-1/2 z-50 max-w-[90vw] rounded-xl border border-line bg-surface px-5 py-3 text-center text-sm font-medium text-ink shadow-[0_16px_44px_rgba(0,0,0,0.55)]"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
