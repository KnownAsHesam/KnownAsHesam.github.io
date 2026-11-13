"use client";

/* ══════════════════════════════════════════════════════════════
   Marquee — a strip of washi tape crossing the notebook page,
   pixel words with marker highlights and sparkle separators.
   ══════════════════════════════════════════════════════════════ */

import { Sparkle } from "lucide-react";

const MARQUEE_ITEMS = [
  "NO SERVERS",
  "JUST VIBES",
  "AI BUILDER",
  "VIBE CODER",
  "CREATOR",
  "MADE IN IRAN",
  "LIVE PROJECTS",
  "SHARING THE PROCESS",
];

const MARQUEE_SPARK_COLORS = ["#f5c518", "#e0218a", "#4cc3f7", "#ff5c1a"];

function MarqueeRow({ hidden = false }: { hidden?: boolean }) {
  return (
    <div aria-hidden={hidden} className="marquee-track flex w-max shrink-0 items-center">
      {MARQUEE_ITEMS.map((t, i) => (
        <span key={`${t}-${i}`} className="flex items-center">
          <span
            className={`whitespace-nowrap px-5 font-pixel text-[11px] tracking-[0.1em] sm:text-[13px] ${
              i % 2 === 0
                ? "text-[#16130e]"
                : "-rotate-1 bg-[#f5c518]/70 px-4 py-0.5 text-[#16130e]"
            }`}
          >
            {t}
          </span>
          <Sparkle
            className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4"
            style={{ color: MARQUEE_SPARK_COLORS[i % MARQUEE_SPARK_COLORS.length] }}
            fill="currentColor"
          />
        </span>
      ))}
    </div>
  );
}

export function Marquee() {
  return (
    <section aria-hidden className="relative py-8 sm:py-10">
      {/* contained inside the notebook sheet (no desk bleed) with a
          slight scrapbook tilt + soft fades so the text never cuts
          mid-word at the edges */}
      <div className="marquee-pause mx-auto w-[99%] -rotate-[1.2deg] overflow-hidden border-y-2 border-dashed border-[#e3b93b]/60 bg-[rgba(245,197,24,0.14)] py-3.5 shadow-[0_3px_14px_-8px_rgba(22,19,14,0.35)] [mask-image:linear-gradient(to_right,transparent,black_7%,black_93%,transparent)]">
        <div className="flex overflow-hidden">
          <MarqueeRow />
          <MarqueeRow hidden />
        </div>
      </div>
    </section>
  );
}
