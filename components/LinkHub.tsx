"use client";

import { useState } from "react";
import { motion, MotionConfig } from "framer-motion";
import { container, containerLite, fadeUp, wordUp, scaleIn } from "@/lib/motion";
import { site, socialLinks } from "@/lib/site";
import Emblem from "./Emblem";
import LinkRow from "./LinkRow";
import ShareButton from "./ShareButton";

export default function LinkHub() {
  const year = new Date().getFullYear();

  // Snappier cascade on touch devices; measured on desktop. Read once — timing
  // only, so no hydration mismatch (hidden state is identical either way).
  const [lite] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(pointer: coarse)").matches,
  );

  return (
    <MotionConfig reducedMotion="user">
      <motion.main
        variants={lite ? containerLite : container}
        initial="hidden"
        animate="show"
        className="relative z-10 mx-auto grid min-h-svh w-full max-w-[1080px] content-center items-center gap-y-8 px-6 pt-[max(32px,env(safe-area-inset-top))] pb-[max(32px,env(safe-area-inset-bottom))] sm:gap-y-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-x-16 lg:px-10 lg:py-10"
      >
        {/* Brand panel -------------------------------------------------- */}
        <section className="relative flex flex-col items-center text-center lg:items-start lg:text-left">
          <motion.div variants={scaleIn} className="relative">
            <Emblem priority size="clamp(104px, 24vw, 200px)" />
          </motion.div>

          <h1
            id="profile-title"
            className="mt-7 font-display text-[clamp(34px,8vw,64px)] font-semibold leading-[0.96] tracking-[-0.01em] text-ink"
          >
            <motion.span
              variants={wordUp}
              className="block [text-shadow:0_1px_2px_rgba(4,6,11,0.5)]"
            >
              We Go
            </motion.span>
            <motion.span
              variants={wordUp}
              className="block font-normal italic text-brass [text-shadow:0_0_22px_rgba(230,138,60,0.22),0_1px_2px_rgba(4,6,11,0.4)]"
            >
              Unplanned
            </motion.span>
          </h1>

          <motion.p
            variants={fadeUp}
            className="mt-4 max-w-[30ch] text-balance text-[clamp(14px,3.4vw,16px)] leading-relaxed text-muted text-shadow-soft"
          >
            {site.tagline}
          </motion.p>

          <motion.div variants={fadeUp} aria-hidden="true" className="rule-accent mt-6" />
        </section>

        {/* Links panel -------------------------------------------------- */}
        <section
          aria-label="Social links"
          className="mx-auto w-full max-w-[480px] lg:mx-0 lg:max-w-[430px] lg:justify-self-end links-seam lg:pl-16"
        >
          <motion.div
            variants={fadeUp}
            className="mb-5 flex justify-center lg:justify-start"
          >
            <p className="eyebrow eyebrow-flush-lg">Follow Along</p>
          </motion.div>

          <motion.ul
            variants={lite ? containerLite : container}
            role="list"
            className="flex flex-col gap-2.5 sm:gap-3"
          >
            {socialLinks.map((link, i) => (
              <LinkRow key={link.key} link={link} index={i} />
            ))}
          </motion.ul>

          <motion.div variants={fadeUp} className="mt-7">
            <div className="hairline" />
            <div className="mt-5 flex items-center justify-between gap-4">
              <ShareButton />
              <p
                suppressHydrationWarning
                className="text-[12px] tracking-wide text-muted"
              >
                © {year} {site.name}
              </p>
            </div>
          </motion.div>
        </section>
      </motion.main>
    </MotionConfig>
  );
}
