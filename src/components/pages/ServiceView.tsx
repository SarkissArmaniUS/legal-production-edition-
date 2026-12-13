import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Contact } from "@/components/sections/Contact";
import { Button } from "@/components/ui/Button";
import { NavEffects } from "@/components/ui/NavEffects";
import { getContent, prefix, type Lang } from "@/lib/i18n";
import { ui } from "@/lib/ui";

export function ServiceView({ slug, lang = "en" }: { slug: string; lang?: Lang }) {
    const { services, site } = getContent(lang);
    const t = ui[lang].servicePage;
    const p = prefix(lang);
    const s = services.find((x) => x.slug === slug);
    if (!s) notFound();

    const url = `${site.url}${p}/services/${s.slug}`;
    const jsonLd = [
        {
            "@context": "https://schema.org",
            "@type": "Service",
            name: s.seoTitle ?? s.title,
            description: s.details.lead,
            url,
            areaServed: "UA",
            provider: { "@type": "LegalService", name: site.name, url: site.url, telephone: site.phone },
        },
        {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
                { "@type": "ListItem", position: 1, name: t.home, item: site.url },
                { "@type": "ListItem", position: 2, name: s.seoTitle ?? s.title, item: url },
            ],
        },
    ];

    return (
        <>
            {<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />}
            <Header base={lang === "en" ? "/" : prefix(lang)} lang={lang} path={`/services/${s.slug}`} />
            <main id="top">
                <article className="mx-auto max-w-4xl px-6 py-16 sm:py-24">
                    <nav aria-label={t.nav} className="text-sm text-muted">
                        <Link href={p || "/"} className="hover:text-gold-300">{t.home}</Link> <span aria-hidden="true">/</span> <span>{s.seoTitle ?? s.title}</span>
                    </nav>
                    <h1 className="mt-6 font-display text-4xl uppercase sm:text-6xl">{s.title}</h1>
                    <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{s.details.lead}</p>

                    <h2 className="mt-12 font-display text-3xl">{s.details.itemsTitle}</h2>
                    <ul className="mt-6 border-t border-line">
                        {s.details.items.map((it) => (
                            <li key={it} className="border-b border-line py-4 first-letter:uppercase">{it}</li>
                        ))}
                    </ul>
                    <Button href="#contact" className="mt-10">{s.details.btn}</Button>

                    <h2 className="mt-16 font-display text-2xl">{t.others}</h2>
                    <ul className="mt-4 flex flex-wrap gap-3">
                        {services.filter((x) => x.slug !== s.slug).map((x) => (
                            <li key={x.slug}>
                                <Link href={`${p}/services/${x.slug}`} className="inline-block border border-line px-4 py-2 text-sm uppercase tracking-[0.12em] hover:border-gold-500">{x.title}</Link>
                            </li>
                        ))}
                    </ul>
                </article>
                <Contact lang={lang} />
            </main>
            <Footer base={lang === "en" ? "/" : prefix(lang)} lang={lang} />
            <NavEffects />
        </>
    );
}
