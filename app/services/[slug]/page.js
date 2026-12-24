import JsonLd from "@/components/shared/JsonLd";
import { pageSchema, PERSON_ID } from "@/lib/schema";
import { notFound } from "next/navigation";
import Landing from "@/components/pages/Landing";
import { services, pageMeta } from "@/lib/pages";

export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(services).map((slug) => ({ slug }));

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const page = services[slug];
  return page ? pageMeta(`/services/${slug}`, page.nav, page.meta) : {};
}

export default async function Page({ params }) {
  const { slug } = await params;
  const page = services[slug];
  if (!page) notFound();
  return (
    <>
      <JsonLd data={pageSchema(`/services/${slug}`, page.nav, { mainEntity: { "@type": "Service", name: page.nav, description: page.meta, provider: { "@id": PERSON_ID } } })} />
      <Landing page={page} />
    </>
  );
}
