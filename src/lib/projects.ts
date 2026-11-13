/* ══════════════════════════════════════════════════════════════
   Project data model + merge logic.

   The runtime data lives in /public/data/project-link.js and
   /public/data/project-content.js — edit those to add projects,
   no component code ever needs to change.
   ══════════════════════════════════════════════════════════════ */

export type ProjectContentEntry = {
  title?: string;
  tagline?: string;
  description?: string;
  tags?: string[];
  year?: string;
  accent?: string;
  emoji?: string;
  cover?: string;
};

export type Project = {
  url: string;
  domain: string;
  title: string;
  tagline: string;
  description: string;
  tags: string[];
  year: string;
  accent: string;
  emoji: string;
  cover: string;
};

declare global {
  interface Window {
    PROJECT_LINKS?: string[];
    PROJECT_CONTENT?: ProjectContentEntry[];
  }
}

/* Safety net — if the data files ever fail to load, the site still works. */
export const FALLBACK_LINKS = [
  "https://knownashesam.github.io/Dizavo/",
  "https://knownashesam.github.io/Setupak/",
];

const DEFAULT_ACCENT = "#f5c518";
const DEFAULT_EMOJI = "✦";

function isValidHex(value: unknown): value is string {
  return typeof value === "string" && /^#[0-9a-fA-F]{6}$/.test(value);
}

function deriveProject(url: string): { domain: string; title: string } {
  try {
    const u = new URL(url);
    const seg = u.pathname.split("/").filter(Boolean)[0] ?? "";
    const title = seg
      ? seg.charAt(0).toUpperCase() + seg.slice(1)
      : u.hostname.replace(/^www\./, "");
    const domain = seg ? `${u.hostname}/${seg}` : u.hostname;
    return { domain, title };
  } catch {
    return { domain: url, title: "Project" };
  }
}

/* Zip links + content entries into fully-typed Project objects.
   Every field is optional in project-content.js — sensible
   defaults are filled in here. */
export function mergeProjects(
  links: string[],
  content: ProjectContentEntry[],
): Project[] {
  return links.map((url, i) => {
    const c = content[i] ?? {};
    const d = deriveProject(url);
    return {
      url,
      domain: d.domain,
      title: c.title ?? d.title,
      tagline: c.tagline ?? "a live web experiment",
      description:
        c.description ??
        "A live web experiment by KnownAsHesam — open it and click around.",
      tags: Array.isArray(c.tags) && c.tags.length ? c.tags : ["Web App"],
      year: typeof c.year === "string" ? c.year : "",
      accent: isValidHex(c.accent) ? c.accent : DEFAULT_ACCENT,
      emoji: typeof c.emoji === "string" ? c.emoji : DEFAULT_EMOJI,
      cover: typeof c.cover === "string" && c.cover.trim() ? c.cover.trim() : "",
    };
  });
}

/* Age shown on the profile card, computed from the birthday. */
export function calcAge(): number {
  const birth = new Date(2007, 6, 19); // July 19, 2007
  const now = new Date();
  let age = now.getFullYear() - birth.getFullYear();
  const m = now.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && now.getDate() < birth.getDate())) age--;
  return age;
}
