import type { Metadata } from "next";
import { SuccessView } from "@/components/pages/LegalViews";
import { successPages } from "@/lib/privacy";

export const metadata: Metadata = {
    title: successPages["de"].title,
    robots: { index: false, follow: false },
};

export default function Page() {
    return <SuccessView lang="de" />;
}
