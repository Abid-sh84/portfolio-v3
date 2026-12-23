import { notFound } from "next/navigation";
import Landing from "@/components/pages/Landing";
import { industries, pageMeta } from "@/lib/pages";

export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(industries).map((slug) => ({ slug }));

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const page = industries[slug];
  return page ? pageMeta(`/industries/${slug}`, page.nav, page.intro) : {};
}

export default async function Page({ params }) {
  const { slug } = await params;
  if (!industries[slug]) notFound();
  return <Landing page={industries[slug]} />;
}
