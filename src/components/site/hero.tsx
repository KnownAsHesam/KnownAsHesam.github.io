"use client";

/* ══════════════════════════════════════════════════════════════
   Hero — "my name is" script, the pixel name inside a hand-drawn
   orange marker box, sticker tags, avatar circle stickers, a
   bold tagline and the CTA pair. Pure scrapbook.
   ══════════════════════════════════════════════════════════════ */

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowDown, MousePointerClick, Sparkle } from "lucide-react";
import { SketchBox, Sticker } from "./primitives";

export function Hero() {
  return (
    <section className="hero-section relative flex min-h-[92svh] flex-col justify-center overflow-hidden pb-28 pt-14 sm:pb-24">
      {/* faint dotted patch behind the name — like pencil grid marks.
          .hero-patch lets ScrollTrigger lag it behind the scroll */}
      <div
        aria-hidden
        className="hero-patch pointer-events-none absolute inset-x-0 top-[16%] h-[46%] bg-[radial-gradient(rgba(22,19,14,0.07)_1px,transparent_1.4px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_70%_70%_at_50%_40%,black,transparent)]"
      />

      {/* corner doodles — data-drift drives each one's
          ScrollTrigger parallax rate (px, signed) */}
      <span aria-hidden data-drift="90" className="hero-doodle absolute left-[7%] top-[16%] hidden font-script text-3xl text-[#16130e]/35 md:block">
        +
      </span>
      <span aria-hidden data-drift="-70" className="hero-doodle absolute right-[9%] top-[13%] hidden font-script text-2xl text-[#e0218a]/45 md:block">
        ✦
      </span>
      <span aria-hidden data-drift="130" className="hero-doodle absolute bottom-[24%] left-[5%] hidden h-4 w-4 rounded-full border-2 border-[#4cc3f7]/70 md:block" />
      <span aria-hidden data-drift="-110" className="hero-doodle absolute bottom-[30%] right-[6%] hidden h-2.5 w-2.5 rounded-full bg-[#f5c518] md:block" />

      {/* avatar circle stickers — flanking the pixel name, in-flow so
          they can never collide with the text at any viewport */}
      <div className="relative mx-auto w-full max-w-5xl px-6 sm:px-10">
        {/* the intro line */}
        <motion.p
          initial={{ opacity: 0, y: 14, rotate: -3 }}
          animate={{ opacity: 1, y: 0, rotate: -2 }}
          transition={{ delay: 0.05, type: "spring", stiffness: 160, damping: 16 }}
          className="flex items-center gap-2.5 font-script text-[1.9rem] leading-none text-[#16130e]/85 sm:text-[2.4rem]"
        >
          my name is
          <motion.span
            animate={{ rotate: [0, 14, 0], scale: [1, 1.25, 1] }}
            transition={{ repeat: Infinity, duration: 4.5 }}
            className="text-[#e0218a]"
          >
            <Sparkle className="h-5 w-5 sm:h-6 sm:w-6" fill="currentColor" />
          </motion.span>
        </motion.p>

        {/* the pixel name inside the marker box, with avatar stickers beside it */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.12, type: "spring", stiffness: 150, damping: 18 }}
          className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-4 xl:gap-x-6"
        >
          <motion.a
            href="#about"
            aria-label="About KnownAsHesam"
            className="relative hidden shrink-0 xl:block"
            animate={{ y: [0, -11, 0], rotate: [-7, -5, -7] }}
            transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
          >
            <span className="relative block h-[72px] w-[72px] overflow-hidden rounded-full border-[3px] border-[#ff5c1a] bg-[#e7e4db] shadow-[3px_4px_0_rgba(22,19,14,0.75)]">
              <Image src="/images/profile.jpg" alt="KnownAsHesam avatar" fill sizes="72px" className="object-cover" />
            </span>
            <span className="absolute -top-6 left-1 rotate-[8deg] whitespace-nowrap font-script text-lg leading-none text-[#16130e]/80">
              it&apos;s me!
            </span>
          </motion.a>

          <SketchBox className="px-5 py-4 sm:px-7 sm:py-6">
            <h1 className="hero-name font-pixel text-[clamp(1.2rem,6.4vw,3.7rem)] font-bold leading-[1.3] tracking-[0.05em] text-[#16130e]">
              KnownAsHesam<span className="text-[#f5c518]" style={{ WebkitTextStroke: "1.5px #16130e" }}>.</span>
            </h1>
          </SketchBox>

          <motion.a
            href="#projects"
            aria-label="Jump to projects"
            className="relative hidden shrink-0 xl:block"
            animate={{ y: [0, -9, 0], rotate: [6, 8, 6] }}
            transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 0.8 }}
          >
            <span className="relative block h-[52px] w-[52px] overflow-hidden rounded-full border-[3px] border-[#16130e] bg-[#e7e4db] shadow-[3px_4px_0_rgba(22,19,14,0.75)]">
              <Image src="/images/profile.jpg" alt="" fill sizes="52px" className="object-cover" />
            </span>
            <span className="absolute -bottom-4 -right-7 font-script text-lg leading-none text-[#e0218a]/85">
              hi!
            </span>
          </motion.a>
        </motion.div>

        {/* sticker row */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.32, type: "spring", stiffness: 170, damping: 18 }}
          className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-3"
        >
          <motion.span animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 4.4, ease: "easeInOut" }}>
            <Sticker bg="#46d5a2" className="-rotate-2">AI BUILDER</Sticker>
          </motion.span>
          <motion.span animate={{ y: [0, -6, 0] }} transition={{ repeat: Infinity, duration: 5.2, ease: "easeInOut", delay: 0.5 }}>
            <Sticker bg="#f5c518" className="rotate-1">VIBE CODER</Sticker>
          </motion.span>
          <motion.span animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay: 1 }}>
            <Sticker bg="#e0218a" className="rotate-[-1.5deg]">CREATOR 🕊️</Sticker>
          </motion.span>
          <span className="flex items-center gap-1.5">
            <span className="font-script text-[1.35rem] leading-none text-[#16130e]/85">made in iran</span>
            <svg aria-hidden viewBox="0 0 60 24" className="h-4 w-14 text-[#16130e]/70">
              <path
                d="M2 14 C 18 4, 40 4, 52 12 M52 12 l-6 -6 M52 12 l-8 3"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </motion.div>

        {/* tagline */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.42, duration: 0.5 }}
          className="mt-9 max-w-xl text-lg font-medium leading-relaxed text-[#16130e]/90 sm:text-xl"
        >
          I build things with AI and share the whole process.
          <span className="mt-1 block text-[15px] font-normal leading-relaxed text-[#16130e]/60 sm:text-base">
            made in Iran, shipped to the internet — everything below runs{" "}
            <span className="rounded bg-[#f5c518]/70 px-1 font-semibold text-[#16130e]">live</span>, right
            now.
          </span>
        </motion.p>

        {/* CTA pair */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.52, type: "spring", stiffness: 170, damping: 18 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <motion.a
            href="#projects"
            whileHover={{ y: -3, rotate: -1 }}
            whileTap={{ scale: 0.96 }}
            className="inline-flex items-center gap-2.5 rounded-full border-2 border-[#16130e] bg-[#16130e] px-6 py-3 font-pixel text-[10px] tracking-[0.18em] text-[#fbf8ef] shadow-[3px_4px_0_rgba(22,19,14,0.35)] transition-colors duration-300 hover:bg-[#f5c518] hover:text-[#16130e] sm:text-[11px]"
          >
            SEE THE WORK
            <motion.span animate={{ y: [0, 4, 0] }} transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}>
              <ArrowDown className="h-4 w-4" strokeWidth={2.6} />
            </motion.span>
          </motion.a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full border-2 border-dashed border-[#16130e]/40 px-5 py-2.5 font-pixel text-[10px] tracking-[0.18em] text-[#16130e]/70 transition-colors duration-300 hover:border-[#e0218a] hover:text-[#e0218a] sm:text-[11px]"
          >
            <MousePointerClick className="h-4 w-4" strokeWidth={2.4} />
            SAY HI
          </a>
        </motion.div>
      </div>

      {/* scroll cue */}
      <motion.div
        animate={{ y: [0, 7, 0], opacity: [0.55, 1, 0.55] }}
        transition={{ repeat: Infinity, duration: 2.6, ease: "easeInOut" }}
        className="absolute bottom-24 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1.5 sm:bottom-20 sm:flex"
      >
        <span className="font-pixel text-[8px] tracking-[0.3em] text-[#16130e]/70">SCROLL</span>
        <span className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#16130e]/25 bg-white/70">
          <ArrowDown className="h-4 w-4 text-[#16130e]/75" strokeWidth={2.6} />
        </span>
      </motion.div>
    </section>
  );
}
