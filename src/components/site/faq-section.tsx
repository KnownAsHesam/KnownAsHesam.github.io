"use client";

/* ══════════════════════════════════════════════════════════════
   FAQ — paper accordion cards, one open at a time. Two fresh
   questions about the new platforms (Threads / VibeCoders).
   ══════════════════════════════════════════════════════════════ */

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { Reveal, SectionLabel } from "./primitives";

const FAQS = [
  {
    q: "What is «vibe coding» anyway?",
    a: "Building software by describing what you want to AI, then iterating live — the taste, the direction and the shipping stay human. Every project on this page is built exactly that way.",
  },
  {
    q: "Are the projects actually live?",
    a: "Yes — no screenshots, no mockups. Every strip in the Live work section links straight out to a real project running on GitHub Pages right now.",
  },
  {
    q: "What powers this site?",
    a: "Next.js + Tailwind, exported to plain static files and served by GitHub Pages. No servers, no databases, no tracking — it loads fast anywhere on earth.",
  },
  {
    q: "Where do you hang out online?",
    a: "X, Threads and VibeCoders — same handle everywhere: @knownashesam. Telegram for KnownTalks, Discord for the gang. DMs are open.",
  },
  {
    q: "Can we build something together?",
    a: "That's the idea. DM me on X, Telegram or Threads with what you're making — I answer fast and I love weird ideas.",
  },
  {
    q: "Can I use your code?",
    a: "Most experiments are open-source under MIT. Grab it from GitHub, remix it, make it yours — just show me what you shipped.",
  },
  {
    q: "Who is KnownAsHesam?",
    a: "A builder from Iran shipping AI-made projects in public — the profile card above holds the full story.",
  },
];

export function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="desktop-anchor relative scroll-mt-16 py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-6 sm:px-8">
        <SectionLabel index="03" title="FAQ" center />
        <Reveal className="mt-6">
          <h2 className="text-center font-script text-[2.6rem] leading-none text-[#16130e] sm:text-[3.4rem]">
            stuff people{" "}
            <span className="relative inline-block text-[#e0218a]">
              keep asking
              <svg
                aria-hidden
                viewBox="0 0 120 12"
                preserveAspectRatio="none"
                className="absolute -bottom-1 left-0 h-2.5 w-full text-[#e0218a]/70"
              >
                <path
                  d="M3 8 C 30 2, 70 2, 117 6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
            </span>
          </h2>
        </Reveal>

        <div className="mt-12 flex flex-col gap-3">
          {FAQS.map((item, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={item.q} delay={Math.min(i * 0.05, 0.2)}>
                <div
                  className={`overflow-hidden rounded-2xl border-2 bg-white transition-[box-shadow,transform] duration-300 ${
                    isOpen
                      ? "-translate-y-0.5 border-[#16130e] shadow-[4px_5px_0_rgba(22,19,14,0.85)]"
                      : "border-[#16130e]/80 shadow-[2px_3px_0_rgba(22,19,14,0.7)] hover:-translate-y-0.5 hover:shadow-[4px_5px_0_rgba(22,19,14,0.85)]"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                  >
                    <span className="text-sm font-bold text-[#16130e] sm:text-base">
                      {item.q}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.25, ease: "easeOut" }}
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 transition-colors duration-300 ${
                        isOpen
                          ? "border-[#16130e] bg-[#f5c518] text-[#16130e]"
                          : "border-[#16130e]/60 bg-white text-[#16130e]/60"
                      }`}
                    >
                      <Plus className="h-4 w-4" strokeWidth={2.6} />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-panel-${i}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-5 text-sm leading-relaxed text-[#16130e]/70 sm:px-6 sm:pb-6">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
