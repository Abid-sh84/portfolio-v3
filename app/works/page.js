import Shell from "@/components/layout/Shell";
import WorksView from "@/components/pages/WorksView";
import { cases, pageMeta } from "@/lib/pages";
import { work } from "@/lib/site";

export const metadata = pageMeta("/works", "Work", "Projects designed, built and deployed by Abid Shaikh.");

export default function Works() {
  return (
    <Shell>
      <WorksView cases={cases} soon={work.filter((item) => !item.image)} />
    </Shell>
  );
}
