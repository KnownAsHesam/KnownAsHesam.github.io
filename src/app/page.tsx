"use client";

/* ══════════════════════════════════════════════════════════════
   KnownAsHesam v3 — the scrapbook edition.

   A ruled notebook sheet lying on a graph-paper desk. Pixel type,
   handwritten marker notes, stickers, washi tape, polaroids and
   ticket stubs — with an adaptive floating paper nav (top bar
   on desktops, bottom dock on touch) and a Lenis + GSAP
   ScrollTrigger smooth-scroll stack.

   Sections live in src/components/site/, data helpers in
   src/lib/. Project data loads at runtime from
   /public/data/project-link.js + /public/data/project-content.js —
   add a link there and a new card appears, no re-coding.
   ══════════════════════════════════════════════════════════════ */

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { SiteNav } from "@/components/site/nav";
import { SmoothScroll } from "@/components/site/smooth-scroll";
import { Hero } from "@/components/site/hero";
import { Marquee } from "@/components/site/marquee";
import { AboutSection } from "@/components/site/about-section";
import { ProjectsSection } from "@/components/site/projects-section";
import { FaqSection } from "@/components/site/faq-section";
import { ContactSection } from "@/components/site/contact-section";
import { Footer } from "@/components/site/footer";
import { FALLBACK_LINKS, mergeProjects, type Project } from "@/lib/projects";

export default function Home() {
  const [projects, setProjects] = useState<Project[] | null>(null);

  useEffect(() => {
    // Runtime data lives on window (injected by /project-*.js).
    // Read it on the next frame to stay hydration-safe + lint-happy.
    let raf = 0;
    raf = requestAnimationFrame(() => {
      const links =
        Array.isArray(window.PROJECT_LINKS) && window.PROJECT_LINKS.length
          ? window.PROJECT_LINKS
          : FALLBACK_LINKS;
      const content = Array.isArray(window.PROJECT_CONTENT)
        ? window.PROJECT_CONTENT
        : [];
      setProjects(mergeProjects(links, content));
    });
    return () => cancelAnimationFrame(raf);
  }, []);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    mass: 0.4,
  });

  return (
    <div
      id="top"
      className="paper-sheet relative flex min-h-screen flex-col overflow-x-clip font-sans text-[#16130e] antialiased md:mx-6 md:max-w-[1120px] md:shadow-[10px_0_34px_-16px_rgba(22,19,14,0.4),-10px_0_34px_-16px_rgba(22,19,14,0.4)] lg:mx-auto"
    >
      {/* scroll progress — sticker gradient */}
      <motion.div
        style={{ scaleX: progress }}
        className="fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-gradient-to-r from-[#f5c518] via-[#e0218a] to-[#4cc3f7]"
      />

      {/* punched binder holes on the sheet edge */}
      <span aria-hidden className="punch-hole absolute left-3 top-[18%] hidden h-5 w-5 rounded-full lg:block" />
      <span aria-hidden className="punch-hole absolute left-3 top-[48%] hidden h-5 w-5 rounded-full lg:block" />
      <span aria-hidden className="punch-hole absolute left-3 top-[78%] hidden h-5 w-5 rounded-full lg:block" />

      {/* the adaptive paper nav — top bar on desktops,
          floating bottom dock on phones / tablets / iPads */}
      <SiteNav />

      {/* the scroll engine — Lenis smooth scroll + GSAP
          ScrollTrigger parallax riding one raf loop */}
      <SmoothScroll />

      <main className="flex-1">
        <Hero />
        <Marquee />
        <AboutSection projectCount={projects?.length ?? FALLBACK_LINKS.length} />
        <ProjectsSection projects={projects} />
        <FaqSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
