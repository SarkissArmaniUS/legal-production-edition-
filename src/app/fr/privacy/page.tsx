import type { Metadata } from "next";
import { PrivacyView } from "@/components/pages/LegalViews";
import { site } from "@/lib/content";
import { privacyPages } from "@/lib/privacy";
import { prefix } from "@/lib/i18n";

const p = privacyPages["fr"];
export const metadata: Metadata = {
    title: p.metaTitle,
    description: p.metaDesc(site.name),
    alternates: { canonical: `${prefix("fr")}/privacy` },
};

export default function Page() {
    return <PrivacyView lang="fr" />;
}
