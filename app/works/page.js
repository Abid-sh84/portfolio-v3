import JsonLd from "@/components/shared/JsonLd";
import { pageSchema } from "@/lib/schema";
import Shell from "@/components/layout/Shell";
import WorksView from "@/components/pages/WorksView";
import { cases, pageMeta } from "@/lib/pages";
import { work } from "@/lib/site";

export const metadata = pageMeta("/works", "Projects and case studies", "Projects designed, built and deployed by Abid Shaikh, including EduPrompt AI, an AI study platform, and QuickBite, a food ordering platform.");

export default function Works() {
  return (
    <Shell>
      <JsonLd data={pageSchema("/works", "Work", { type: "CollectionPage" })} />
      <WorksView cases={cases} soon={work.filter((item) => !item.image)} />
    </Shell>
  );
}
