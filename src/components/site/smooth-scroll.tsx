"use client";

/* ══════════════════════════════════════════════════════════════
   SmoothScroll — the site's scroll engine. Three layers, one loop:

   1 · Lenis — buttery wheel smoothing + animated anchor jumps.
   2 · GSAP ScrollTrigger — scroll-scrubbed parallax (the hero
       name/patch/doodles drift, the polaroid photos travel
       inside their frames, the marquee reacts to velocity).
   3 · The manual handlers that were already there — nav
       scroll-spy, googly eyes, framer whileInView reveals —
       keep running untouched: Lenis animates the REAL page
       scroll, so every native scroll listener stays in sync.

   gsap.ticker is the single raf loop driving Lenis and every
   ScrollTrigger, so the layers can never fight each other.
   Anchor jumps honor scroll-mt / .desktop-anchor offsets so
   targets always clear the floating nav, and the whole stack
   disables itself for prefers-reduced-motion users.
   ══════════════════════════════════════════════════════════════ */

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function SmoothScroll() {
  useEffect(() => {
    /* reduced motion → keep the fully native experience */
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });

    /* ── layer 1 · Lenis — the smooth scroller ─────────────── */
    const lenis = new Lenis({
      autoRaf: false, // gsap.ticker drives it (see below)
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });

    /* keep every ScrollTrigger perfectly in sync with lenis */
    lenis.on("scroll", ScrollTrigger.update);

    /* the single raf loop for the whole stack */
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    /* live scroll velocity — feeds the marquee speed-up */
    let velocity = 0;
    const trackVelocity = (l: Lenis) => {
      velocity = l.velocity;
    };
    lenis.on("scroll", trackVelocity);

    /* smooth in-page anchors — lenis takes the wheel. It natively
       honors the target's scroll-mt / .desktop-anchor offset, so
       sections always land clear of the floating nav (top or
       bottom home) */
    const onClick = (e: MouseEvent) => {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
      )
        return;
      const a =
        e.target instanceof Element
          ? (e.target.closest('a[href^="#"]') as HTMLAnchorElement | null)
          : null;
      if (!a) return;
      const href = a.getAttribute("href") ?? "";
      if (href.length < 2) return;
      const el = document.getElementById(href.slice(1));
      if (!el) return;
      e.preventDefault();
      lenis.scrollTo(href === "#top" ? 0 : el);
      window.history.replaceState(null, "", href);
    };
    document.addEventListener("click", onClick);

    /* ── layer 2 · GSAP ScrollTrigger — scrubbed effects ───── */

    /* manually-managed pieces (raw listeners / ticker) that a
       gsap.context can't revert on its own */
    const loops: gsap.core.Tween[] = [];
    let settle: ((time: number) => void) | null = null;
    let pauseHost: Element | null = null;
    const pause = () => loops.forEach((l) => l.pause());
    const resume = () => loops.forEach((l) => l.resume());

    const ctx = gsap.context(() => {
      /* the pixel name drifts up and fades as the hero leaves —
         like it stays behind on the previous page */
      gsap.to(".hero-name", {
        y: -80,
        autoAlpha: 0.2,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero-section",
          start: "top top",
          end: "85% top",
          scrub: true,
        },
      });

      /* the pencil-dot patch lags behind the scroll */
      gsap.to(".hero-patch", {
        y: 120,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero-section",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      /* corner doodles drift at their own rates (data-drift = px) */
      gsap.utils.toArray<HTMLElement>(".hero-doodle").forEach((el) => {
        gsap.to(el, {
          y: parseFloat(el.dataset.drift ?? "60"),
          ease: "none",
          scrollTrigger: {
            trigger: ".hero-section",
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      });

      /* polaroids — the photo travels inside its frame while the
         frame rides the page (classic parallax reveal) */
      gsap.utils.toArray<HTMLElement>(".polaroid-frame").forEach((frame) => {
        const img = frame.querySelector("img");
        if (!img) return;
        gsap.set(img, { scale: 1.18 });
        gsap.fromTo(
          img,
          { yPercent: -6 },
          {
            yPercent: 6,
            ease: "none",
            scrollTrigger: {
              trigger: frame,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.5,
            },
          },
        );
      });

      /* the marquee becomes gsap-driven while lenis is active
         (CSS hands over via html.lenis) and reacts to scroll
         velocity — flick the wheel and it sprints, then settles */
      gsap.utils.toArray<HTMLElement>(".marquee-track").forEach((track) => {
        loops.push(
          gsap.to(track, {
            xPercent: -100,
            ease: "none",
            duration: 26,
            repeat: -1,
          }),
        );
      });
      let speed = 1;
      settle = () => {
        const target = gsap.utils.clamp(
          1,
          4,
          1 + Math.abs(velocity) / 22,
        );
        speed += (target - speed) * 0.07;
        loops.forEach((l) => l.timeScale(speed));
      };
      gsap.ticker.add(settle);

      /* keep the hover-to-pause behaviour the CSS version had */
      pauseHost = document.querySelector(".marquee-pause");
      pauseHost?.addEventListener("mouseenter", pause);
      pauseHost?.addEventListener("mouseleave", resume);
    });

    /* late-loading images shift layout → re-measure triggers */
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    const t = window.setTimeout(refresh, 1500);

    return () => {
      window.clearTimeout(t);
      window.removeEventListener("load", refresh);
      document.removeEventListener("click", onClick);
      if (settle) gsap.ticker.remove(settle);
      pauseHost?.removeEventListener("mouseenter", pause);
      pauseHost?.removeEventListener("mouseleave", resume);
      gsap.ticker.remove(raf);
      ctx.revert();
      lenis.destroy();
    };
  }, []);

  return null;
}
