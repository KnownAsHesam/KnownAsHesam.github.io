"use client";

/* ══════════════════════════════════════════════════════════════
   Projects — paper strips driven entirely by project-link.js /
   project-content.js. One window open at a time: hover opens on
   fine pointers, tap/keyboard toggles anywhere else. Plus a
   ghost strip inviting the next project.
   ══════════════════════════════════════════════════════════════ */

import { useState } from "react";
import { Plus } from "lucide-react";
import { Reveal, SectionLabel } from "./primitives";
import { ProjectCard } from "./project-card";
import type { Project } from "@/lib/projects";

/* Only react to hover where hover actually exists —
   on touch devices mouseenter fires on tap, which would
   fight with the click toggle. */
function finePointer() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches
  );
}

export function ProjectsSection({ projects }: { projects: Project[] | null }) {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section id="projects" className="desktop-anchor relative scroll-mt-16 py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-6 sm:px-10">
        <SectionLabel index="02" title="LIVE WORK" />
        <Reveal className="mt-6">
          <h2 className="font-script text-[2.6rem] leading-none text-[#16130e] sm:text-[3.4rem]">
            some work to{" "}
            <span className="relative inline-block text-[#4cc3f7]">
              chew on
              <svg
                aria-hidden
                viewBox="0 0 120 12"
                preserveAspectRatio="none"
                className="absolute -bottom-1 left-0 h-2.5 w-full text-[#4cc3f7]/70"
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

        <div className="mt-12 flex flex-col gap-4">
          {projects === null
            ? [0, 1].map((i) => (
                <div
                  key={i}
                  className="h-[76px] animate-pulse rounded-2xl border-2 border-dashed border-[#16130e]/15 bg-white/50"
                />
              ))
            : projects.map((p, i) => (
                <ProjectCard
                  key={p.url}
                  p={p}
                  index={i}
                  open={active === i}
                  onToggle={() => setActive((a) => (a === i ? null : i))}
                  onHoverOpen={() => {
                    if (finePointer()) setActive(i);
                  }}
                  onHoverClose={() => {
                    if (finePointer()) setActive(null);
                  }}
                />
              ))}

          {/* ghost strip — the next empty slot, waiting for a new link */}
          <Reveal delay={0.15}>
            <div className="flex flex-col items-center justify-center gap-2.5 rounded-2xl border-2 border-dashed border-[#16130e]/35 bg-white/40 px-6 py-8 text-center">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-dashed border-[#16130e]/40 bg-white">
                <Plus className="h-4 w-4 text-[#16130e]/60" strokeWidth={2.6} />
              </span>
              <p className="text-sm leading-relaxed text-[#16130e]/65">
                The next project is cooking — new strips appear here the moment
                they ship.
              </p>
              <p className="font-script text-xl leading-none text-[#16130e]/60">
                your link could be next ♡
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
