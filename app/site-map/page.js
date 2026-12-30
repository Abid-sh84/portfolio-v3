import JsonLd from "@/components/shared/JsonLd";
import { pageSchema } from "@/lib/schema";
import Link from "next/link";
import Shell from "@/components/layout/Shell";
import { getAllBlogs } from "@/lib/blog";
import { cases, industries, pageMeta, services } from "@/lib/pages";

export const metadata = pageMeta("/site-map", "Site map", "Every page on abidshaikh.dev: work, services, industries and developer articles by Abid Shaikh, full stack developer in Thane, India.");

export default function SiteMap() {
  const groups = {
    Menu: [["Home", "/"], ["Work", "/works"], ["About", "/about"], ["Journal", "/blog"], ["Contact", "/contact"]],
    Services: Object.entries(services).map(([slug, s]) => [s.nav, `/services/${slug}`]),
    Industries: Object.entries(industries).map(([slug, s]) => [s.nav, `/industries/${slug}`]),
    Company: [["Pricing", "/pricing"], ["Start a project", "/start-a-project"], ["Collaborate", "/join-us"]],
    Journal: getAllBlogs().map((b) => [b.frontmatter.title, `/blog/${b.slug}`]),
    "Selected work": cases.map((c) => [c.title, `/work/${c.slug}`]),
  };

  return (
    <Shell>
      <JsonLd data={pageSchema("/site-map", "Site map")} />
      <section className="sitemap">
        <h1>Site map</h1>
        <div>
          {Object.entries(groups).map(([title, links]) => (
            <div key={title}>
              <h2>{title}</h2>
              {links.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
            </div>
          ))}
        </div>
      </section>
    </Shell>
  );
}
