"use client";

/* ══════════════════════════════════════════════════════════════
   About — the "about me" section. Handwritten bio, meta tags,
   ticket-stub skills, two polaroid artworks with washi tape —
   and the profile card with all seven socials (X, Instagram,
   GitHub, Telegram, Discord, Threads, VibeCoders), with the
   googly-eyed robot perched at its left side.
   ══════════════════════════════════════════════════════════════ */

import Image from "next/image";
import { motion } from "framer-motion";
import {
  Bot,
  Cake,
  Check,
  MapPin,
  MessageSquareText,
  Rocket,
  Sparkle,
  Wand2,
} from "lucide-react";
import { GooglyCard, Polaroid, Reveal, SectionLabel, TicketStub } from "./primitives";
import { SOCIALS } from "@/lib/socials";
import { calcAge } from "@/lib/projects";

const SKILL_TICKETS = [
  { icon: Bot, label: "AI BUILDING", color: "#f5c518" },
  { icon: Wand2, label: "VIBE CODING", color: "#46d5a2" },
  { icon: MessageSquareText, label: "PROMPTING", color: "#e0218a" },
  { icon: Rocket, label: "SHIPPING", color: "#4cc3f7" },
];

export function AboutSection({ projectCount }: { projectCount: number }) {
  const age = calcAge();

  return (
    <section id="about" className="desktop-anchor relative scroll-mt-16 py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-6 sm:px-10">
        <SectionLabel index="01" title="ABOUT ME" center />

        {/* heading — pixel text in a paper box */}
        <Reveal className="mt-8 flex justify-center" y={14}>
          <motion.h2
            whileHover={{ rotate: 0, y: -3 }}
            className="-rotate-1 border-2 border-[#16130e] bg-white px-6 py-3 font-pixel text-[13px] tracking-[0.2em] text-[#16130e] shadow-[4px_4px_0_#16130e] sm:px-7 sm:text-base"
          >
            WHAT&apos;S UP
          </motion.h2>
        </Reveal>

        <div className="mt-14 grid gap-14 lg:grid-cols-[1.15fr_1fr] lg:gap-10">
          {/* ── left column — the handwritten story ── */}
          <div>
            <Reveal>
              <p className="font-script text-[1.65rem] leading-[1.28] text-[#16130e]/90 sm:text-[1.95rem]">
                hey! i&apos;m <span className="text-[#e0218a]">hesam</span> — an AI
                builder, vibe coder &amp; creator{" "}
                <span className="text-[#16130e]/60">🕊️</span>
                <br />
                i build things with AI and share the whole process, out in the
                open <span className="text-[#f5c518]">✨</span>
                <br />
                made in Iran, shipped to the internet — everything below runs
                live, right now.
              </p>
            </Reveal>

            {/* meta tags */}
            <Reveal delay={0.1} className="mt-7 flex flex-wrap gap-2.5">
              {[
                { icon: MapPin, text: "iran", color: "#f5c518" },
                { icon: Cake, text: "b. july 19, 2007", color: "#e0218a" },
                { icon: Sparkle, text: `${age} y/o`, color: "#4cc3f7" },
                { icon: Sparkle, text: ":3", color: "#46d5a2" },
              ].map((m) => (
                <span
                  key={m.text}
                  className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#16130e]/80 bg-white px-3 py-1.5 text-xs font-semibold text-[#16130e]/85 shadow-[2px_2px_0_rgba(22,19,14,0.85)] transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <m.icon className="h-3.5 w-3.5" style={{ color: m.color }} strokeWidth={2.4} />
                  {m.text}
                </span>
              ))}
            </Reveal>

            {/* skill ticket stubs */}
            <Reveal delay={0.15} className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {SKILL_TICKETS.map((t) => (
                <TicketStub key={t.label} icon={t.icon} label={t.label} color={t.color} />
              ))}
            </Reveal>
          </div>

          {/* ── right column — polaroids ── */}
          <div className="relative">
            <div className="flex flex-wrap items-start justify-center gap-6 sm:gap-8">
              <Polaroid
                src="/images/art/the-squad.jpg"
                alt="The squad assembled — five papercraft pixel creatures huddled in a circle on cream paper"
                caption="the squad assembled 👾"
                rotate={-3.5}
                tapeColor="rgba(245,197,24,0.42)"
              />
              <Polaroid
                src="/images/art/find-your-focus.jpg"
                alt="Find Your Focus — playful papercraft letter tiles and doodles on graph paper"
                caption="still finding it… ✨"
                rotate={4}
                tapeColor="rgba(224,33,138,0.35)"
                className="mt-9"
              />
            </div>
          </div>
        </div>

        {/* ── the profile card — paper edition, with the googly-eyed
             robot perched at its left: near, never touching (the gap
             absorbs the card's constant 8-10° tilt swing), and a
             touch higher than the card's top edge ── */}
        <Reveal
          delay={0.1}
          className="mt-16 flex flex-col items-center gap-5 sm:mt-20 sm:flex-row sm:items-start sm:justify-center sm:gap-6"
        >
          {/* the googly robot — rides above the card on phones, floats
              beside the card's left side (slightly higher than its top
              edge) from sm up. Eyes still track the cursor everywhere. */}
          <motion.div
            initial={{ opacity: 0, y: 18, rotate: -5 }}
            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ type: "spring", stiffness: 160, damping: 17, delay: 0.2 }}
            className="z-20 shrink-0 sm:-mt-7"
          >
            <div className="relative">
              <GooglyCard />
              {/* vibe-coded sticker — mirrored to the robot's outer (left)
                  corner so it can never lean against the profile card */}
              <motion.span
                animate={{ y: [0, -7, 0], rotate: [-8, -11, -8] }}
                transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
                className="absolute -left-14 top-5 z-10 hidden -rotate-[8deg] rounded-full bg-[#4cc3f7] px-3 py-1 font-pixel text-[8px] tracking-[0.14em] text-[#16130e] shadow-[2px_3px_0_rgba(22,19,14,0.85)] lg:inline-flex"
              >
                vibe coded
              </motion.span>
              {/* handwritten caption fully BELOW the robot (top-full +
                  a hair of margin, so its first line never crosses the
                  "watching you" label) — fills the empty paper and makes
                  its spot look deliberate, not stranded */}
              <span
                aria-hidden
                className="absolute top-full mt-4 -left-20 hidden w-40 -rotate-[2.5deg] font-script text-[1.05rem] leading-[1.15] text-[#16130e]/70 lg:block"
              >
                don&apos;t mind him —
                <span className="block">he does this to everyone</span>
              </span>
            </div>
          </motion.div>

          <motion.article
            whileHover={{ rotate: -0.5, scale: 1.01 }}
            className="relative z-10 w-full max-w-[400px] rounded-[1.75rem] border-2 border-[#16130e] bg-[#fffdf6] shadow-[6px_7px_0_rgba(22,19,14,0.9)]"
          >
            {/* cover */}
            <div className="relative h-36 overflow-hidden rounded-t-[1.65rem] border-b-2 border-[#16130e] sm:h-40">
              <Image
                src="/images/banner.png"
                alt="KnownAsHesam × VibeCoders banner — the name annotated with colorful code labels"
                fill
                priority
                sizes="(max-width: 640px) 92vw, 400px"
                className="object-cover object-center"
              />
              <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#fffdf6] to-transparent" />
            </div>

            {/* body */}
            <div className="px-6 pb-6">
              <div className="flex items-end justify-between gap-4 pt-3">
                <div className="-mt-16 w-fit shrink-0 rounded-full border-2 border-[#16130e] bg-[#fffdf6] p-[3px] shadow-[0_10px_22px_-10px_rgba(22,19,14,0.6)]">
                  <span className="relative block h-24 w-24 overflow-hidden rounded-full">
                    <Image
                      src="/images/profile.jpg"
                      alt="KnownAsHesam — :3 avatar"
                      fill
                      sizes="96px"
                      className="object-cover"
                    />
                  </span>
                </div>
                <a
                  href="https://x.com/KnownAsHesam"
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border-2 border-[#16130e] bg-[#16130e] px-6 py-2.5 text-sm font-bold text-[#fbf8ef] shadow-[2px_3px_0_rgba(22,19,14,0.4)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#f5c518] hover:text-[#16130e]"
                >
                  Follow
                </a>
              </div>

              <div className="mt-3 flex items-center gap-1.5">
                <h3 className="text-[22px] font-bold tracking-tight text-[#16130e]">
                  KnownAsHesam
                </h3>
                <span
                  className="flex h-[18px] w-[18px] items-center justify-center rounded-full bg-[#4d6bfe]"
                  title="Verified"
                >
                  <Check className="h-3 w-3 text-white" strokeWidth={3.5} />
                </span>
              </div>
              <p className="mt-0.5 font-mono text-sm text-[#16130e]/55">@KnownAsHesam</p>

              <p className="mt-3.5 text-sm leading-relaxed text-[#16130e]/80">
                AI Builder &amp; Vibe Coder &amp; Creator 🕊️
                <br />
                Building with AI, sharing the process….
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#16130e]/25 bg-white px-3 py-1.5 text-xs font-medium text-[#16130e]/85">
                  <MapPin className="h-3.5 w-3.5 text-[#f5c518]" /> Iran
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#16130e]/25 bg-white px-3 py-1.5 text-xs font-medium text-[#16130e]/85">
                  <Cake className="h-3.5 w-3.5 text-[#e0218a]" /> July 19, 2007
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#16130e]/25 bg-white px-3 py-1.5 text-xs font-medium text-[#16130e]/85">
                  <Sparkle className="h-3.5 w-3.5 text-[#4cc3f7]" /> {age} y/o
                </span>
              </div>

              {/* socials — all seven platforms */}
              <div className="mt-4 flex flex-wrap items-center gap-2">
                {SOCIALS.map((s) => (
                  <a
                    key={s.name}
                    href={s.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${s.name} — ${s.handle}`}
                    title={`${s.name} — ${s.handle}`}
                    className={`flex h-10 w-10 items-center justify-center rounded-xl border-2 border-[#16130e]/70 bg-white text-[#16130e]/70 transition-all duration-200 hover:-translate-y-1 ${s.hover}`}
                  >
                    <s.icon className="h-[17px] w-[17px]" />
                  </a>
                ))}
                <span className="ml-auto hidden pr-1 font-pixel text-[8px] tracking-[0.22em] text-[#16130e]/40 sm:inline">
                  find me
                </span>
              </div>

              <div className="my-5 h-[2px] border-t-2 border-dashed border-[#16130e]/20" />

              {/* stats */}
              <div className="flex items-center justify-between gap-2 px-1">
                <div className="flex flex-col items-center">
                  <span className="font-pixel text-sm font-bold text-[#16130e]">
                    {String(projectCount).padStart(2, "0")}
                  </span>
                  <span className="mt-0.5 text-xs text-[#16130e]/55">Projects</span>
                </div>
                <span className="h-8 w-px bg-[#16130e]/15" />
                <div className="flex flex-col items-center">
                  <span className="font-pixel text-sm font-bold text-[#16130e]">07</span>
                  <span className="mt-0.5 text-xs text-[#16130e]/55">Platforms</span>
                </div>
                <span className="h-8 w-px bg-[#16130e]/15" />
                <div className="flex flex-col items-center">
                  <span className="font-pixel text-sm font-bold text-[#16130e]">∞</span>
                  <span className="mt-0.5 text-xs text-[#16130e]/55">Ideas</span>
                </div>
              </div>
            </div>
          </motion.article>
        </Reveal>
      </div>
    </section>
  );
}
