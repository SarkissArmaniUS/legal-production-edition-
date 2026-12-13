import { SampleBadge } from "@/components/ui/SampleBadge";
import { SectionBackdrop } from "@/components/ui/SectionBackdrop";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { getContent, type Lang } from "@/lib/i18n";
import { ui } from "@/lib/ui";

export function Cases({ lang = "en" }: { lang?: Lang }) {
  const { cases } = getContent(lang);
  const t = ui[lang].cases;
  return (
    <section id="cases" className="relative overflow-hidden py-24">
      <SectionBackdrop variant="beamRight" />
      <div className="relative mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <p className="eyebrow">{t.eyebrow}</p>
          <h2 className="mt-4 font-display text-4xl uppercase sm:text-6xl">{t.h2} <span className="text-gold">{t.h2Accent}</span></h2>
          <SampleBadge lang={lang} className="mt-6" />
          
          <div aria-hidden="true" className="mt-10 aspect-[4/3] border border-line bg-[url('/images/cases-image.webp')] bg-cover bg-center bg-ink-800" />
          <dl className="mt-8 grid grid-cols-3 gap-4">
            {t.stats.map(([v, l]) => (
              <div key={l}><dd className="font-display text-4xl text-gold-300">{v}</dd><dt className="mt-1 text-xs uppercase tracking-[0.14em] text-muted">{l}</dt></div>
            ))}
          </dl>
        </div>
        <div>
          <Reveal as="ul" className="border-t border-line">
            {cases.map((c) => (
              <li key={c.title} data-reveal className="border-b border-line py-7">
                <p className="text-xs uppercase tracking-[0.18em] text-muted">{c.area} · {c.date}</p>
                <h3 className="mt-2 font-display text-2xl uppercase sm:text-3xl">{c.title}</h3>
                <p className="mt-2 text-paper/80">{c.result}</p>
              </li>
            ))}
          </Reveal>
          <Button href="#contact" className="mt-8">{t.cta}</Button>
        </div>
      </div>
    </section>
  );
}
