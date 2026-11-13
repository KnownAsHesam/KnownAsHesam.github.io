import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";

/* ── Fonts ──────────────────────────────────────────────────────
   All four faces are self-hosted from /public/fonts/ — declared
   in globals.css via @font-face. No build-time or runtime
   requests to Google Fonts: the site works offline and on any
   domain.
     pixel  → Silkscreen   (the bitmap display face, hero + labels)
     script → Caveat       (the handwritten marker annotations)
     sans   → Space Grotesk (body)
     mono   → Geist Mono    (meta text)                                */
export const metadata: Metadata = {
  metadataBase: new URL("https://knownashesam.github.io/"),
  title: "KnownAsHesam — AI Builder & Vibe Coder & Creator",
  description:
    "AI Builder & Vibe Coder & Creator 🕊️ Building with AI, sharing the process…. Live projects, vibe coding and open-source experiments — no servers, no databases, just vibes.",
  keywords: [
    "KnownAsHesam",
    "Vibe Coder",
    "AI Builder",
    "Portfolio",
    "Web App",
    "Threads",
    "VibeCoders",
  ],
  authors: [{ name: "KnownAsHesam" }],
  openGraph: {
    title: "KnownAsHesam — AI Builder & Vibe Coder & Creator",
    description:
      "Building with AI, sharing the process…. Live projects, vibe coded with AI.",
    images: ["/images/banner.png"],
    type: "website",
    siteName: "KnownAsHesam",
  },
  twitter: {
    card: "summary_large_image",
    title: "KnownAsHesam — AI Builder & Vibe Coder & Creator",
    description:
      "Building with AI, sharing the process…. Live projects, vibe coded with AI.",
    images: ["/images/banner.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#F7F4EC",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans text-[#16130e] antialiased">
        {/* Runtime-editable project data — edit these files in
            /public/data to add new projects without touching any
            component code. */}
        <Script src="/data/project-link.js" strategy="beforeInteractive" />
        <Script src="/data/project-content.js" strategy="beforeInteractive" />
        {children}
      </body>
    </html>
  );
}
