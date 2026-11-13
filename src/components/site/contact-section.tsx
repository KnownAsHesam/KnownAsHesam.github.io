"use client";

/* ══════════════════════════════════════════════════════════════
   Contact — one paper sticker card per social platform.
   All seven: X, Instagram, GitHub, Telegram, Discord, Threads
   and VibeCoders.
   ══════════════════════════════════════════════════════════════ */

import { motion } from "framer-motion";
import { ArrowUpRight, Heart } from "lucide-react";
import { Reveal, SectionLabel } from "./primitives";
import { SOCIALS } from "@/lib/socials";

export function ContactSection() {
  return (
    <section id="contact" className="desktop-anchor relative scroll-mt-16 py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-6 sm:px-10">
        <SectionLabel index="04" title="CONTACT" center />
        <Reveal className="mt-6">
          <h2 className="text-center font-script text-[2.9rem] leading-[1.02] text-[#16130e] sm:text-[3.9rem]">
            got an idea?
            <br />
            <span className="relative inline-block text-[#e0218a]">
              let&apos;s vibe.
              <svg
                aria-hidden
                viewBox="0 0 140 14"
                preserveAspectRatio="none"
                className="absolute -bottom-2 left-0 h-3.5 w-full text-[#e0218a]/70"
              >
                <path
                  d="M4 10 C 40 2, 90 2, 136 8"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
            </span>
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mx-auto mt-7 flex max-w-md items-center justify-center gap-2 text-center font-pixel text-[9px] tracking-[0.18em] text-[#16130e]/60 sm:text-[10px]">
            <Heart className="h-3.5 w-3.5 text-[#e0218a]" fill="currentColor" />
            ONE DM AWAY — PICK YOUR PLATFORM
          </p>
        </Reveal>

        {/* mobile: compact 2-per-row grid · desktop: wrapped row.
            rotations are kept gentle (±1.2°) so rotated corners
            can never collide with neighbours or their shadows. */}
        <div className="mt-10 grid grid-cols-2 gap-3 sm:mt-14 sm:flex sm:flex-wrap sm:justify-center sm:gap-5">
          {SOCIALS.map((s, i) => (
            <motion.a
              key={s.name}
              href={s.url}
              target="_blank"
              rel="noreferrer"
              whileHover={{ y: -6, rotate: 0 }}
              style={{ rotate: i % 2 === 0 ? -1.2 : 1.2 }}
              className="group flex w-full flex-col items-center gap-2 rounded-2xl border-2 border-[#16130e]/85 bg-white p-4 text-center shadow-[2px_3px_0_rgba(22,19,14,0.75)] transition-shadow duration-300 hover:shadow-[4px_6px_0_rgba(22,19,14,0.9)] sm:w-[158px] sm:gap-3 sm:p-5 last:col-span-2 sm:last:col-span-1"
            >
              <span
                className="flex h-9 w-9 items-center justify-center rounded-lg border-2 border-[#16130e]/60 transition-transform duration-300 group-hover:scale-110 sm:h-11 sm:w-11"
                style={{ backgroundColor: `${s.accent}22`, color: s.accent }}
              >
                <s.icon className="h-4 w-4 sm:h-5 sm:w-5" />
              </span>
              <span>
                <span className="block text-[13px] font-bold text-[#16130e] sm:text-sm">
                  {s.name}
                </span>
                <span className="mt-0.5 block font-mono text-[10px] text-[#16130e]/50 sm:text-[11px]">
                  {s.handle}
                </span>
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#16130e]/40 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#16130e] sm:h-4 sm:w-4" />
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
