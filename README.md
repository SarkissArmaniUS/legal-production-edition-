# Atlas Law Group — Law Firm Website (Demo)

**EN · FR · DE** — Next.js · TypeScript · Tailwind CSS · GSAP

> **English** — A demo marketing website for a law firm, in English, German and French. It is a portfolio example derived from a commercial project and is published with the permission of the law firm. “Atlas Law Group” is a fictional firm, not a real law practice. All names, phone numbers, addresses, e-mails, reviews, statistics and case results are fictional placeholders (marked “Sample data” on the site); no confidential or client data is included.
>
> **Français** — Site vitrine de démonstration pour un cabinet d'avocats, en anglais, allemand et français. Exemple de portfolio issu d'un projet commercial, publié avec l'accord du cabinet. « Atlas Law Group » est un cabinet fictif, pas un vrai cabinet d'avocats. Tous les noms, numéros de téléphone, adresses, e-mails, avis, statistiques et résultats de dossiers sont fictifs (signalés « Données d'exemple » sur le site) ; aucune donnée confidentielle ou de clients n'est incluse.
>
> **Deutsch** — Eine Demo-Website für eine Anwaltskanzlei auf Englisch, Deutsch und Französisch. Portfolio-Beispiel aus einem kommerziellen Projekt, mit Erlaubnis der Kanzlei veröffentlicht. „Atlas Law Group“ ist eine fiktive Kanzlei, keine echte Anwaltspraxis. Alle Namen, Telefonnummern, Adressen, E-Mail-Adressen, Bewertungen, Statistiken und Fallergebnisse sind frei erfunden (auf der Website als „Beispieldaten“ gekennzeichnet); es sind keine vertraulichen oder mandantenbezogenen Daten enthalten.

## Permission and usage / Autorisation et utilisation / Erlaubnis und Nutzung

- **EN** — Published for portfolio and evaluation purposes with the consent of the law firm. The code and content may be **viewed** (for example by prospective employers or clients). Copying, redistribution or commercial reuse requires the author's prior written permission. See [LICENSE](./LICENSE).
- **FR** — Publié à des fins de portfolio et d'évaluation avec l'accord du cabinet. Le code et le contenu peuvent être **consultés** (par exemple par des employeurs ou clients potentiels). Toute copie, redistribution ou réutilisation commerciale requiert l'autorisation écrite préalable de l'auteur. Voir [LICENSE](./LICENSE).
- **DE** — Zu Portfolio- und Bewertungszwecken mit Zustimmung der Kanzlei veröffentlicht. Code und Inhalte dürfen **eingesehen** werden (z. B. von potenziellen Arbeitgebern oder Kunden). Kopieren, Weitergabe oder kommerzielle Wiederverwendung bedürfen der vorherigen schriftlichen Genehmigung des Autors. Siehe [LICENSE](./LICENSE).

## Original project / Projet d'origine / Originalprojekt

- **EN** — This demo is an anonymised clone of the production website [orden.in.ua](https://orden.in.ua), built by the author for the law firm. Content, names, contacts and structure details were replaced with fictional data.
- **FR** — Cette démo est un clone anonymisé du site de production [orden.in.ua](https://orden.in.ua), réalisé par l'auteur pour le cabinet. Le contenu, les noms et les coordonnées ont été remplacés par des données fictives.
- **DE** — Diese Demo ist ein anonymisierter Klon der Produktivseite [orden.in.ua](https://orden.in.ua), vom Autor für die Kanzlei entwickelt. Inhalte, Namen und Kontaktdaten wurden durch fiktive Daten ersetzt.

## Features
- Landing page (hero, services, audience, process, cases, trust, reviews, contact form), service pages and a team page with an org chart.
- Three languages: English at `/`, German at `/de`, French at `/fr` (`/team`, `/services/<slug>`), language switcher, `hreflang` alternates and a multilingual sitemap.
- Lead form with server-side validation (Zod), honeypot and rate limiting; notifications via Telegram bot and e-mail (Resend).
- Cookie banner and Google Consent Mode defaults.
- Optional Google Ads tracking (off by default): form-submission conversion on `/success` and site-wide click conversions for phone and messenger links.
- SEO basics: metadata, canonical URLs, JSON-LD (`LegalService`, `Service`, `BreadcrumbList`), robots, sitemap.

The privacy policy (`/privacy`, `/de/privacy`, `/fr/privacy`) and the thank-you page (`/success`, `/de/success`, `/fr/success`) are available in all three languages. Every page carries a visible notice that this is a fictional demo project, and statistics, cases and reviews are labelled as sample data. The privacy policy is a generic GDPR-style sample, not legal advice.

## Getting started
```bash
npm install
cp example.env .env.local   # fill in only what you need
npm run dev
```

## Configuration
Copy `example.env` to `.env.local`. Leave the advertising variables empty to disable tracking.

| Variable | Purpose |
| --- | --- |
| `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID` | Lead notifications to Telegram |
| `RESEND_API_KEY`, `LEAD_EMAIL_FROM` | Lead notifications by e-mail |
| `NEXT_PUBLIC_GOOGLE_ADS_ID` | Google tag ID (`AW-0000000000`) |
| `NEXT_PUBLIC_ADS_LEAD_LABEL` | Conversion label for the form submission |
| `NEXT_PUBLIC_ADS_PHONE_LABEL` | Conversion label for phone clicks |
| `NEXT_PUBLIC_ADS_MESSENGER_LABEL` | Conversion label for Telegram / Viber / WhatsApp clicks |
| `NEXT_PUBLIC_SITE_URL` | Public site URL |
| `NEXT_PUBLIC_INDEXABLE` | Keep `false` for the demo (no indexing, empty sitemap); `true` only for a real site |

## Content and languages
- English copy and contact data: `src/lib/content.ts`; German: `src/lib/content.de.ts`; French: `src/lib/content.fr.ts`.
- Interface strings for all languages: `src/lib/ui.ts`. Language helpers: `src/lib/i18n.ts`. SEO helpers: `src/lib/seo.ts`.
- Page bodies shared by all languages: `src/components/pages/` (`HomeView`, `ServiceView`, `TeamView`, `LegalViews`).
- Privacy policy and thank-you page texts: `src/lib/privacy.ts`; demo notice: `src/components/ui/DemoNotice.tsx`.
