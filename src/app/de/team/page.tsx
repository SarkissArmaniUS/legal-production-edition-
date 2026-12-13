import { TeamView } from "@/components/pages/TeamView";
import { teamMetadata } from "@/lib/seo";

export const metadata = teamMetadata("de");

export default function TeamPage() {
    return <TeamView lang="de" />;
}
