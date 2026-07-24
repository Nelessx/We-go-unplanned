import type { CSSProperties } from "react";
import Link from "next/link";
import type { Metadata } from "next";
import Background from "@/components/Background";
import Atmosphere from "@/components/Atmosphere";
import Emblem from "@/components/Emblem";

export const metadata: Metadata = {
  title: "Took an unplanned turn | We Go Unplanned",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <>
      <Background />
      <Atmosphere />
      <main className="relative z-10 mx-auto flex min-h-svh max-w-[560px] flex-col items-center justify-center px-6 pt-[max(44px,env(safe-area-inset-top))] pb-[max(44px,env(safe-area-inset-bottom))] text-center">
        <p className="eyebrow">Error 404</p>

        <div className="mt-8">
          <Emblem size="clamp(108px, 26vw, 140px)" />
        </div>

        <h1 className="mt-8 font-display text-[clamp(30px,8vw,48px)] font-semibold leading-[1.02] tracking-tight text-ink">
          Took an <span className="font-normal italic text-brass">unplanned</span> turn
        </h1>
        <p className="mt-4 max-w-[34ch] text-[15px] leading-relaxed text-muted">
          This road doesn&apos;t exist. Even we didn&apos;t plan for that.
        </p>

        <Link
          href="/"
          className="row mt-9 inline-flex min-h-[48px] items-center gap-2.5 rounded-full px-6 text-[14px] font-semibold text-ink"
          style={
            {
              "--row-color": "#d9a441",
              "--row-glow": "rgba(217,164,65,0.3)",
            } as CSSProperties
          }
        >
          <svg
            viewBox="0 0 24 24"
            width="18"
            height="18"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-brass"
            aria-hidden="true"
          >
            <path d="M3 11l9-8 9 8" />
            <path d="M5 10v10a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V10" />
          </svg>
          Back to home
        </Link>
      </main>
    </>
  );
}
