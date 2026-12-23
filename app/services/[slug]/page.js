import { notFound } from "next/navigation";
import Landing from "@/components/pages/Landing";
import { services, pageMeta } from "@/lib/pages";

export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(services).map((slug) => ({ slug }));

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const page = services[slug];
  return page ? pageMeta(`/services/${slug}`, page.nav, page.intro) : {};
}

export default async function Page({ params }) {
  const { slug } = await params;
  if (!services[slug]) notFound();
  return <Landing page={services[slug]} />;
}
