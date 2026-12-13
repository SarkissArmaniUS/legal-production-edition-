import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { Audience } from "@/components/sections/Audience";
import { Steps } from "@/components/sections/Steps";
import { Cases } from "@/components/sections/Cases";
import { Trust } from "@/components/sections/Trust";
import { Reviews } from "@/components/sections/Reviews";
import { Contact } from "@/components/sections/Contact";
import { NavEffects } from "@/components/ui/NavEffects";
import { getContent, type Lang } from "@/lib/i18n";

export function HomeView({ lang = "en" }: { lang?: Lang }) {
  const { site } = getContent(lang);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LegalService",
    name: site.name,
    url: site.url,
    telephone: site.phone,
    address: { "@type": "PostalAddress", streetAddress: site.address, addressLocality: site.city, addressCountry: "UA" },
    areaServed: "UA",
    openingHours: "Mo-Fr 09:00-19:00",
  };

  return (
    <>
      
      {<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />}
      <Header lang={lang} path="/" />
      <main id="top">
        <Hero lang={lang} />
        <Services lang={lang} />
        <Audience lang={lang} />
        <Steps lang={lang} />
        <Cases lang={lang} />
        <Trust lang={lang} />
        <Reviews lang={lang} />
        <Contact lang={lang} />
      </main>
      <Footer lang={lang} />
      <NavEffects />
    </>
  );
}
