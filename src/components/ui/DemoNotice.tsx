import type { Lang } from "@/lib/i18n";

const text: Record<Lang, string> = {
    en: "Demo project for portfolio purposes. “Atlas Law Group” is a fictional firm; all names, contact details, reviews, statistics and case results are placeholders. This site does not provide legal services or legal advice.",
    de: "Demoprojekt für Portfoliozwecke. „Atlas Law Group“ ist eine fiktive Kanzlei; alle Namen, Kontaktdaten, Bewertungen, Statistiken und Fallergebnisse sind Platzhalter. Diese Website bietet keine Rechtsdienstleistungen oder Rechtsberatung an.",
    fr: "Projet de démonstration à des fins de portfolio. « Atlas Law Group » est un cabinet fictif ; tous les noms, coordonnées, avis, statistiques et résultats de dossiers sont des données fictives. Ce site ne fournit ni services juridiques ni conseil juridique.",
};

export function DemoNotice({ lang }: { lang: Lang }) {
    return (
        <p role="note" className="border-t border-line px-6 py-4 text-center text-xs leading-relaxed text-muted">
            {text[lang]}
        </p>
    );
}
