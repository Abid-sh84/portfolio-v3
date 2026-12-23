/**
 * app/blog/page.js — Blog Listing Page
 *
 * Route: /blog
 * - Server Component (SSG by default)
 * - Renders all published blogs with category/tag filters
 * - Featured posts section at the top
 * - Full SEO: metadata, Open Graph, JSON-LD WebSite schema
 */

import Link from "next/link";
import {
  getAllBlogs,
  getFeaturedBlogs,
  getAllCategories,
  getBlogsByCategory,
  getBlogsByTag,
} from "@/lib/blog";
import { generateWebSiteSchema, SITE_URL } from "@/lib/seo";
import { PostCard } from "@/components/shared/parts";

// ── Metadata ───────────────────────────────────────────────────────────────
// Static metadata for the main /blog listing page.
// NOTE: This is NOT used when filters (?category= or ?tag=) are active;
//       those filtered pages get noindex via the Page Component below
//       (see the <meta name="robots"> injection approach).
export const metadata = {
  title: "Blog — Abid Shaikh | Full Stack Developer",
  description:
    "Technical articles on Full Stack Development, Next.js, MERN stack, SEO strategy, and AI integration by Abid Shaikh.",
  // keywords intentionally omitted — Google ignores this tag
  alternates: {
    canonical: `${SITE_URL}/blog`,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/blog`,
    title: "Blog — Abid Shaikh",
    description:
      "Technical articles on Full Stack Development, Next.js, MERN stack, SEO, and AI by Abid Shaikh.",
    siteName: "Abid Shaikh",
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "Abid Shaikh Developer Blog",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog — Abid Shaikh",
    description: "Technical blog on Full Stack Dev, SEO, AI Integration",
    creator: "@shkabid40",
    images: [`${SITE_URL}/opengraph-image`],
  },
};


// ── Page Component ─────────────────────────────────────────────────────────
export default async function BlogPage({ searchParams }) {
  // Support URL-based filtering: /blog?category=SEO or /blog?tag=nextjs
  const params = await searchParams;
  const activeCategory = params?.category || null;
  const activeTag = params?.tag || null;
  const isFiltered = !!activeCategory || !!activeTag;

  const allBlogs = getAllBlogs();
  const featuredBlogs = getFeaturedBlogs();
  const categories = getAllCategories();

  // Apply filter
  let displayedBlogs = allBlogs;
  if (activeCategory) {
    displayedBlogs = getBlogsByCategory(activeCategory);
  } else if (activeTag) {
    displayedBlogs = getBlogsByTag(activeTag);
  }

  const websiteSchema = generateWebSiteSchema();

  return (
    <>
      {/* Prevent filtered URLs (/blog?category=X or /blog?tag=Y) from being
          indexed — they are thin duplicate views of the main /blog listing.
          The main /blog page (no filters) is unaffected (index: true via metadata). */}
      {isFiltered && (
        <meta name="robots" content="noindex, follow" />
      )}

      {/* JSON-LD WebSite schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />

      <header className="journal-head">
        <h1>Journal</h1>
        <p>Notes on building, deploying and securing full stack products. Start here.</p>
      </header>

      {!isFiltered && featuredBlogs.length > 0 && (
        <section className="shipped" aria-label="Featured articles">
          <h2>Popular articles</h2>
          <div className="popular">
            {featuredBlogs.map((blog, i) => (
              <PostCard key={blog.slug} blog={blog} big={i === 0} />
            ))}
          </div>
        </section>
      )}

      <section className="shipped" aria-label="All articles">
        <h2>{activeCategory ? activeCategory : activeTag ? `#${activeTag}` : "All articles"}</h2>
        <nav className="chips" aria-label="Categories">
          <Link href="/blog" className={isFiltered ? "" : "on"}>All</Link>
          {categories.map(({ name }) => (
            <Link key={name} href={`/blog?category=${encodeURIComponent(name)}`} className={activeCategory === name ? "on" : ""}>
              {name}
            </Link>
          ))}
        </nav>
        <div className="posts">
          {displayedBlogs.map((blog) => (
            <PostCard key={blog.slug} blog={blog} />
          ))}
        </div>
        {displayedBlogs.length === 0 && <p>No posts found.</p>}
      </section>
    </>
  );
}
