import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Contact } from "@/components/sections/Contact";
import { Button } from "@/components/ui/Button";
import { NavEffects } from "@/components/ui/NavEffects";
import { TeamPhoto } from "@/components/ui/TeamPhoto";
import { getContent, prefix, type Lang } from "@/lib/i18n";
import { ui } from "@/lib/ui";

export function TeamView({ lang = "en" }: { lang?: Lang }) {
    const { services, team, teamIntro, trust } = getContent(lang);
    const t = ui[lang].teamPage;
    const p = prefix(lang);
    return (
        <>
            <Header base={lang === "en" ? "/" : prefix(lang)} lang={lang} path="/team" />
            <main id="top">
                <section className="mx-auto max-w-7xl px-6 py-16 sm:py-24">
                    <p className="eyebrow">{t.eyebrow}</p>
                    <h1 className="mt-4 font-display text-4xl uppercase sm:text-6xl">{t.h1} <span className="text-gold">{t.h1Accent}</span></h1>
                    <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{teamIntro}</p>

                    <div className="mx-auto mt-14 max-w-4xl">
                        <ul className="grid gap-10 sm:grid-cols-2">
                            {team.slice(0, 2).map((m, i) => <Member key={`${m.name}-${i}`} m={m} />)}
                        </ul>
                        
                        <svg aria-hidden="true" viewBox="0 0 100 40" preserveAspectRatio="none" className="my-6 hidden h-12 w-full text-gold-500 sm:block" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <path vectorEffect="non-scaling-stroke" d="M25 0V20M75 0V20M16.667 20H83.333M16.667 20V40M50 20V40M83.333 20V40" />
                        </svg>
                        <ul className="mt-10 grid gap-10 sm:mt-0 sm:grid-cols-3">
                            {team.slice(2).map((m, i) => <Member key={`${m.name}-${i + 2}`} m={m} />)}
                        </ul>
                    </div>
                </section>

                <section className="border-y border-line bg-ink-900 py-16 sm:py-20">
                    <div className="mx-auto max-w-7xl px-6">
                        <h2 className="font-display text-3xl uppercase sm:text-4xl">{t.principles} <span className="text-gold">{t.principlesAccent}</span></h2>
                        <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                            {trust.map((x) => (
                                <li key={x.title}>
                                    <h3 className="font-display text-xl text-gold-300">{x.title}</h3>
                                    <p className="mt-2 leading-relaxed text-muted">{x.text}</p>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                <section className="mx-auto max-w-7xl px-6 py-16 sm:py-20">
                    <h2 className="font-display text-3xl uppercase sm:text-4xl">{t.practice} <span className="text-gold">{t.practiceAccent}</span></h2>
                    <ul className="mt-8 flex flex-wrap gap-3">
                        {services.map((s) => (
                            <li key={s.slug}>
                                <Link href={`${p}/services/${s.slug}`} className="inline-block border border-line px-4 py-3 text-sm uppercase tracking-[0.12em] hover:border-gold-500">{s.title}</Link>
                            </li>
                        ))}
                    </ul>
                    <Button href="#contact" className="mt-10">{t.cta}</Button>
                </section>

                <Contact lang={lang} />
            </main>
            <Footer base={lang === "en" ? "/" : prefix(lang)} lang={lang} />
            <NavEffects />
        </>
    );
}

type M = ReturnType<typeof getContent>["team"][number];

function Member({ m }: { m: M }) {
    return (
        <li className="mx-auto w-full max-w-[16rem] text-center">
            <TeamPhoto name={m.name} photo={m.photo} />
            <h2 className="mt-5 font-display text-xl sm:text-2xl">{m.name}</h2>
            <p className="mt-1 text-sm uppercase tracking-[0.14em] text-gold-500">{m.role}</p>
            
        </li>
    );
}
