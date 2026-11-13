import type { NextConfig } from "next";

/* ══════════════════════════════════════════════════════════════
   Static export — the site ships as plain HTML/CSS/JS to GitHub
   Pages (knownashesam.github.io). No server, no Node runtime.

   · output: "export"      → next build emits a fully static site
   · images.unoptimized    → no image optimizer server needed
   · distDir               → dev cache lives in .next; a production
                             build (NODE_ENV=production) writes the
                             finished site straight into ./out —
                             it never touches the dev server state
   ══════════════════════════════════════════════════════════════ */

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  distDir: process.env.NODE_ENV === "production" ? "out" : ".next",
  reactStrictMode: false,
};

export default nextConfig;
