import { SampleBadge } from "@/components/ui/SampleBadge";
import { SectionBackdrop } from "@/components/ui/SectionBackdrop";
import { Reveal } from "@/components/ui/Reveal";
import { getContent, type Lang } from "@/lib/i18n";
import { ui } from "@/lib/ui";

export function Reviews({ lang = "en" }: { lang?: Lang }) {
  const { reviews } = getContent(lang);
  const t = ui[lang].reviews;
  return (
    <section id="reviews" className="relative overflow-hidden py-24">
      <SectionBackdrop variant="arcs" />
      <div className="relative mx-auto max-w-7xl px-6">
        <p className="eyebrow">{t.eyebrow}</p>
        <h2 className="mt-4 font-display text-4xl uppercase sm:text-6xl">{t.h2a} <span className="text-gold">{t.h2b}</span> {t.h2c}</h2>
        <SampleBadge lang={lang} className="mt-6" />
        <Reveal as="ul" className="mt-14 grid gap-6 md:grid-cols-3">
            {reviews.map((r, i) => (
                <li key={`${r.name}-${i}`} data-reveal className="flex flex-col border border-line bg-ink-900 p-8">
              <p aria-label={t.rating} className="text-gold-300">★★★★★</p>
              <blockquote className="mt-6 flex-1 text-lg leading-relaxed">«{r.text}»</blockquote>
              <footer className="mt-8 border-t border-line pt-5"><p className="font-semibold">{r.name}</p><p className="text-sm text-muted">{r.meta}</p></footer>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
