import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { DemoNotice } from "@/components/ui/DemoNotice";
import { AdsConversion } from "@/components/tags/Conversion";
import { site } from "@/lib/content";
import { prefix, type Lang } from "@/lib/i18n";
import { privacyPages, successPages } from "@/lib/privacy";

function Shell({ lang, home, back, children }: { lang: Lang; home: string; back: string; children: React.ReactNode }) {
    const h = prefix(lang) || "/";
    return (
        <>
            <header className="border-b border-line">
                <div className="mx-auto flex max-w-3xl items-center justify-between gap-4 px-6 py-4">
                    <Link href={h} aria-label={`${site.name} — home`}><Logo /></Link>
                    <Link href={h} className="text-sm uppercase tracking-[0.14em] text-gold-300 hover:text-gold-500">{home}</Link>
                </div>
            </header>
            <main className="mx-auto max-w-3xl px-6 py-14 sm:py-20">
                {children}
                <Link href={h} className="mt-14 inline-block text-sm uppercase tracking-[0.14em] text-gold-300 hover:text-gold-500">{back}</Link>
            </main>
            <footer className="border-t border-line">
                <p className="mx-auto max-w-3xl px-6 py-6 text-sm text-muted">© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
                <DemoNotice lang={lang} />
            </footer>
        </>
    );
}

export function PrivacyView({ lang }: { lang: Lang }) {
    const p = privacyPages[lang];
    return (
        <Shell lang={lang} home={p.home} back={p.back}>
            <p className="eyebrow">{p.eyebrow}</p>
            <h1 className="mt-4 font-display text-4xl uppercase sm:text-5xl">{p.title[0]} <span className="text-gold">{p.title[1]}</span></h1>
            <p className="mt-4 text-sm text-muted">{p.updatedLabel}: {p.updated}</p>
            <div className="mt-10 space-y-10">
                {p.blocks(site.url).map((b, i) => (
                    <section key={b.title}>
                        <h2 className="font-display text-2xl">{i + 1}. {b.title}</h2>
                        {b.text?.map((t) => <p key={t} className="mt-3 leading-relaxed text-muted">{t}</p>)}
                        {b.items && (
                            <ul className="mt-3 list-disc space-y-2 pl-6 leading-relaxed text-muted marker:text-gold-500">
                                {b.items.map((it) => <li key={it}>{it}</li>)}
                            </ul>
                        )}
                        {b.after?.map((t) => <p key={t} className="mt-3 leading-relaxed text-muted">{t}</p>)}
                    </section>
                ))}
            </div>
        </Shell>
    );
}

export function SuccessView({ lang }: { lang: Lang }) {
    const s = successPages[lang];
    return (
        <>
            <AdsConversion />
            <Shell lang={lang} home={s.home} back={s.back}>
                <p className="mt-4 text-muted">{s.text}</p>
            </Shell>
        </>
    );
}
