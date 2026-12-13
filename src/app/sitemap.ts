import type { MetadataRoute } from "next";
import { getContent, langs, localePath } from "@/lib/i18n";

const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export default function sitemap(): MetadataRoute.Sitemap {
  if (process.env.NEXT_PUBLIC_INDEXABLE !== "true") return [];
  const paths = ["/", ...getContent("en").services.map((s) => `/services/${s.slug}`)];
  return paths.flatMap((path) =>
    langs.map((lang) => ({
      url: `${base}${localePath(lang, path)}`.replace(/\/$/, "") || base,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: path === "/" ? 1 : 0.8,
      alternates: { languages: Object.fromEntries(langs.map((l) => [l, `${base}${localePath(l, path)}`.replace(/\/$/, "")])) },
    })),
  );
}
