import type { Lang } from "@/lib/i18n";

export type Block = { title: string; text?: string[]; items?: string[]; after?: string[] };

export const legal = {
    operator: "Firstname Lastname",
    brand: "Atlas Law Group",
    address: "1 Example Street, Kyiv",
    email: "info@example.com",
    phone: "+38 000 000 0000",
};

type Page = {
    metaTitle: string;
    metaDesc: (name: string) => string;
    eyebrow: string;
    title: [string, string];
    updatedLabel: string;
    updated: string;
    home: string;
    back: string;
    blocks: (url: string) => Block[];
};

const en: Page = {
    metaTitle: "Privacy Policy",
    metaDesc: (n) => `How ${n} processes the personal data you leave on the site.`,
    eyebrow: "Document",
    title: ["Privacy", "Policy"],
    updatedLabel: "Updated",
    updated: "December 13, 2026",
    home: "← To home",
    back: "← Return to home",
    blocks: (url) => [
        { title: "Sample Document", text: ["This privacy policy is a generic sample prepared for a fictional demo website. It is not legal advice and must be replaced by a policy reviewed by a qualified lawyer before any real use."] },
        { title: "Controller", text: [
            `This policy explains how personal data is processed on ${url}. Controller within the meaning of Art. 4(7) GDPR: ${legal.operator}, trading as "${legal.brand}", ${legal.address}. Contact: ${legal.email}, ${legal.phone}.`] },
        { title: "Data We Process", items: [
            "name, phone number and message text that you enter in the contact form;",
            "information you give us during calls or in messenger conversations;",
            "technical data (IP address, browser type, date and time of the request) recorded in hosting and content delivery logs;",
            "if you accept marketing cookies: cookie identifiers and conversion data from Google Ads."],
          after: ["Please do not send case details, identity documents or other sensitive data through the form. We discuss details during the consultation."] },
        { title: "Purposes and Legal Bases", items: [
            "answering your inquiry and arranging a consultation – Art. 6(1)(b) GDPR (steps prior to entering into a contract) or Art. 6(1)(a) (your consent given by submitting the form);",
            "security and stable operation of the site – Art. 6(1)(f) GDPR (legitimate interests);",
            "measuring advertising effectiveness – Art. 6(1)(a) GDPR (consent via the cookie banner);",
            "compliance with legal obligations – Art. 6(1)(c) GDPR."],
          after: ["We do not send newsletters without separate consent and do not take decisions based solely on automated processing."] },
        { title: "Recipients and International Transfers", text: ["We do not sell your data. Service providers process data on our behalf under data processing agreements:"],
          items: ["Cloudflare / Vercel – hosting and content delivery;", "Resend – delivery of the notification e-mail;", "Telegram – internal notification about a new inquiry (demo);", "Google (Google Ads) – conversion measurement, only with your consent."],
          after: ["Some providers are located outside the EU/EEA. Where this is the case, transfers rely on an adequacy decision or Standard Contractual Clauses (Art. 44 et seq. GDPR). Data may also be disclosed to authorities where required by law."] },
        { title: "Retention", text: ["Inquiries are kept only as long as necessary to handle them and to meet legal obligations, in any case not longer than 12 months after the last contact unless a legal-services agreement or law requires longer storage. After that the data is deleted or anonymised."] },
        { title: "Your Rights", items: [
            "access to your data (Art. 15), rectification (Art. 16) and erasure (Art. 17);",
            "restriction of processing (Art. 18) and data portability (Art. 20);",
            "objection to processing based on legitimate interests (Art. 21);",
            "withdrawal of consent at any time, without affecting earlier processing (Art. 7(3));",
            "lodging a complaint with your local data protection supervisory authority."],
          after: [`To exercise your rights, write to ${legal.email}. We respond within one month.`] },
        { title: "Cookies", text: ["Technically necessary cookies are set automatically. Marketing cookies and Google technologies are used only after you accept them in the cookie banner; you can decline or change your choice at any time and delete cookies in your browser settings."] },
        { title: "Security", text: ["The site uses an encrypted connection (HTTPS) and access to inquiries is limited to authorised persons. No transmission over the Internet is completely secure."] },
        { title: "Changes", text: ["We may update this policy. The current version is always available on this page; the date of the last update is shown at the top."] },
    ],
};

const de: Page = {
    metaTitle: "Datenschutzerklärung",
    metaDesc: (n) => `Wie ${n} die auf der Website hinterlassenen personenbezogenen Daten verarbeitet.`,
    eyebrow: "Dokument",
    title: ["Datenschutz", "erklärung"],
    updatedLabel: "Stand",
    updated: "13. Dezember 2026",
    home: "← Zur Startseite",
    back: "← Zurück zur Startseite",
    blocks: (url) => [
        { title: "Musterdokument", text: ["Diese Datenschutzerklärung ist ein allgemeines Muster für eine fiktive Demo-Website. Sie stellt keine Rechtsberatung dar und muss vor jeder realen Nutzung durch eine von einem qualifizierten Juristen geprüfte Erklärung ersetzt werden."] },
        { title: "Verantwortlicher", text: [
            `Diese Erklärung beschreibt die Verarbeitung personenbezogener Daten auf ${url}. Verantwortlicher im Sinne von Art. 4 Nr. 7 DSGVO: ${legal.operator}, tätig unter „${legal.brand}“, ${legal.address}. Kontakt: ${legal.email}, ${legal.phone}.`] },
        { title: "Verarbeitete Daten", items: [
            "Name, Telefonnummer und Nachrichtentext aus dem Kontaktformular;",
            "Angaben, die Sie uns bei Anrufen oder in Messenger-Gesprächen mitteilen;",
            "technische Daten (IP-Adresse, Browsertyp, Datum und Uhrzeit der Anfrage) in den Logs des Hostings und des Content-Delivery-Netzwerks;",
            "bei Einwilligung in Marketing-Cookies: Cookie-Kennungen und Conversion-Daten von Google Ads."],
          after: ["Bitte senden Sie über das Formular keine Falldetails, Ausweisdokumente oder anderen sensiblen Daten. Einzelheiten besprechen wir in der Beratung."] },
        { title: "Zwecke und Rechtsgrundlagen", items: [
            "Beantwortung Ihrer Anfrage und Terminvereinbarung – Art. 6 Abs. 1 lit. b DSGVO (vorvertragliche Maßnahmen) bzw. lit. a (Ihre Einwilligung durch Absenden des Formulars);",
            "Sicherheit und stabiler Betrieb der Website – Art. 6 Abs. 1 lit. f DSGVO (berechtigte Interessen);",
            "Messung der Werbewirksamkeit – Art. 6 Abs. 1 lit. a DSGVO (Einwilligung über das Cookie-Banner);",
            "Erfüllung rechtlicher Pflichten – Art. 6 Abs. 1 lit. c DSGVO."],
          after: ["Ohne gesonderte Einwilligung versenden wir keine Newsletter und treffen keine ausschließlich automatisierten Entscheidungen."] },
        { title: "Empfänger und Drittlandübermittlung", text: ["Wir verkaufen Ihre Daten nicht. Dienstleister verarbeiten Daten in unserem Auftrag auf Grundlage von Auftragsverarbeitungsverträgen:"],
          items: ["Cloudflare / Vercel – Hosting und Content-Delivery;", "Resend – Versand der Benachrichtigungs-E-Mail;", "Telegram – interne Benachrichtigung über eine neue Anfrage;", "Google (Google Ads) – Conversion-Messung, nur mit Ihrer Einwilligung."],
          after: ["Einige Anbieter haben ihren Sitz außerhalb der EU/des EWR. In diesem Fall stützt sich die Übermittlung auf einen Angemessenheitsbeschluss oder Standardvertragsklauseln (Art. 44 ff. DSGVO). Daten können zudem an Behörden offengelegt werden, soweit gesetzlich vorgeschrieben."] },
        { title: "Speicherdauer", text: ["Anfragen werden nur so lange gespeichert, wie es für ihre Bearbeitung und zur Erfüllung gesetzlicher Pflichten erforderlich ist, höchstens jedoch 12 Monate nach dem letzten Kontakt, sofern kein Mandatsvertrag oder Gesetz eine längere Speicherung verlangt. Danach werden die Daten gelöscht oder anonymisiert."] },
        { title: "Ihre Rechte", items: [
            "Auskunft (Art. 15), Berichtigung (Art. 16) und Löschung (Art. 17);",
            "Einschränkung der Verarbeitung (Art. 18) und Datenübertragbarkeit (Art. 20);",
            "Widerspruch gegen Verarbeitung auf Grundlage berechtigter Interessen (Art. 21);",
            "jederzeitiger Widerruf der Einwilligung, ohne dass die frühere Verarbeitung berührt wird (Art. 7 Abs. 3);",
            "Beschwerde bei Ihrer zuständigen Datenschutz-Aufsichtsbehörde."],
          after: [`Zur Ausübung Ihrer Rechte schreiben Sie an ${legal.email}. Wir antworten innerhalb eines Monats.`] },
        { title: "Cookies", text: ["Technisch notwendige Cookies werden automatisch gesetzt. Marketing-Cookies und Google-Technologien werden erst nach Ihrer Zustimmung im Cookie-Banner verwendet; Sie können jederzeit ablehnen oder Ihre Wahl ändern und Cookies in den Browsereinstellungen löschen."] },
        { title: "Sicherheit", text: ["Die Website nutzt eine verschlüsselte Verbindung (HTTPS); der Zugriff auf Anfragen ist auf befugte Personen beschränkt. Keine Übertragung über das Internet ist vollständig sicher."] },
        { title: "Änderungen", text: ["Wir können diese Erklärung aktualisieren. Die aktuelle Fassung ist stets auf dieser Seite abrufbar; das Datum der letzten Aktualisierung steht oben."] },
    ],
};

const fr: Page = {
    metaTitle: "Politique de confidentialité",
    metaDesc: (n) => `Comment ${n} traite les données personnelles laissées sur le site.`,
    eyebrow: "Document",
    title: ["Politique de", "confidentialité"],
    updatedLabel: "Mise à jour",
    updated: "13 décembre 2026",
    home: "← Accueil",
    back: "← Retour à l'accueil",
    blocks: (url) => [
        { title: "Document type", text: ["Cette politique de confidentialité est un modèle générique conçu pour un site de démonstration fictif. Elle ne constitue pas un conseil juridique et doit être remplacée par une politique validée par un juriste qualifié avant tout usage réel."] },
        { title: "Responsable du traitement", text: [
            `Cette politique explique comment les données personnelles sont traitées sur ${url}. Responsable du traitement au sens de l'art. 4, 7) du RGPD : ${legal.operator}, exerçant sous la marque « ${legal.brand} », ${legal.address}. Contact : ${legal.email}, ${legal.phone}.`] },
        { title: "Données traitées", items: [
            "le nom, le numéro de téléphone et le message saisis dans le formulaire de contact ;",
            "les informations que vous nous communiquez lors d'appels ou d'échanges par messagerie ;",
            "les données techniques (adresse IP, type de navigateur, date et heure de la requête) enregistrées dans les journaux de l'hébergement et du réseau de diffusion ;",
            "si vous acceptez les cookies marketing : identifiants de cookies et données de conversion de Google Ads."],
          after: ["Merci de ne pas transmettre via le formulaire les détails de votre affaire, des pièces d'identité ou d'autres données sensibles. Nous en discuterons lors de la consultation."] },
        { title: "Finalités et bases juridiques", items: [
            "répondre à votre demande et organiser une consultation – art. 6, 1, b) du RGPD (mesures précontractuelles) ou a) (votre consentement en envoyant le formulaire) ;",
            "sécurité et bon fonctionnement du site – art. 6, 1, f) du RGPD (intérêts légitimes) ;",
            "mesure de l'efficacité publicitaire – art. 6, 1, a) du RGPD (consentement via le bandeau de cookies) ;",
            "respect des obligations légales – art. 6, 1, c) du RGPD."],
          after: ["Nous n'envoyons pas de newsletters sans consentement distinct et ne prenons aucune décision fondée exclusivement sur un traitement automatisé."] },
        { title: "Destinataires et transferts internationaux", text: ["Nous ne vendons pas vos données. Des prestataires traitent les données pour notre compte en vertu de contrats de sous-traitance :"],
          items: ["Cloudflare / Vercel – hébergement et diffusion de contenu ;", "Resend – envoi de l'e-mail de notification ;", "Telegram – notification interne d'une nouvelle demande ;", "Google (Google Ads) – mesure des conversions, uniquement avec votre consentement."],
          after: ["Certains prestataires sont établis hors de l'UE/EEE. Dans ce cas, les transferts reposent sur une décision d'adéquation ou des clauses contractuelles types (art. 44 et s. du RGPD). Les données peuvent aussi être communiquées aux autorités lorsque la loi l'exige."] },
        { title: "Durée de conservation", text: ["Les demandes sont conservées uniquement le temps nécessaire à leur traitement et au respect des obligations légales, au maximum 12 mois après le dernier contact, sauf si un contrat d'assistance juridique ou la loi impose une durée plus longue. Les données sont ensuite supprimées ou anonymisées."] },
        { title: "Vos droits", items: [
            "accès (art. 15), rectification (art. 16) et effacement (art. 17) ;",
            "limitation du traitement (art. 18) et portabilité (art. 20) ;",
            "opposition au traitement fondé sur les intérêts légitimes (art. 21) ;",
            "retrait du consentement à tout moment, sans effet sur les traitements antérieurs (art. 7, 3) ;",
            "introduction d'une réclamation auprès de votre autorité de contrôle de la protection des données."],
          after: [`Pour exercer vos droits, écrivez à ${legal.email}. Nous répondons dans un délai d'un mois.`] },
        { title: "Cookies", text: ["Les cookies strictement nécessaires sont déposés automatiquement. Les cookies marketing et les technologies Google ne sont utilisés qu'après votre acceptation dans le bandeau de cookies ; vous pouvez refuser ou modifier votre choix à tout moment et supprimer les cookies dans votre navigateur."] },
        { title: "Sécurité", text: ["Le site utilise une connexion chiffrée (HTTPS) et l'accès aux demandes est limité aux personnes autorisées. Aucune transmission sur Internet n'est totalement sécurisée."] },
        { title: "Modifications", text: ["Nous pouvons mettre à jour cette politique. La version en vigueur est toujours disponible sur cette page ; la date de dernière mise à jour figure en haut."] },
    ],
};

export const privacyPages: Record<Lang, Page> = { en, de, fr };

export const successPages: Record<Lang, { title: string; text: string; home: string; back: string }> = {
    en: { title: "Request Received", text: "Thank you! We will contact you shortly.", home: "← To home", back: "← Return to home" },
    de: { title: "Anfrage erhalten", text: "Vielen Dank! Wir melden uns in Kürze bei Ihnen.", home: "← Zur Startseite", back: "← Zurück zur Startseite" },
    fr: { title: "Demande reçue", text: "Merci ! Nous vous contacterons très prochainement.", home: "← Accueil", back: "← Retour à l'accueil" },
};
