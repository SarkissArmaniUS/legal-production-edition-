import type { Lang } from "@/lib/i18n";

const text: Record<Lang, string> = {
    en: "Sample data – fictional figures",
    de: "Beispieldaten – fiktive Angaben",
    fr: "Données d'exemple – chiffres fictifs",
};

export function SampleBadge({ lang, className = "" }: { lang: Lang; className?: string }) {
    return (
        <span className={`inline-block border border-gold-500/40 px-3 py-1 text-[0.6875rem] uppercase tracking-[0.14em] text-gold-300 ${className}`}>
            {text[lang]}
        </span>
    );
}
