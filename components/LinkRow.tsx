"use client";

import type { CSSProperties } from "react";
import { motion } from "framer-motion";
import { fadeUp } from "@/lib/motion";
import { socialIcons, ArrowUpRightIcon } from "./icons";
import type { SocialLink } from "@/lib/site";

export default function LinkRow({
  link,
  index,
}: {
  link: SocialLink;
  index: number;
}) {
  const Icon = socialIcons[link.key];

  return (
    <motion.li variants={fadeUp} className="list-none">
      <a
        href={link.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open We Go Unplanned on ${link.label} (${link.handle})`}
        className="row group flex items-center gap-3.5 rounded-2xl px-4 py-3.5 sm:px-5 sm:py-4"
        style={
          {
            "--row-color": link.color,
            "--row-glow": link.glow,
          } as CSSProperties
        }
      >
        <span className="row-num hidden shrink-0 min-[380px]:block" aria-hidden="true">
          {String(index + 1).padStart(2, "0")}
        </span>

        <span
          className="row-chip flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
          aria-hidden="true"
        >
          <Icon className="h-[21px] w-[21px]" />
        </span>

        <span className="flex min-w-0 flex-col gap-0.5">
          <span className="text-[15px] font-semibold leading-none tracking-tight text-ink">
            {link.label}
          </span>
          <span className="row-handle truncate leading-none">{link.handle}</span>
        </span>

        <ArrowUpRightIcon className="row-arrow ml-auto h-[17px] w-[17px] shrink-0" />
      </a>
    </motion.li>
  );
}
