"use client";

/* ══════════════════════════════════════════════════════════════
   Footer — sticks to the bottom of the sheet on short pages,
   pushed down naturally when content overflows (mt-auto).
   On touch devices the extra bottom padding keeps the floating
   dock from covering it; on desktops (no bottom dock) the
   .dockless-end class relaxes that safety pad.
   ══════════════════════════════════════════════════════════════ */

import { ArrowUp } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-auto border-t-2 border-dashed border-[#16130e]/25 pt-9">
      <div className="dockless-end mx-auto flex max-w-5xl flex-col items-center gap-2.5 px-6 pb-32 text-center sm:px-10">
        <a
          href="#top"
          aria-label="Back to top"
          className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#16130e]/60 bg-white text-[#16130e]/70 transition-all duration-300 hover:-translate-y-1 hover:border-[#16130e] hover:bg-[#f5c518] hover:text-[#16130e]"
        >
          <ArrowUp className="h-4 w-4" strokeWidth={2.6} />
        </a>
        <p className="font-script text-[1.35rem] leading-none text-[#16130e]/85">
          made with <span className="text-[#e0218a]">♥</span> &amp; vibes in iran
        </p>
        <p className="font-pixel text-[8px] tracking-[0.2em] text-[#16130e]/75 sm:text-[9px]">
          KNOWNASHESAM — ALL VIBES RESERVED · © {new Date().getFullYear()}
        </p>
        <p className="font-mono text-[11px] text-[#16130e]/55">
          no servers · no databases · just vibes
        </p>
      </div>
    </footer>
  );
}
