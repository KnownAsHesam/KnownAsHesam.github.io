/* ══════════════════════════════════════════════════════════════
   Social links — used by the profile card and the contact section.
   Add or edit a platform here and both sections update.
   ══════════════════════════════════════════════════════════════ */

import type { ComponentType } from "react";
import {
  DiscordIcon,
  GitHubIcon,
  InstagramIcon,
  TelegramIcon,
  ThreadsIcon,
  VibeCodersIcon,
  XIcon,
} from "@/components/brand-icons";

export type Social = {
  name: string;
  handle: string;
  url: string;
  accent: string;
  hover: string;
  icon: ComponentType<{ className?: string }>;
};

export const SOCIALS: Social[] = [
  {
    name: "X",
    handle: "@KnownAsHesam",
    url: "https://x.com/KnownAsHesam",
    accent: "#16130e",
    hover: "hover:border-[#16130e]/60 hover:bg-[#16130e]/10 hover:text-[#16130e]",
    icon: XIcon,
  },
  {
    name: "Instagram",
    handle: "@knownashesam",
    url: "https://www.instagram.com/knownashesam",
    accent: "#e0218a",
    hover: "hover:border-[#e0218a]/60 hover:bg-[#e0218a]/10 hover:text-[#e0218a]",
    icon: InstagramIcon,
  },
  {
    name: "GitHub",
    handle: "@KnownAsHesam",
    url: "https://github.com/KnownAsHesam",
    accent: "#8b7fe8",
    hover: "hover:border-[#8b7fe8]/60 hover:bg-[#8b7fe8]/10 hover:text-[#8b7fe8]",
    icon: GitHubIcon,
  },
  {
    name: "Telegram",
    handle: "@KnownTalks",
    url: "https://t.me/KnownTalks",
    accent: "#4cc3f7",
    hover: "hover:border-[#4cc3f7]/60 hover:bg-[#4cc3f7]/10 hover:text-[#4cc3f7]",
    icon: TelegramIcon,
  },
  {
    name: "Discord",
    handle: "KnownTalks",
    url: "https://discord.gg/MWr2QCCMTv",
    accent: "#46d5a2",
    hover: "hover:border-[#46d5a2]/60 hover:bg-[#46d5a2]/10 hover:text-[#46d5a2]",
    icon: DiscordIcon,
  },
  {
    name: "Threads",
    handle: "@knownashesam",
    url: "https://www.threads.com/@knownashesam",
    accent: "#16130e",
    hover: "hover:border-[#16130e]/60 hover:bg-[#16130e]/10 hover:text-[#16130e]",
    icon: ThreadsIcon,
  },
  {
    name: "VibeCoders",
    handle: "KnownAsHesam",
    url: "https://vibecoders.ir/u/KnownAsHesam",
    accent: "#ff5c1a",
    hover: "hover:border-[#ff5c1a]/60 hover:bg-[#ff5c1a]/10 hover:text-[#ff5c1a]",
    icon: VibeCodersIcon,
  },
];
