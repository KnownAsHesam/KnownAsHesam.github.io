"use client";

/* ══════════════════════════════════════════════════════════════
   SiteNav — one navigation, two homes, gated by width.

   • Phones, tablets & iPads — the default home: the floating
     paper dock pinned to the BOTTOM, hovering above the bottom
     edge (respects the iOS safe-area), never glued to the body.
     Every touch device lands here at ANY width, and every
     viewport narrower than 1280px does too — so previewing
     phone / tablet / iPad widths on a desktop browser shows
     the dock, exactly what the real device would show.
   • Desktops (≥1280px wide, mouse-driven): the floating paper
     bar pinned to the TOP, held by a strip of washi tape, with
     a comfortable gap under the top edge so it never touches
     the viewport.

   The switch is pure CSS in globals.css (.only-desktop /
   .only-touch) — deterministic, no JS media queries, no
   hydration flash. Both homes share the scroll-spy and the
   pixel-yellow active pill that physically slides between
   items (framer-motion layoutId), plus the avatar → #top and
   the GitHub shortcut.
   ══════════════════════════════════════════════════════════════ */

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { FolderClosed, Home, Mail, UserRound } from "lucide-react";
import { GitHubIcon } from "@/components/brand-icons";

const LINKS = [
  { id: "top", label: "HOME", href: "#top", icon: Home },
  { id: "about", label: "ABOUT", href: "#about", icon: UserRound },
  { id: "projects", label: "WORK", href: "#projects", icon: FolderClosed },
  { id: "contact", label: "CONTACT", href: "#contact", icon: Mail },
];

/* shared washi-tape look — a translucent, slightly torn strip */
const TAPE_STYLE = {
  backgroundColor: "rgba(245,197,24,0.5)",
  boxShadow:
    "inset 0 0 6px rgba(255,255,255,0.4), 0 1px 2px rgba(22,19,14,0.2)",
  clipPath: "polygon(1% 10%, 99% 0%, 100% 86%, 98% 100%, 2% 92%, 0% 14%)",
} as const;

/* scroll-spy: the section whose top passed ~40% of the viewport */
function useScrollSpy() {
  const [active, setActive] = useState("top");

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        const probe = window.innerHeight * 0.4;
        let current = "top";
        for (const l of LINKS) {
          const el = document.getElementById(l.id);
          if (el && el.getBoundingClientRect().top <= probe) current = l.id;
        }
        setActive(current);
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return active;
}

/* the four primary destinations — active pill slides via layoutId */
function NavItems({
  active,
  layoutId,
  labels,
}: {
  active: string;
  layoutId: string;
  labels: "always" | "sm";
}) {
  return (
    <div className="flex items-center gap-0.5 sm:gap-1">
      {LINKS.map((l) => {
        const isActive = active === l.id;
        return (
          <a
            key={l.id}
            href={l.href}
            aria-current={isActive ? "true" : undefined}
            title={l.label}
            className="group relative flex h-11 min-w-[44px] items-center justify-center gap-1.5 rounded-xl px-2.5 outline-none transition-colors sm:px-3.5 sm:outline-offset-2 sm:outline-2 sm:focus-visible:outline-[#e0218a]"
          >
            {isActive && (
              <motion.span
                layoutId={layoutId}
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
                className="absolute inset-0 rounded-xl border-2 border-[#16130e]/20 bg-[#f5c518]"
              />
            )}
            <l.icon
              className={`relative z-10 h-[18px] w-[18px] transition-colors ${
                isActive
                  ? "text-[#16130e]"
                  : "text-[#16130e]/55 group-hover:text-[#16130e]"
              }`}
              strokeWidth={2.4}
            />
            <span
              className={`relative z-10 font-pixel text-[9px] tracking-[0.14em] transition-colors ${
                labels === "sm" ? "hidden sm:block" : ""
              } ${
                isActive
                  ? "text-[#16130e]"
                  : "text-[#16130e]/60 group-hover:text-[#16130e]"
              }`}
            >
              {l.label}
            </span>
          </a>
        );
      })}
    </div>
  );
}

/* the avatar — the logo, taps back to top */
function AvatarLink() {
  return (
    <a
      href="#top"
      aria-label="KnownAsHesam — back to top"
      className="group relative ml-0.5 mr-0.5 flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-[#16130e] transition-transform duration-300 hover:-rotate-6 hover:scale-105 sm:h-11 sm:w-11"
    >
      <Image
        src="/images/profile.jpg"
        alt=""
        fill
        sizes="44px"
        loading="eager"
        className="object-cover"
      />
    </a>
  );
}

/* github — the shortcut off the page */
function GitHubLink() {
  return (
    <a
      href="https://github.com/KnownAsHesam"
      target="_blank"
      rel="noreferrer"
      aria-label="GitHub — KnownAsHesam"
      title="GitHub"
      className="ml-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-[#16130e] bg-[#16130e] text-[#fbf8ef] transition-all duration-300 hover:-translate-y-1 hover:rotate-[-6deg] hover:bg-[#f5c518] hover:text-[#16130e] sm:h-11 sm:w-11"
    >
      <GitHubIcon className="h-[17px] w-[17px]" />
    </a>
  );
}

/* ── the desktop home: a paper bar taped near the top ── */
function TopBar({ active }: { active: string }) {
  return (
    <motion.nav
      aria-label="Primary"
      initial={{ y: -130, rotate: -3 }}
      animate={{ y: 0, rotate: 0 }}
      transition={{ type: "spring", stiffness: 240, damping: 26, delay: 0.15 }}
      className="only-desktop pointer-events-none fixed inset-x-0 top-0 z-[60] justify-center px-3 pt-4"
    >
      <div className="pointer-events-auto relative flex items-center gap-1 rounded-[1.35rem] border-2 border-[#16130e] bg-[#fbf8ef] px-1.5 py-1.5 shadow-[4px_5px_0_rgba(22,19,14,0.9)]">
        {/* washi tape holding the bar up — sits inside the top gap */}
        <span
          aria-hidden
          className="pointer-events-none absolute -top-[10px] left-1/2 block h-5 w-24 -translate-x-1/2 -rotate-2 rounded-[2px]"
          style={TAPE_STYLE}
        />

        <AvatarLink />

        <span aria-hidden className="mx-0.5 h-7 w-px bg-[#16130e]/15 sm:mx-1" />

        {/* labels always visible on desktops — there's room */}
        <NavItems active={active} layoutId="topnav-active-pill" labels="always" />

        <span aria-hidden className="mx-0.5 h-7 w-px bg-[#16130e]/15 sm:mx-1" />

        <GitHubLink />
      </div>
    </motion.nav>
  );
}

/* ── the touch home: the floating paper dock at the bottom ── */
function BottomDock({ active }: { active: string }) {
  return (
    <motion.nav
      aria-label="Primary"
      initial={{ y: 140, rotate: 4 }}
      animate={{ y: 0, rotate: 0 }}
      transition={{ type: "spring", stiffness: 240, damping: 26, delay: 0.15 }}
      style={{ bottom: "max(1.1rem, env(safe-area-inset-bottom, 1.1rem))" }}
      className="only-touch pointer-events-none fixed inset-x-0 z-[60] flex justify-center px-3"
    >
      <div className="pointer-events-auto relative flex items-center gap-1 rounded-[1.35rem] border-2 border-[#16130e] bg-[#fbf8ef] px-1.5 py-1.5 shadow-[4px_5px_0_rgba(22,19,14,0.9)]">
        {/* washi tape holding the dock down */}
        <span
          aria-hidden
          className="pointer-events-none absolute -top-[11px] left-1/2 block h-5 w-24 -translate-x-1/2 -rotate-2 rounded-[2px]"
          style={TAPE_STYLE}
        />

        <AvatarLink />

        <span aria-hidden className="mx-0.5 h-7 w-px bg-[#16130e]/15 sm:mx-1" />

        <NavItems active={active} layoutId="dock-active-pill" labels="sm" />

        <span aria-hidden className="mx-0.5 h-7 w-px bg-[#16130e]/15 sm:mx-1" />

        <GitHubLink />
      </div>
    </motion.nav>
  );
}

/* a persistent navigation: springs in once, then always stays
   within reach — navs shouldn't punish you for scrolling. */
export function SiteNav() {
  const active = useScrollSpy();
  return (
    <>
      <TopBar active={active} />
      <BottomDock active={active} />
    </>
  );
}
