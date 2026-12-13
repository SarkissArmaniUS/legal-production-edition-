import { SectionBackdrop } from "@/components/ui/SectionBackdrop";
import { MapEmbed } from "./MapEmbed";
import { ContactForm } from "./ContactForm";
import { getContent, type Lang } from "@/lib/i18n";
import { ui } from "@/lib/ui";

export function Contact({ lang = "en" }: { lang?: Lang }) {
  const { site } = getContent(lang);
  const t = ui[lang].contact;
  const rows = [
    [t.rows[0], site.phone], [t.rows[1], "Telegram · Viber · WhatsApp"],
    [t.rows[2], site.address], [t.rows[3], `${site.hours.split(" · ")[0]} · ${t.online}`],
  ];
  return (
    <section id="contact" className="relative overflow-hidden border-t border-line bg-ink-900 py-24">
      <SectionBackdrop variant="glowRight" />
      <div className="relative mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-2">
        <div>
          <p className="eyebrow">{t.eyebrow}</p>
          <h2 className="mt-4 font-display text-4xl uppercase sm:text-6xl">{t.h2} <span className="text-gold">{t.h2Accent}</span></h2>
          <p className="mt-6 max-w-md text-lg text-muted">{t.lead}</p>
          <dl className="mt-10 grid border border-line sm:grid-cols-2">
            {rows.map(([k, v]) => (
              <div key={k} className="border-b border-line p-6 sm:odd:border-r [&:nth-last-child(-n+2)]:border-b-0">
                <dt className="text-xs uppercase tracking-[0.2em] text-muted">{k}</dt><dd className="mt-2">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <ContactForm lang={lang} />
      </div>
      <MapEmbed lang={lang} />
    </section>
  );
}
