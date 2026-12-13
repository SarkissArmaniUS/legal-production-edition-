import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceView } from "@/components/pages/ServiceView";
import { getContent } from "@/lib/i18n";
import { serviceMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
    return getContent("en").services.map((s) => ({ slug: s.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    return serviceMetadata("en", (await params).slug);
}

export default async function ServicePage({ params }: Props) {
    const { slug } = await params;
    if (!getContent("en").services.some((s) => s.slug === slug)) notFound();
    return <ServiceView slug={slug} />;
}
