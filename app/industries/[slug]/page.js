import JsonLd from "@/components/shared/JsonLd";
import { pageSchema } from "@/lib/schema";
import { notFound } from "next/navigation";
import Landing from "@/components/pages/Landing";
import { industries, pageMeta } from "@/lib/pages";

export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(industries).map((slug) => ({ slug }));

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const page = industries[slug];
  return page ? pageMeta(`/industries/${slug}`, page.nav, page.meta) : {};
}

export default async function Page({ params }) {
  const { slug } = await params;
  const page = industries[slug];
  if (!page) notFound();
  return (
    <>
      <JsonLd data={pageSchema(`/industries/${slug}`, page.nav, { about: page.nav })} />
      <Landing page={page} />
    </>
  );
}
