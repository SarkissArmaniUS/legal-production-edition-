import { LangAttr } from "@/components/ui/LangAttr";
import { layoutMetadata } from "@/lib/seo";

export const metadata = layoutMetadata("de");

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <LangAttr lang="de" />
      {children}
    </>
  );
}
