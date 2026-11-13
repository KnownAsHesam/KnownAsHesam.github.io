"use client";

/* ══════════════════════════════════════════════════════════════
   ProjectCard — a paper strip with a hard offset shadow. Collapsed:
   index · emoji · title · tagline · year · arrow. Opens like a
   window on hover (fine pointer) or tap/keyboard toggle, revealing
   the cover art with washi tape on its corner → live site link.
   ══════════════════════════════════════════════════════════════ */

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "./primitives";
import type { Project } from "@/lib/projects";
import { asset } from "@/lib/asset";

type ProjectCardProps = {
  p: Project;
  index: number;
  open: boolean;
  onToggle: () => void;
  onHoverOpen: () => void;
  onHoverClose: () => void;
};

export function ProjectCard({
  p,
  index,
  open,
  onToggle,
  onHoverOpen,
  onHoverClose,
}: ProjectCardProps) {
  const num = String(index + 1).padStart(2, "0");
  const panelId = `project-panel-${index}`;

  /* once the panel finishes unfolding, nudge the page just enough
     that its tail clears the floating dock (scroll-mb does the math) */
  const handleToggle = () => {
    onToggle();
    if (!open) {
      window.setTimeout(() => {
        document
          .getElementById(panelId)
          ?.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }, 480);
    }
  };

  return (
    <Reveal delay={index * 0.08}>
      <article
        data-open={open}
        onMouseEnter={onHoverOpen}
        onMouseLeave={onHoverClose}
        className={`relative overflow-hidden rounded-2xl border-2 bg-white transition-[box-shadow,transform,border-color] duration-300 ${
          open
            ? "-translate-y-0.5 border-[#16130e] shadow-[5px_7px_0_rgba(22,19,14,0.9)]"
            : "border-[#16130e]/85 shadow-[3px_4px_0_rgba(22,19,14,0.85)] hover:-translate-y-0.5 hover:shadow-[5px_7px_0_rgba(22,19,14,0.9)]"
        }`}
        style={open ? { borderColor: p.accent } : undefined}
      >
        {/* accent edge — grows when the window is open */}
        <span
          aria-hidden
          className="absolute left-0 top-0 z-10 h-full w-[4px] origin-top transition-transform duration-500 ease-out"
          style={{
            background: `linear-gradient(to bottom, ${p.accent}, ${p.accent}44)`,
            transform: open ? "scaleY(1)" : "scaleY(0)",
          }}
        />

        {/* ── header — the whole strip is the toggle ── */}
        <h3 className="contents">
          <button
            type="button"
            onClick={handleToggle}
            aria-expanded={open}
            aria-controls={panelId}
            className="flex w-full cursor-pointer items-center gap-3.5 rounded-2xl px-4 py-4 text-left outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#e0218a]/60 sm:gap-6 sm:px-7 sm:py-6"
          >
            <span
              className="shrink-0 font-pixel text-sm transition-colors duration-300 sm:text-base"
              style={{ color: open ? p.accent : "rgba(22,19,14,0.4)" }}
            >
              {num}
            </span>

            <span
              className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border-2 border-[#16130e]/70 bg-white text-xl sm:h-12 sm:w-12 sm:text-2xl"
              aria-hidden
            >
              {p.emoji}
            </span>

            <span className="min-w-0 flex-1">
              <span
                className="block truncate text-lg font-bold leading-snug text-[#16130e] sm:text-2xl"
                dir="auto"
              >
                {p.title}
              </span>
              <span
                className="mt-0.5 block truncate text-xs text-[#16130e]/55 sm:text-sm"
                dir="auto"
              >
                {p.tagline}
              </span>
            </span>

            {p.year && (
              <span className="hidden shrink-0 rounded-full border-2 border-[#16130e]/60 px-2.5 py-1 font-pixel text-[8px] tracking-[0.1em] text-[#16130e]/70 sm:block">
                {p.year}
              </span>
            )}

            <motion.span
              aria-hidden
              animate={{ rotate: open ? 90 : 0 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 transition-colors duration-300 sm:h-11 sm:w-11 ${
                open
                  ? "border-transparent text-[#16130e]"
                  : "border-[#16130e]/60 text-[#16130e]/55"
              }`}
              style={open ? { backgroundColor: p.accent } : undefined}
            >
              <ArrowUpRight className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={2.4} />
            </motion.span>
          </button>
        </h3>

        {/* ── the window — unfolds to show the cover ── */}
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              key="panel"
              id={panelId}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.45, ease: [0.32, 0.72, 0, 1] }}
              className="scroll-mb-28 overflow-hidden"
            >
              <div className="px-4 pb-6 sm:px-7 sm:pb-7">
                {p.cover ? (
                  /* cover art = the link to the live site, with tape on its corner */
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open ${p.title} — live site in a new tab`}
                    className="group/cover relative block overflow-hidden rounded-xl border-2 border-[#16130e]/70 focus-visible:ring-2 focus-visible:ring-[#e0218a]/60"
                  >
                    <span
                      aria-hidden
                      className="absolute -top-2 -right-1 z-10 block h-5 w-24 rotate-[7deg] rounded-[2px] opacity-95"
                      style={{
                        backgroundColor: `${p.accent}e0`,
                        boxShadow:
                          "inset 0 0 6px rgba(255,255,255,0.55), 0 2px 4px rgba(22,19,14,0.3)",
                        clipPath:
                          "polygon(1% 10%, 99% 0%, 100% 86%, 98% 100%, 2% 92%, 0% 14%)",
                      }}
                    />
                    <div className="relative aspect-[16/9] sm:aspect-[1.9/1]">
                      <Image
                        src={asset(p.cover)}
                        alt={`${p.title} — cover art`}
                        fill
                        unoptimized
                        sizes="(max-width: 768px) 100vw, 1000px"
                        className="object-cover transition-transform duration-700 ease-out group-hover/cover:scale-[1.02]"
                      />
                    </div>
                    <span className="pointer-events-none absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full border-2 border-[#16130e] bg-white px-3.5 py-2 font-pixel text-[8px] tracking-[0.12em] text-[#16130e] shadow-[2px_3px_0_rgba(22,19,14,0.85)] transition-colors duration-300 group-hover/cover:bg-[#16130e] group-hover/cover:text-[#fbf8ef] sm:text-[9px]">
                      VISIT LIVE SITE
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/cover:translate-x-0.5 group-hover/cover:-translate-y-0.5" />
                    </span>
                  </a>
                ) : (
                  /* no cover in project-content.js — accent fallback */
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open ${p.title} — live site in a new tab`}
                    className="group/cover relative flex aspect-[16/9] items-center justify-center overflow-hidden rounded-xl border-2 border-[#16130e]/70 sm:aspect-[1.9/1]"
                    style={{
                      background: `linear-gradient(135deg, ${p.accent}30, transparent 60%), #fffdf6`,
                    }}
                  >
                    <motion.span
                      className="text-6xl transition-transform duration-500 group-hover/cover:scale-110 sm:text-7xl"
                      aria-hidden
                    >
                      {p.emoji}
                    </motion.span>
                  </a>
                )}

                <div className="mt-4 flex flex-col gap-4 sm:mt-5 sm:flex-row sm:items-start sm:justify-between">
                  <p
                    className="max-w-2xl text-sm leading-relaxed text-[#16130e]/75"
                    dir="auto"
                  >
                    {p.description}
                  </p>
                  <div className="flex flex-col items-start gap-2.5 sm:items-end">
                    <div className="flex flex-wrap gap-1.5">
                      {p.tags.map((t) => (
                        <span
                          key={t}
                          className="rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider"
                          style={{
                            borderColor: `${p.accent}`,
                            backgroundColor: `${p.accent}1a`,
                            color: "#16130e",
                          }}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <p className="font-mono text-[11px] text-[#16130e]/45">{p.domain}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </article>
    </Reveal>
  );
}
