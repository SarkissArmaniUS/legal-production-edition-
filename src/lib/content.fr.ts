import type { ServiceItem, TeamMember } from "@/types/types";
import { site as siteEn } from "./content";

export { roman, media } from "./content";

export const site = {
    ...siteEn,
    tagline: "L'ordre au service de vos résultats",
    hours: "Lun–Ven · 9h00–19h00",
};

export const nav = [
    { href: "#top", label: "Accueil" },
    { href: "#services", label: "Services" },
    { href: "#about", label: "À propos" },
    { href: "#cases", label: "Dossiers" },
    { href: "#reviews", label: "Avis" },
    { href: "#contact", label: "Contact" },
];

export const audience = [
    {
        title: "Pour les particuliers",
        lead: "Une protection dans les situations où une erreur peut coûter la liberté, les biens ou la famille.",
        items: ["Évaluation juridique de la situation et stratégie", "Questions militaires : TCC, VLC, sursis", "Défense dans les procédures pénales", "Litiges familiaux, successoraux et patrimoniaux"],
        cta: "Décrire la situation",
    },
];

export const teamIntro =
    "Une équipe d'avocats et de juristes qui mènent les dossiers de la première consultation jusqu'à la décision et rendent compte au client à chaque étape.";

export const team: TeamMember[] = [
    { name: "Prénom Nom", role: "Cofondateur, directeur financier", practice: ["Domaine d'intervention"], experience: "Années de pratique", bio: "Brève description de l'expérience et de l'approche. À remplacer par des données réelles.", photo: "/team/member-1.svg" },
    { name: "Prénom Nom", role: "Cofondateur, avocat", practice: ["Domaine d'intervention"], experience: "Années de pratique", bio: "Brève description de l'expérience et de l'approche. À remplacer par des données réelles.", photo: "/team/member-2.svg" },
    { name: "Prénom Nom", role: "Avocat", practice: ["Domaine d'intervention"], experience: "Années de pratique", bio: "Brève description de l'expérience et de l'approche. À remplacer par des données réelles.", photo: "/team/member-3.svg" },
    { name: "Prénom Nom", role: "Juriste", practice: ["Domaine d'intervention"], experience: "Années de pratique", bio: "Brève description de l'expérience et de l'approche. À remplacer par des données réelles.", photo: "/team/member-4.svg" },
    { name: "Prénom Nom", role: "Conseiller juridique", practice: ["Domaine d'intervention"], experience: "Années de pratique", bio: "Brève description de l'expérience et de l'approche. À remplacer par des données réelles.", photo: "/team/member-5.svg" },
];

export const steps = [
    { title: "Contact", text: "Appelez-nous ou envoyez une demande — nous vous répondons le jour même." },
    { title: "Analyse", text: "Nous étudions les documents, les circonstances et les risques." },
    { title: "Stratégie", text: "Nous proposons un plan d'action, des délais et un coût." },
    { title: "Résultat", text: "Nous menons le dossier jusqu'à la décision et rendons compte à chaque étape." },
];

export const cases = [
    { area: "Droit militaire", date: "Octobre 2026", title: "Annulation de la décision de la VLC", result: "Reconnu inapte, prestations accordées" },
    { area: "Droit administratif", date: "Septembre 2026", title: "Classement de la procédure fondée sur l'art. 130 du CCAO", result: "Classement complet de l'affaire obtenu" },
    { area: "Droit pénal", date: "Septembre 2026", title: "Modification d'une mesure de sûreté", result: "Allègement de la mesure obtenu" },
    { area: "Droit civil", date: "Août 2026", title: "Recouvrement d'une créance issue d'un prêt", result: "Créance intégralement remboursée" },
];

export const stats = [
    { value: "15+", label: "ans de pratique" },
    { value: "500+", label: "dossiers menés à bien" },
    { value: "100%", label: "confidentialité" },
];

export const trust = [
    { icon: "lock", title: "Confidentialité", text: "Tout ce que vous nous confiez est protégé par le secret professionnel de l'avocat." },
    { icon: "pen", title: "Responsabilité", text: "Nous consignons nos engagements dans le contrat et rendons compte à chaque étape." },
    { icon: "target", title: "Approche individuelle", text: "Nous construisons la stratégie pour votre situation, pas selon un modèle." },
    { icon: "shield", title: "Dossiers complexes", text: "Nous acceptons les dossiers atypiques que d'autres refusent." },
] as const;

export const reviews = [
    { text: "La décision de la VLC a été contestée en trois semaines. Tout était clair : stratégie, délais, résultat. Merci pour la sérénité dans un moment très difficile.", name: "Client particulier", meta: "Droit militaire · Kyiv" },
    { text: "L'affaire fondée sur l'art. 130 du CCAO a été entièrement classée. L'avocat était présent à chaque rendez-vous et toujours joignable.", name: "Maryna D.", meta: "Droit administratif · en ligne" },
    { text: "On m'a aidé à récupérer la créance issue du contrat de prêt. Chaque étape a été expliquée, et le contact a été maintenu jusqu'à la décision du tribunal.", name: "Client particulier", meta: "Droit civil · Dnipro" },
];

export const services: ServiceItem[] = [
    {
        title: "DROIT MILITAIRE",
        text: "TCC, VLC, sursis, mobilisation, service, prestations",
        slug: "military-law",
        seoTitle: "Avocat en droit militaire à Kyiv",
        seoDescription: "Contestation des décisions de la VLC et du TCC, sursis, mobilisation, prestations aux militaires. Consultation d'un avocat à Kyiv et en ligne dans toute l'Ukraine.",
        details: {
            lead: "TCC (centre territorial de recrutement), VLC (commission médico-militaire), mobilisation, sursis, service militaire et garanties sociales des militaires.",
            itemsTitle: "Ce que nous faisons :",
            items: [
                "Procédures pénales pour absence non autorisée (AWOL)",
                "Contestation des conclusions et décisions de la VLC",
                "Accompagnement lors de la visite médicale de la VLC",
                "Contestation des décisions du TCC et du service de sécurité",
                "Questions d'enregistrement militaire",
                "Obtention et confirmation du droit à un sursis",
                "Contestation d'une mobilisation illégale",
                "Questions de conscription et de service militaire",
                "Libération du service militaire pour les motifs prévus par la loi",
                "Prestations aux militaires et aux membres de leur famille",
                "Établissement d'une blessure, d'une maladie et du lien de causalité",
                "Contestation de l'inaction du commandement",
                "Protection des droits des militaires pendant le service",
                "Requêtes d'avocat et représentation auprès des organismes publics et des unités militaires",
                "Accompagnement au TCC",
            ],
            btn: "ÉVALUER MA SITUATION",
        },
    },
    {
        title: "DROIT PÉNAL",
        text: "Défense à tous les stades de la procédure pénale — de l'interrogatoire au tribunal",
        slug: "criminal-law",
        seoTitle: "Avocat pénaliste à Kyiv",
        seoDescription: "Défense à tous les stades de la procédure pénale : de l'interrogatoire au tribunal. Consultation d'un avocat à Kyiv et en ligne.",
        details: {
            lead: "Protection des droits et des intérêts du client à tous les stades de la procédure pénale — de la perquisition et de l'interrogatoire jusqu'au tribunal.",
            itemsTitle: "Ce que nous faisons :",
            items: [
                "Défense pendant l'enquête préliminaire",
                "Assistance de l'avocat lors des interrogatoires et des actes d'enquête",
                "Défense des suspects et des accusés",
                "Rédaction de requêtes, de demandes et d'observations",
                "Contestation des décisions, actes et omissions illégaux de l'enquêteur",
                "Questions relatives aux mesures de sûreté",
                "Participation aux audiences",
                "Élaboration d'une stratégie de défense",
                "Défense en appel et en cassation",
            ],
            btn: "OBTENIR UNE DÉFENSE",
        },
    },
    {
        title: "DROIT ADMINISTRATIF",
        text: "Art. 130 du CCAO, contestation des décisions des autorités, litiges administratifs",
        slug: "administrative-law",
        seoTitle: "Avocat en droit administratif à Kyiv",
        seoDescription: "Affaires fondées sur l'art. 130 du CCAO, contestation des décisions des autorités, litiges administratifs. Consultation d'un avocat à Kyiv et en ligne.",
        details: {
            lead: "Contestation des décisions des autorités, infractions administratives et protection des droits des citoyens dans leurs relations avec l'État.",
            itemsTitle: "Ce que nous faisons :",
            items: [
                "Contestation des arrêtés et décisions des autorités publiques",
                "Affaires fondées sur l'art. 130 du CCAO",
                "Contestation des procès-verbaux d'infractions administratives",
                "Défense dans les affaires d'infractions administratives",
                "Contestation des décisions et actes des collectivités locales",
                "Litiges avec les organismes publics",
                "Contestation de l'inaction des titulaires de l'autorité publique",
                "Rédaction de recours administratifs",
                "Représentation devant le tribunal administratif",
                "Appel et cassation",
            ],
            btn: "CONTESTER LA DÉCISION",
        },
    },
    {
        title: "DROIT CIVIL",
        text: "Créances, contrats, successions, litiges patrimoniaux et familiaux",
        slug: "civil-law",
        seoTitle: "Avocat en droit civil à Kyiv",
        seoDescription: "Litiges contractuels, recouvrement de créances, successions, litiges familiaux et patrimoniaux. Consultation d'un avocat à Kyiv et en ligne.",
        details: {
            lead: "Protection des droits patrimoniaux et personnels dans les litiges contractuels, successoraux, familiaux et autres litiges de droit civil.",
            itemsTitle: "Ce que nous faisons :",
            items: [
                "Litiges contractuels",
                "Recouvrement de créances",
                "Réparation des dommages matériels et moraux",
                "Litiges successoraux",
                "Protection du droit de propriété",
                "Partage des biens",
                "Litiges familiaux et patrimoniaux",
                "Pension alimentaire",
                "Détermination de la résidence de l'enfant",
                "Établissement et contestation de la paternité",
                "Représentation devant les tribunaux",
                "Appel et cassation",
            ],
            btn: "DISCUTER DU DOSSIER",
        },
    },
];
