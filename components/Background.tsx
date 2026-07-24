// Static, GPU-cheap warm-dusk atmosphere — gradients, grain, a faint
// topographic ridgeline and editorial column rules. Paints once, no repaint.
export default function Background() {
  return (
    <>
      <div className="scene" aria-hidden="true" />
      <div className="scene-vignette" aria-hidden="true" />
      <div className="scene-rules" aria-hidden="true">
        <span />
      </div>
      <svg
        className="ridgeline"
        aria-hidden="true"
        viewBox="0 0 1440 300"
        preserveAspectRatio="xMidYMax slice"
      >
        {/* far range — hazy, light, cool: atmospheric perspective (distant) */}
        <path
          fill="#3c4a5a"
          opacity="0.42"
          d="M0 104 L120 80 L240 100 L360 66 L480 92 L600 60 L720 86 L840 64 L960 90 L1080 70 L1200 96 L1320 72 L1440 92 L1440 300 L0 300 Z"
        />
        {/* mid range — dark teal-slate */}
        <path
          fill="#16232b"
          opacity="0.9"
          d="M0 158 L160 134 L300 158 L440 122 L560 152 L700 116 L860 148 L1000 120 L1160 154 L1300 126 L1440 152 L1440 300 L0 300 Z"
        />
        {/* near range — warm near-black silhouette */}
        <path
          fill="#070605"
          opacity="1"
          d="M0 214 L180 190 L360 212 L520 182 L680 210 L840 178 L1000 206 L1180 184 L1360 208 L1440 198 L1440 300 L0 300 Z"
        />
      </svg>
      <div className="grain" aria-hidden="true" />
    </>
  );
}
