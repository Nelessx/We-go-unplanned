"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

/* Rotating measurement ring — 60 ticks (minor + every-5th major). This is the
   layer that slowly turns, reading as a live precision instrument. */
function TickRing() {
  const total = 72;
  const ticks = [];
  for (let i = 0; i < total; i++) {
    const major = i % 6 === 0;
    const len = major ? 4.8 : 2.4;
    ticks.push(
      <line
        key={i}
        x1={50}
        y1={2}
        x2={50}
        y2={2 + len}
        transform={`rotate(${(360 / total) * i} 50 50)`}
        stroke="currentColor"
        strokeWidth={major ? 0.95 : 0.55}
        strokeLinecap="round"
        opacity={major ? 0.74 : 0.38}
      />,
    );
  }
  return (
    <svg viewBox="0 0 100 100" className="emblem-ticks" aria-hidden="true">
      {ticks}
    </svg>
  );
}

/* Static compass rose — fixed cardinal anchors + N·E·S·W. Stays put while the
   tick ring turns beneath it, so the compass always reads true. */
function Rose() {
  const marks: [string, number, number][] = [
    ["N", 50, 12],
    ["E", 88, 52],
    ["S", 50, 88],
    ["W", 12, 52],
  ];
  return (
    <svg viewBox="0 0 100 100" className="emblem-rose" aria-hidden="true">
      {/* fine chapter ring framing the rotating ticks */}
      <circle
        cx={50}
        cy={50}
        r={41}
        fill="none"
        stroke="currentColor"
        strokeWidth={0.5}
        opacity={0.22}
      />
      {marks.map(([c, x, y]) => (
        <text
          key={c}
          x={x}
          y={y}
          textAnchor="middle"
          dominantBaseline="central"
          fontSize={4.8}
          fontWeight={700}
          letterSpacing="0.3"
          fill="#f3ebdd"
          stroke="#0b0a08"
          strokeWidth={1.1}
          paintOrder="stroke"
          strokeLinejoin="round"
          opacity={0.95}
          style={{ fontFamily: "var(--font-space-mono), monospace" }}
        >
          {c}
        </text>
      ))}
    </svg>
  );
}

export default function Emblem({
  size = "clamp(120px, 22vw, 172px)",
  priority = false,
  className = "",
}: {
  size?: string;
  priority?: boolean;
  className?: string;
}) {
  const reduce = useReducedMotion();

  return (
    <div className={`emblem ${className}`} style={{ width: size, height: size }}>
      <motion.div
        className="emblem-ticks-wrap"
        aria-hidden="true"
        initial={reduce ? false : { opacity: 0, scale: 0.92, rotate: -8 }}
        animate={reduce ? { opacity: 1 } : { opacity: 1, scale: 1, rotate: 360 }}
        transition={
          reduce
            ? { duration: 0.4 }
            : {
                rotate: { duration: 80, ease: "linear", repeat: Infinity },
                opacity: { duration: 1, ease: "easeOut" },
                scale: { duration: 1.1, ease: [0.22, 1, 0.36, 1] },
              }
        }
      >
        <TickRing />
      </motion.div>

      <div className="emblem-rose-wrap" aria-hidden="true">
        <Rose />
      </div>

      <div className="emblem-ring" style={{ width: "80%", height: "80%" }}>
        <Image
          src="/wegounplanned.jpg"
          alt="We Go Unplanned logo"
          width={206}
          height={206}
          priority={priority}
          sizes="172px"
        />
      </div>
    </div>
  );
}
