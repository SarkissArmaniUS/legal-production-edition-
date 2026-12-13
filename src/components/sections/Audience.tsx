import { SectionBackdrop } from "@/components/ui/SectionBackdrop";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import Image from "next/image";
import { getContent, prefix, type Lang } from "@/lib/i18n";
import { ui } from "@/lib/ui";

export function Audience({ lang = "en" }: { lang?: Lang }) {
    const { audience, roman, team } = getContent(lang);
    const t = ui[lang].audience;
    return (
        <section id="about" className="relative overflow-hidden border-y border-line py-16 sm:py-24">
            <SectionBackdrop variant="glowLeft" />
            <div className="relative mx-auto max-w-7xl px-6">
                <p className="eyebrow">{t.eyebrow}</p>
                <h2 className="mt-4 font-display text-4xl uppercase sm:text-6xl">{t.h2} <span className="text-gold">{t.h2Accent}</span></h2>
                <Reveal className="mt-10 border-t border-line sm:mt-14">
                    {audience.map((a, i) => (
                        <article key={a.title} data-reveal className="grid gap-x-16 gap-y-8 border-b border-line py-10 lg:grid-cols-2">
                            <div className="lg:col-start-1 lg:row-start-1">
                                <div className="flex items-start justify-between gap-6">
                                    <h3 className="font-display text-3xl uppercase sm:text-4xl">{a.title}</h3>
                                    {audience.length > 1 && <span aria-hidden="true" className="font-display text-5xl text-gold-300">{roman[i]}</span>}
                                </div>
                                <p className="mt-6 max-w-md text-muted">{a.lead}</p>
                            </div>
                            <ol className="border-t border-line lg:col-start-2 lg:row-span-2 lg:row-start-1">
                                {a.items.map((it, n) => (
                                    <li key={it} className="flex gap-5 border-b border-line py-4">
                                        <span className="text-sm text-gold-500">{String(n + 1).padStart(2, "0")}</span>{it}
                                    </li>
                                ))}
                            </ol>
                            <div className="flex flex-wrap gap-3 lg:col-start-1 lg:row-start-2 lg:self-end">
                                <Button href="#contact">{a.cta}</Button>
                            </div>
                        </article>
                    ))}
                </Reveal>
                <div className="mt-12 flex flex-col items-start gap-6 border border-line p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
                    <div className="flex items-center gap-5">
                        <ul className="flex -space-x-3">
                            {team.filter((m) => m.photo).slice(0, 5).map((m, i) => (
                                <li key={`${m.name}-${i}`} className="relative size-12 overflow-hidden rounded-full border-2 border-ink-950 sm:size-14">
                                    <Image src={m.photo!} alt="" fill sizes="56px" className="object-cover" />
                                </li>
                            ))}
                        </ul>
                        <div>
                            <h3 className="font-display text-2xl uppercase">{t.teamTitle}</h3>
                            <p className="mt-1 max-w-md text-sm text-muted">{t.teamText}</p>
                        </div>
                    </div>
                    <Button href={`${prefix(lang)}/team`} variant="ghost">{t.teamCta}</Button>
                </div>
            </div>
        </section>
    );
}