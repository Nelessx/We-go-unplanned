import type { CSSProperties } from "react";

// Ambient "dusk-to-night sky" behind the content. Pure CSS motion (transform +
// opacity only → composite-only, idle repaint ~0). No client JS. Star positions
// are generated once at module scope from a seeded PRNG, so server and client
// render byte-identical markup (no hydration mismatch, no Math.random at render).

function mulberry32(seed: number) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type Star = {
  x: number; // vw
  y: number; // vh
  s: number; // px
  o: number; // base opacity
  tw: boolean; // twinkles?
  dur: number; // s
  delay: number; // s (negative → pre-populated)
  bright: boolean;
  c: string | null; // star-colour tint (warm giant / blue-white) or null = default cool-white
};

const STARS: Star[] = (() => {
  const rnd = mulberry32(0x5eed_2607);
  const N = 96;
  const arr: Star[] = [];
  for (let i = 0; i < N; i++) {
    const bright = i < 11;
    const x = Math.round((1.5 + rnd() * 97) * 100) / 100;
    // bias density toward the dark upper sky (stars wash out near the bright horizon)
    const y = Math.round((4 + Math.pow(rnd(), 1.3) * 55) * 100) / 100;
    const s = bright
      ? Math.round((1.7 + rnd() * 1.3) * 100) / 100
      : Math.round((0.9 + rnd() * 1.15) * 100) / 100;
    const o = bright
      ? Math.round((0.55 + rnd() * 0.2) * 100) / 100
      : Math.round((0.26 + rnd() * 0.24) * 100) / 100;
    const tw = bright || rnd() < 0.55;
    const dur = Math.round((5 + rnd() * 6.5) * 10) / 10;
    const delay = Math.round(-rnd() * dur * 10) / 10;
    // real star colours: ~14% warm giants, ~8% hot blue-white, rest cool-white
    const h = rnd();
    const c = h < 0.14 ? "#ebd3a2" : h < 0.22 ? "#e9f1ff" : null;
    arr.push({ x, y, s, o, tw, dur, delay, bright, c });
  }
  return arr;
})();

export default function Atmosphere() {
  return (
    <>
      {/* Warm key light: breathes + drifts the existing golden-hour glow */}
      <div className="wx-keylight" aria-hidden="true" />

      {/* Faint Milky Way haze for depth */}
      <div className="wx-galaxy" aria-hidden="true" />

      {/* Soft crescent moon up in the empty corner */}
      <div className="wx-moon" aria-hidden="true">
        <div className="wx-moon-glow" />
        <div className="wx-moon-body" />
      </div>

      {/* Cold starfield, masked to the empty upper band */}
      <div className="wx-stars" aria-hidden="true">
        {STARS.map((st, i) => (
          <span
            key={i}
            className={`wx-star${st.tw ? " wx-tw" : ""}${st.bright ? " wx-bright" : ""}`}
            style={
              {
                left: `${st.x}vw`,
                top: `${st.y}vh`,
                width: `${st.s}px`,
                height: `${st.s}px`,
                "--o": st.o,
                "--dur": `${st.dur}s`,
                "--delay": `${st.delay}s`,
                ...(st.c ? { background: st.c } : {}),
              } as CSSProperties
            }
          />
        ))}
      </div>

      {/* One rare, brief shooting star — the single sanctioned "event" */}
      <div className="wx-shooter" aria-hidden="true" />

      {/* Thin mist hazing the ridgeline base */}
      <div className="wx-mist wx-mist-far" aria-hidden="true" />
      <div className="wx-mist wx-mist-near" aria-hidden="true" />
    </>
  );
}
