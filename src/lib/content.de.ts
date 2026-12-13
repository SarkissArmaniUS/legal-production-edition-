import type { ServiceItem, TeamMember } from "@/types/types";
import { site as siteEn } from "./content";

export { roman, media } from "./content";

export const site = {
    ...siteEn,
    tagline: "Ordnung, die für Ihr Ergebnis arbeitet",
    hours: "Mo–Fr · 9:00–19:00",
};

export const nav = [
    { href: "#top", label: "Start" },
    { href: "#services", label: "Leistungen" },
    { href: "#about", label: "Über uns" },
    { href: "#cases", label: "Fälle" },
    { href: "#reviews", label: "Bewertungen" },
    { href: "#contact", label: "Kontakt" },
];

export const audience = [
    {
        title: "Für Privatpersonen",
        lead: "Schutz in Situationen, in denen ein Fehler Freiheit, Eigentum oder Familie kosten kann.",
        items: ["Rechtliche Einschätzung der Lage und Strategie", "Wehrrechtliche Fragen: TCC, VLC, Zurückstellung", "Verteidigung im Strafverfahren", "Familien-, Erb- und Eigentumsstreitigkeiten"],
        cta: "Situation schildern",
    },
];

export const teamIntro =
    "Ein Team aus Rechtsanwälten und Juristen, das Fälle von der ersten Beratung bis zur Entscheidung führt und den Mandanten in jeder Phase berichtet.";

export const team: TeamMember[] = [
    { name: "Vorname Nachname", role: "Mitgründer, Finanzvorstand", practice: ["Tätigkeitsbereich"], experience: "Jahre Berufserfahrung", bio: "Kurze Beschreibung von Erfahrung und Arbeitsweise. Durch echte Angaben ersetzen.", photo: "/team/member-1.svg" },
    { name: "Vorname Nachname", role: "Mitgründer, Rechtsanwalt", practice: ["Tätigkeitsbereich"], experience: "Jahre Berufserfahrung", bio: "Kurze Beschreibung von Erfahrung und Arbeitsweise. Durch echte Angaben ersetzen.", photo: "/team/member-2.svg" },
    { name: "Vorname Nachname", role: "Rechtsanwalt", practice: ["Tätigkeitsbereich"], experience: "Jahre Berufserfahrung", bio: "Kurze Beschreibung von Erfahrung und Arbeitsweise. Durch echte Angaben ersetzen.", photo: "/team/member-3.svg" },
    { name: "Vorname Nachname", role: "Jurist", practice: ["Tätigkeitsbereich"], experience: "Jahre Berufserfahrung", bio: "Kurze Beschreibung von Erfahrung und Arbeitsweise. Durch echte Angaben ersetzen.", photo: "/team/member-4.svg" },
    { name: "Vorname Nachname", role: "Rechtsberater", practice: ["Tätigkeitsbereich"], experience: "Jahre Berufserfahrung", bio: "Kurze Beschreibung von Erfahrung und Arbeitsweise. Durch echte Angaben ersetzen.", photo: "/team/member-5.svg" },
];

export const steps = [
    { title: "Kontakt", text: "Rufen Sie an oder senden Sie eine Anfrage – wir melden uns noch am selben Tag." },
    { title: "Analyse", text: "Wir prüfen Unterlagen, Umstände und Risiken." },
    { title: "Strategie", text: "Wir schlagen einen Aktionsplan, Fristen und Kosten vor." },
    { title: "Ergebnis", text: "Wir führen den Fall bis zur Entscheidung und berichten in jeder Phase." },
];

export const cases = [
    { area: "Wehrrecht", date: "Oktober 2026", title: "Aufhebung der VLC-Entscheidung", result: "Als untauglich eingestuft, Leistungen zugesprochen" },
    { area: "Verwaltungsrecht", date: "September 2026", title: "Einstellung des Verfahrens nach Art. 130 KUpAP", result: "Vollständige Einstellung des Verfahrens erreicht" },
    { area: "Strafrecht", date: "September 2026", title: "Änderung der Maßnahme zur Verfahrenssicherung", result: "Mildere Maßnahme erreicht" },
    { area: "Zivilrecht", date: "August 2026", title: "Rückforderung einer Darlehensschuld", result: "Schuld vollständig zurückgezahlt" },
];

export const stats = [
    { value: "15+", label: "Jahre Praxis" },
    { value: "500+", label: "erfolgreiche Fälle" },
    { value: "100%", label: "Vertraulichkeit" },
];

export const trust = [
    { icon: "lock", title: "Vertraulichkeit", text: "Alles, was Sie uns anvertrauen, ist durch das Anwaltsgeheimnis geschützt." },
    { icon: "pen", title: "Verantwortung", text: "Wir halten Pflichten im Vertrag fest und berichten in jeder Phase." },
    { icon: "target", title: "Individueller Ansatz", text: "Wir entwickeln die Strategie für Ihre Situation, nicht nach Schema F." },
    { icon: "shield", title: "Komplexe Fälle", text: "Wir übernehmen ungewöhnliche Fälle, die andere ablehnen." },
] as const;

export const reviews = [
    { text: "Die VLC-Entscheidung wurde innerhalb von drei Wochen angefochten. Alles war klar: Strategie, Fristen, Ergebnis. Danke für die Ruhe in der schwersten Zeit.", name: "Privatmandant", meta: "Wehrrecht · Kyiv" },
    { text: "Das Verfahren nach Art. 130 KUpAP wurde vollständig eingestellt. Der Anwalt war bei jedem Termin dabei und immer erreichbar.", name: "Maryna D.", meta: "Verwaltungsrecht · online" },
    { text: "Man hat mir geholfen, die Darlehensschuld zurückzubekommen. Jeder Schritt wurde erklärt, und man blieb bis zum Gerichtsurteil in Kontakt.", name: "Privatmandant", meta: "Zivilrecht · Dnipro" },
];

export const services: ServiceItem[] = [
    {
        title: "WEHRRECHT",
        text: "TCC, VLC, Zurückstellung, Mobilisierung, Dienst, Leistungen",
        slug: "military-law",
        seoTitle: "Rechtsanwalt für Wehrrecht in Kyiv",
        seoDescription: "Anfechtung von VLC- und TCC-Entscheidungen, Zurückstellung, Mobilisierung, Leistungen für Soldaten. Beratung durch einen Rechtsanwalt in Kyiv und online in der ganzen Ukraine.",
        details: {
            lead: "TCC (Territoriales Rekrutierungszentrum), VLC (militärärztliche Kommission), Mobilisierung, Zurückstellung, Wehrdienst und soziale Garantien für Soldaten.",
            itemsTitle: "Was wir tun:",
            items: [
                "Strafverfahren wegen unerlaubten Entfernens von der Truppe (AWOL)",
                "Anfechtung von Feststellungen und Entscheidungen der VLC",
                "Begleitung der VLC-Untersuchung",
                "Anfechtung von Entscheidungen des TCC und des Sicherheitsdienstes",
                "Fragen der Wehrerfassung",
                "Erlangung und Bestätigung des Anspruchs auf Zurückstellung",
                "Anfechtung rechtswidriger Mobilisierung",
                "Fragen der Einberufung und des Wehrdienstes",
                "Entlassung aus dem Wehrdienst aus gesetzlich vorgesehenen Gründen",
                "Leistungen an Soldaten und ihre Familienangehörigen",
                "Feststellung von Verletzung, Erkrankung und Kausalzusammenhang",
                "Anfechtung der Untätigkeit der Kommandeure",
                "Schutz der Rechte von Soldaten während des Dienstes",
                "Anwaltliche Anfragen und Interessenvertretung bei Behörden und Truppenteilen",
                "Begleitung zum TCC",
            ],
            btn: "MEINE SITUATION PRÜFEN",
        },
    },
    {
        title: "STRAFRECHT",
        text: "Verteidigung in jeder Phase des Strafverfahrens – von der Vernehmung bis zum Gericht",
        slug: "criminal-law",
        seoTitle: "Strafverteidiger in Kyiv",
        seoDescription: "Verteidigung in jeder Phase des Strafverfahrens: von der Vernehmung bis zum Gericht. Beratung durch einen Rechtsanwalt in Kyiv und online.",
        details: {
            lead: "Schutz der Rechte und Interessen des Mandanten in jeder Phase des Strafverfahrens – von der Durchsuchung und Vernehmung bis zum Gericht.",
            itemsTitle: "Was wir tun:",
            items: [
                "Verteidigung im Ermittlungsverfahren",
                "Teilnahme des Anwalts an Vernehmungen und Ermittlungshandlungen",
                "Verteidigung von Verdächtigen und Angeklagten",
                "Erstellung von Anträgen, Gesuchen und Einwänden",
                "Anfechtung rechtswidriger Entscheidungen, Handlungen und Untätigkeit des Ermittlers",
                "Fragen der Maßnahmen zur Verfahrenssicherung",
                "Teilnahme an Gerichtsverhandlungen",
                "Entwicklung einer Verteidigungsstrategie",
                "Verteidigung in der Berufungs- und Kassationsinstanz",
            ],
            btn: "SCHUTZ ERHALTEN",
        },
    },
    {
        title: "VERWALTUNGSRECHT",
        text: "Art. 130 KUpAP, Anfechtung von Behördenentscheidungen, Verwaltungsstreitigkeiten",
        slug: "administrative-law",
        seoTitle: "Rechtsanwalt für Verwaltungsrecht in Kyiv",
        seoDescription: "Verfahren nach Art. 130 KUpAP, Anfechtung von Behördenentscheidungen, Verwaltungsstreitigkeiten. Beratung durch einen Rechtsanwalt in Kyiv und online.",
        details: {
            lead: "Anfechtung von Behördenentscheidungen, Ordnungswidrigkeiten und Schutz der Bürgerrechte im Verhältnis zum Staat.",
            itemsTitle: "Was wir tun:",
            items: [
                "Anfechtung von Bescheiden und Entscheidungen staatlicher Behörden",
                "Verfahren nach Art. 130 KUpAP",
                "Anfechtung von Protokollen über Ordnungswidrigkeiten",
                "Verteidigung in Ordnungswidrigkeitenverfahren",
                "Anfechtung von Entscheidungen und Handlungen kommunaler Selbstverwaltungsorgane",
                "Streitigkeiten mit staatlichen Stellen",
                "Anfechtung der Untätigkeit von Amtsträgern",
                "Erstellung von Verwaltungsklagen",
                "Vertretung vor dem Verwaltungsgericht",
                "Berufung und Kassation",
            ],
            btn: "ENTSCHEIDUNG ANFECHTEN",
        },
    },
    {
        title: "ZIVILRECHT",
        text: "Schulden, Verträge, Erbrecht, Eigentums- und Familienstreitigkeiten",
        slug: "civil-law",
        seoTitle: "Rechtsanwalt für Zivilrecht in Kyiv",
        seoDescription: "Vertragsstreitigkeiten, Forderungsbeitreibung, Erbrecht, Familien- und Eigentumsstreitigkeiten. Beratung durch einen Rechtsanwalt in Kyiv und online.",
        details: {
            lead: "Schutz von Eigentums- und Persönlichkeitsrechten bei vertraglichen, erbrechtlichen, familienrechtlichen und anderen zivilrechtlichen Streitigkeiten.",
            itemsTitle: "Was wir tun:",
            items: [
                "Vertragsstreitigkeiten",
                "Forderungsbeitreibung",
                "Ersatz materieller und immaterieller Schäden",
                "Erbstreitigkeiten",
                "Schutz von Eigentumsrechten",
                "Vermögensauseinandersetzung",
                "Familien- und Vermögensstreitigkeiten",
                "Unterhalt",
                "Bestimmung des Wohnorts des Kindes",
                "Feststellung und Anfechtung der Vaterschaft",
                "Vertretung vor Gericht",
                "Berufung und Kassation",
            ],
            btn: "FALL BESPRECHEN",
        },
    },
];
