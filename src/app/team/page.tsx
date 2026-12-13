import { TeamView } from "@/components/pages/TeamView";
import { teamMetadata } from "@/lib/seo";

export const metadata = teamMetadata("en");

export default function TeamPage() {
    return <TeamView />;
}
