"use client";

/* ══════════════════════════════════════════════════════════════
   Shared scrapbook building blocks — stickers, washi tape,
   polaroids, ticket stubs, the sketchy box and the googly card.
   ══════════════════════════════════════════════════════════════ */

import { useEffect, useRef, type ComponentType, type ReactNode } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

/* Scroll-into-view wrapper — springy little pop, once only. */
export function Reveal({
  children,
  delay = 0,
  y = 20,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y, rotate: -0.6 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ type: "spring", stiffness: 190, damping: 22, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* Numbered pixel section heading — 01 — ABOUT ME. */
export function SectionLabel({
  index,
  title,
  center = false,
}: {
  index: string;
  title: string;
  center?: boolean;
}) {
  return (
    <div className={`flex items-center gap-3 ${center ? "justify-center" : ""}`}>
      <span className="h-2.5 w-2.5 rotate-12 bg-[#f5c518] ring-1 ring-[#16130e]/70" />
      <span className="font-pixel text-[10px] tracking-[0.22em] text-[#16130e]/75">
        {index} — {title}
      </span>
      {!center && (
        <span className="h-[2px] w-14 border-t-2 border-dashed border-[#16130e]/25" />
      )}
    </div>
  );
}

/* Playful label sticker — a colored tag with a hard offset shadow. */
export function Sticker({
  bg,
  className = "",
  children,
}: {
  bg: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold text-[#16130e] shadow-[2px_3px_0_rgba(22,19,14,0.85)] ring-1 ring-[#16130e]/25 transition-transform duration-300 hover:-rotate-1 hover:scale-110 sm:text-sm ${className}`}
      style={{ backgroundColor: bg }}
    >
      {children}
    </span>
  );
}

/* A strip of washi tape — translucent, slightly torn. */
export function Tape({
  className = "",
  color = "rgba(245,197,24,0.42)",
  rotate = 0,
  width = "w-20",
}: {
  className?: string;
  color?: string;
  rotate?: number;
  width?: string;
}) {
  return (
    <span
      aria-hidden
      className={`pointer-events-none absolute block h-5 ${width} rounded-[2px] opacity-90 ${className}`}
      style={{
        backgroundColor: color,
        transform: `rotate(${rotate}deg)`,
        boxShadow:
          "inset 0 0 6px rgba(255,255,255,0.35), 0 1px 2px rgba(22,19,14,0.18)",
        clipPath: "polygon(1% 8%, 99% 0%, 100% 88%, 97% 100%, 2% 94%, 0% 12%)",
      }}
    />
  );
}

/* Hand-drawn marker box — wraps the hero name. The stroke draws
   itself in on load. preserveAspectRatio=none lets it stretch
   with the text at any viewport. The SVG overhangs the padded
   content box by 6-8px on every side, so the drawn loop always
   passes OUTSIDE the glyphs — never through them. */
export function SketchBox({
  className = "",
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <span className={`relative inline-block ${className}`}>
      <svg
        aria-hidden
        viewBox="0 0 320 110"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 -m-1.5 h-[calc(100%+0.75rem)] w-[calc(100%+1rem)]"
      >
        <motion.path
          d="M14 26 C60 8, 260 6, 306 16 C318 20, 316 90, 302 96 C260 106, 60 108, 18 98 C4 92, 2 34, 14 26 Z"
          fill="none"
          stroke="#ff5c1a"
          strokeWidth={3.5}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.1, delay: 0.25, ease: "easeOut" }}
        />
      </svg>
      {children}
    </span>
  );
}

/* Polaroid photo — white frame, handwritten caption, washi tape. */
export function Polaroid({
  src,
  alt,
  caption,
  rotate = -3,
  tapeColor = "rgba(245,197,24,0.42)",
  className = "",
}: {
  src: string;
  alt: string;
  caption: string;
  rotate?: number;
  tapeColor?: string;
  className?: string;
}) {
  return (
    <motion.figure
      initial={{ opacity: 0, y: 26, rotate: rotate * 2 }}
      whileInView={{ opacity: 1, y: 0, rotate }}
      viewport={{ once: true, margin: "-40px" }}
      whileHover={{ rotate: 0, scale: 1.04, y: -4 }}
      transition={{ type: "spring", stiffness: 180, damping: 20 }}
      className={`relative w-full max-w-[230px] border border-[#16130e]/15 bg-white p-2.5 pb-2 shadow-[0_14px_28px_-10px_rgba(22,19,14,0.4)] sm:max-w-[250px] ${className}`}
    >
      <Tape className="-top-2.5 left-4" color={tapeColor} rotate={-7} width="w-16" />
      <Tape className="-top-2 right-4" color="rgba(76,195,247,0.35)" rotate={6} width="w-14" />
      {/* .polaroid-frame is the ScrollTrigger hook — the photo
          inside parallax-travels while this frame rides the page */}
      <span className="polaroid-frame relative block aspect-[4/5] overflow-hidden bg-[#e7e4db]">
        <Image src={src} alt={alt} fill sizes="250px" className="object-cover" />
      </span>
      <figcaption className="pt-2 pb-1 text-center font-script text-[1.15rem] leading-none text-[#16130e]/85">
        {caption}
      </figcaption>
    </motion.figure>
  );
}

/* Ticket-stub skill badge — perforated, hard shadow, colored icon. */
export function TicketStub({
  icon: Icon,
  label,
  color,
}: {
  icon: ComponentType<{ className?: string; strokeWidth?: number }>;
  label: string;
  color: string;
}) {
  return (
    <motion.div
      whileHover={{ y: -5, rotate: -1.4 }}
      transition={{ type: "spring", stiffness: 300, damping: 18 }}
      className="relative flex w-full items-center gap-3.5 border-2 border-[#16130e] bg-white py-2.5 pl-3 pr-4 shadow-[3px_3px_0_#16130e]"
    >
      {/* perforation between icon and label */}
      <span
        aria-hidden
        className="absolute bottom-1 top-1 border-l-2 border-dashed border-[#16130e]/30"
        style={{ left: "3.05rem" }}
      />
      <span
        aria-hidden
        className="absolute -top-[9px] h-4 w-4 -translate-x-1/2 rounded-full border-2 border-[#16130e] bg-[#f7f4ec]"
        style={{ left: "3.05rem" }}
      />
      <span
        aria-hidden
        className="absolute -bottom-[9px] h-4 w-4 -translate-x-1/2 rounded-full border-2 border-[#16130e] bg-[#f7f4ec]"
        style={{ left: "3.05rem" }}
      />
      <span
        className="grid h-9 w-9 shrink-0 place-items-center border-2 border-[#16130e]"
        style={{ backgroundColor: color }}
      >
        <Icon className="h-4 w-4 text-[#16130e]" strokeWidth={2.6} />
      </span>
      <span className="pl-1 font-pixel text-[9px] tracking-[0.14em] text-[#16130e] sm:text-[10px]">
        {label}
      </span>
    </motion.div>
  );
}

/* Googly-eye card — pupils follow the cursor across the whole page. */
export function GooglyCard({ className = "" }: { className?: string }) {
  const eyeA = useRef<HTMLSpanElement>(null);
  const eyeB = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      [eyeA.current, eyeB.current].forEach((eye) => {
        if (!eye) return;
        const r = eye.getBoundingClientRect();
        if (r.width === 0) return;
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        const angle = Math.atan2(dy, dx);
        const dist = Math.min(r.width * 0.24, Math.hypot(dx, dy) / 14);
        eye.style.transform = `translate(${Math.cos(angle) * dist}px, ${Math.sin(angle) * dist}px)`;
      });
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <motion.div
      animate={{ y: [0, -10, 0], rotate: [8, 10, 8] }}
      transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
      className={`relative rounded-2xl border-2 border-[#16130e] bg-white p-3.5 shadow-[3px_4px_0_#16130e] ${className}`}
    >
      <Tape className="-top-3 left-1/2 -translate-x-1/2" rotate={-3} width="w-14" />
      <div className="flex gap-2.5">
        <span className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full border border-[#16130e]/20 bg-[#f7f4ec]">
          <span ref={eyeA} className="block h-4 w-4 rounded-full bg-[#16130e]" />
        </span>
        <span className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full border border-[#16130e]/20 bg-[#f7f4ec]">
          <span ref={eyeB} className="block h-4 w-4 rounded-full bg-[#16130e]" />
        </span>
      </div>
      <p className="mt-2.5 text-center font-pixel text-[8px] tracking-[0.18em] text-[#16130e]/70">
        watching you
      </p>
    </motion.div>
  );
}
