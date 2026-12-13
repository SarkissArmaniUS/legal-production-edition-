import type { Metadata } from "next";
import { getContent, langs, localePath, type Lang } from "./i18n";

export const ogLocale: Record<Lang, string> = { en: "en_US", de: "de_DE", fr: "fr_FR" };

const copy = {
  en: { home: "law firm in Kyiv", desc: "Lawyers and attorneys to protect your rights: military, criminal, administrative, and civil law. Office in Kyiv, consultations throughout Ukraine.", team: "Our Team", teamDesc: (n: string) => `Team of advocates and lawyers ${n}: experience, practice areas, approach to work.` },
  de: { home: "Kanzlei in Kyiv", desc: "Rechtsanwälte und Juristen zum Schutz Ihrer Rechte: Wehr-, Straf-, Verwaltungs- und Zivilrecht. Büro in Kyiv, Beratung in der ganzen Ukraine.", team: "Unser Team", teamDesc: (n: string) => `Das Team von ${n}: Rechtsanwälte und Juristen, Erfahrung, Tätigkeitsbereiche und Arbeitsweise.` },
  fr: { home: "cabinet d'avocats à Kyiv", desc: "Avocats et juristes pour défendre vos droits : droit militaire, pénal, administratif et civil. Bureau à Kyiv, consultations dans toute l'Ukraine.", team: "Notre équipe", teamDesc: (n: string) => `L'équipe de ${n} : avocats et juristes, expérience, domaines d'intervention et méthode de travail.` },
} as const;

export function alternatesFor(lang: Lang, path: string): NonNullable<Metadata["alternates"]> {
  return {
    canonical: localePath(lang, path),
    languages: { ...Object.fromEntries(langs.map((l) => [l, localePath(l, path)])), "x-default": localePath("en", path) },
  };
}

export function layoutMetadata(lang: Lang): Metadata {
  const { site } = getContent(lang);
  const c = copy[lang];
  return {
    title: { default: `${site.name} — ${c.home}`, template: `%s | ${site.name}` },
    description: c.desc,
    openGraph: { type: "website", locale: ogLocale[lang], siteName: site.name, url: localePath(lang, "/") },
  };
}

export const homeMetadata = (lang: Lang): Metadata => ({ alternates: alternatesFor(lang, "/") });

export function teamMetadata(lang: Lang): Metadata {
  const { site } = getContent(lang);
  return {
    title: copy[lang].team,
    description: copy[lang].teamDesc(site.name),
    alternates: alternatesFor(lang, "/team"),
    robots: { index: false, follow: false },
  };
}

export function serviceMetadata(lang: Lang, slug: string): Metadata {
  const s = getContent(lang).services.find((x) => x.slug === slug);
  if (!s) return {};
  const title = s.seoTitle ?? s.title;
  const description = s.seoDescription ?? s.details.lead;
  const path = `/services/${s.slug}`;
  return { title, description, alternates: alternatesFor(lang, path), openGraph: { title, description, url: localePath(lang, path) } };
}
