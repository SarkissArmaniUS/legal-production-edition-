import * as en from "./content";
import * as de from "./content.de";
import * as fr from "./content.fr";
import type { ServiceItem, TeamMember } from "@/types/types";

export type Lang = "en" | "de" | "fr";
export const langs: Lang[] = ["en", "de", "fr"];

export type Content = {
  site: typeof en.site;
  nav: { href: string; label: string }[];
  roman: string[];
  audience: { title: string; lead: string; items: string[]; cta: string }[];
  teamIntro: string;
  team: TeamMember[];
  steps: { title: string; text: string }[];
  cases: { area: string; date: string; title: string; result: string }[];
  stats: { value: string; label: string }[];
  trust: readonly { icon: "lock" | "pen" | "target" | "shield"; title: string; text: string }[];
  reviews: { text: string; name: string; meta: string }[];
  media: { hero: string | null };
  services: ServiceItem[];
};

const content: Record<Lang, Content> = { en, de, fr };

export const getContent = (lang: Lang = "en"): Content => content[lang];

export const prefix = (lang: Lang = "en") => (lang === "en" ? "" : `/${lang}`);

export const localePath = (lang: Lang, path: string) => (path === "/" ? prefix(lang) || "/" : `${prefix(lang)}${path}`);
