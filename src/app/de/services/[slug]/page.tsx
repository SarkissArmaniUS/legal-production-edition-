import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceView } from "@/components/pages/ServiceView";
import { getContent } from "@/lib/i18n";
import { serviceMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
    return getContent("de").services.map((s) => ({ slug: s.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    return serviceMetadata("de", (await params).slug);
}

export default async function ServicePage({ params }: Props) {
    const { slug } = await params;
    if (!getContent("de").services.some((s) => s.slug === slug)) notFound();
    return <ServiceView slug={slug} lang="de" />;
}
