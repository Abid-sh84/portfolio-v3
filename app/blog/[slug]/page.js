/**
 * app/blog/[slug]/page.js — Individual Blog Post Page
 *
 * Route: /blog/[slug]
 * - Server Component (Static generation via generateStaticParams)
 * - Renders MDX content with custom components
 * - Sidebar: Table of Contents
 * - Footer: Related posts, Prev/Next navigation
 * - Full SEO: generateMetadata, JSON-LD BlogPosting + Breadcrumb
 */

import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import {
  getBlogBySlug,
  getAllBlogSlugs,
  getRelatedBlogs,
  getAdjacentBlogs,
  extractTOC,
  formatDate,
} from "@/lib/blog";
import {
  generateBlogMetadata,
  generateBlogPostingSchema,
  generateBreadcrumbSchema,
  generateFAQSchema,
} from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { PostCard } from "@/components/shared/parts";
import { contact } from "@/lib/site";
import TableOfContents from "@/components/blog/TableOfContents";
import BlogNavigation from "@/components/blog/BlogNavigation";

// MDX options with rehype/remark plugins configured in next.config.mjs
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
// rehypeAutolinkHeadings intentionally removed — it was appending a "#" anchor
// link to every heading, creating a 3rd duplicate for every TOC entry (on top
// of the inline TOC list and the sticky sidebar TOC). That inflated the page to
// 120+ self-referential fragment links, which Google's quality algorithms flag
// as a low-quality signal → "Crawled – currently not indexed".
import rehypeHighlight from "rehype-highlight";

// Force static generation for all blog posts.
// Ensures Google gets fast pre-rendered HTML — critical for indexing.
export const dynamic = "force-static";
// Revalidate every 24h so post edits propagate without a full redeploy.
export const revalidate = 86400;

// ── Custom MDX components ─────────────────────────────────────────────────
import {
  Pipeline,
  StatRow,
  Stat,
  Comparison,
  Callout,
  ScoreBar,
  RAGFlow,
  EmbeddingViz,
  RankingFormula,
} from "@/components/blog/MDXComponents";
// (Inline here to avoid "use client" in this Server Component)
const mdxComponents = {
  h2: ({ children, id }) => (
    <h2 id={id} className="text-2xl font-bold mt-10 mb-4 text-foreground scroll-mt-24">
      {children}
    </h2>
  ),
  h3: ({ children, id }) => (
    <h3 id={id} className="text-xl font-semibold mt-8 mb-3 text-foreground scroll-mt-24">
      {children}
    </h3>
  ),
  h4: ({ children }) => (
    <h4 className="text-lg font-semibold mt-6 mb-2 text-foreground">{children}</h4>
  ),
  p: ({ children }) => (
    <p className="mb-4 text-[15px] leading-7 text-muted-foreground">{children}</p>
  ),
  a: ({ href, children }) => {
    const isExternal = href?.startsWith("http");
    return (
      <a
        href={href}
        className="text-green-500 underline underline-offset-2 hover:text-green-400 transition-colors"
        {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
      </a>
    );
  },
  blockquote: ({ children }) => (
    <blockquote className="my-6 border-l-4 border-green-500 pl-5 py-1 bg-green-500/5 rounded-r-lg italic text-muted-foreground">
      {children}
    </blockquote>
  ),
  code: ({ children, className }) => {
    if (className) {
      return <code className={`${className} text-sm`}>{children}</code>;
    }
    return (
      <code className="px-1.5 py-0.5 rounded text-sm font-mono bg-muted text-green-500 border border-border">
        {children}
      </code>
    );
  },
  pre: ({ children }) => (
    <pre className="my-6 overflow-x-auto rounded-xl bg-[#0d1117] border border-border p-4 text-sm leading-relaxed">
      {children}
    </pre>
  ),
  ul: ({ children }) => (
    <ul className="my-4 ml-6 space-y-2 list-disc text-muted-foreground text-[15px]">{children}</ul>
  ),
  ol: ({ children }) => (
    <ol className="my-4 ml-6 space-y-2 list-decimal text-muted-foreground text-[15px]">{children}</ol>
  ),
  li: ({ children }) => <li className="leading-relaxed">{children}</li>,
  hr: () => <hr className="my-8 border-border" />,
  table: ({ children }) => (
    <div className="my-6 overflow-x-auto rounded-lg border border-border">
      <table className="w-full text-sm text-left">{children}</table>
    </div>
  ),
  thead: ({ children }) => <thead className="bg-muted text-foreground font-medium">{children}</thead>,
  tbody: ({ children }) => <tbody className="divide-y divide-border">{children}</tbody>,
  tr: ({ children }) => <tr className="transition-colors hover:bg-muted/50">{children}</tr>,
  th: ({ children }) => <th className="px-4 py-3">{children}</th>,
  td: ({ children }) => <td className="px-4 py-3 text-muted-foreground">{children}</td>,
  strong: ({ children }) => <strong className="font-semibold text-foreground">{children}</strong>,
  em: ({ children }) => <em className="italic">{children}</em>,

  // ── Rich visual components ────────────────────────────────────────────
  Pipeline,
  StatRow,
  Stat,
  Comparison,
  Callout,
  ScoreBar,
  RAGFlow,
  EmbeddingViz,
  RankingFormula,
};

// ── Static Generation ─────────────────────────────────────────────────────
export async function generateStaticParams() {
  const slugs = getAllBlogSlugs();
  return slugs.map((slug) => ({ slug }));
}

// ── SEO Metadata ──────────────────────────────────────────────────────────
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const blog = getBlogBySlug(slug);
  // 404 pages must be noindex — never return an empty object for missing posts
  if (!blog) {
    return {
      title: "Post Not Found",
      robots: { index: false, follow: false },
    };
  }
  return generateBlogMetadata(blog);
}

// ── Page Component ────────────────────────────────────────────────────────
export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const blog = getBlogBySlug(slug);

  if (!blog) notFound();

  const { frontmatter, content, readingTime } = blog;
  const toc = extractTOC(content);
  const relatedPosts = getRelatedBlogs(slug, frontmatter.tags, frontmatter.category);
  const { prev, next } = getAdjacentBlogs(slug);

  // JSON-LD schemas
  const blogPostingSchema = generateBlogPostingSchema(blog);
  const breadcrumbSchema = generateBreadcrumbSchema(slug, frontmatter.title);
  const faqSchema = generateFAQSchema(content);

  return (
    <>
      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}

      {/* Syntax highlight styles */}
      {/* eslint-disable-next-line @next/next/no-css-tags */}
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/styles/github-dark.min.css"
      />

      <header className="post-hero">
        <div>
          <nav aria-label="Breadcrumb">
            <Link href="/">Home</Link> › <Link href="/blog">Blog</Link>
          </nav>
          <p className="chips"><span>{frontmatter.category}</span></p>
          <h1>{frontmatter.title}</h1>
          <p>{frontmatter.author} · {formatDate(frontmatter.date)}{frontmatter.lastModified && ` · Updated ${formatDate(frontmatter.lastModified)}`} · {readingTime}</p>
          <a href={contact.call} className="btn">Book a call</a>
        </div>
        {frontmatter.coverImage && (
          <div className="post-cover">
            <Image src={frontmatter.coverImage} alt={frontmatter.title} fill priority sizes="(max-width: 900px) 100vw, 500px" />
          </div>
        )}
      </header>

      <div className="post-layout">
            <aside aria-label="Article navigation">
              <TableOfContents toc={toc} />
              <div className="promo">
                <strong>The developer for your next project</strong>
                <a href={contact.call}>Book a free call</a>
              </div>
            </aside>

            {/* MDX Content */}
            <article aria-label="Blog post content">
              <MDXRemote
                source={content}
                components={mdxComponents}
                options={{
                  mdxOptions: {
                    remarkPlugins: [remarkGfm],
                    rehypePlugins: [
                      // rehype-slug: adds id="" attributes to headings so TOC links work
                      rehypeSlug,
                      // rehypeAutolinkHeadings removed — was causing 3x duplicate links
                      // per heading → Google flagged page as "Crawled – not indexed"
                      rehypeHighlight,
                    ],
                  },
                }}
              />

              {/* Bottom navigation */}
              <div className="author">
                <strong>{frontmatter.author}</strong>
                <span>Full Stack Developer · MERN Stack · AI Integration</span>
                <p>
                  B.Sc. in Computer Science, Mumbai University (GPA 8.63). 2+ years building production-grade web
                  applications with React, Node.js, and AI APIs. Creator of EduPrompt AI and QuickBite.
                </p>
                <a href="https://github.com/Abid-sh84" target="_blank" rel="noopener noreferrer">GitHub →</a>
                <a href="https://www.linkedin.com/in/shkabid40/" target="_blank" rel="noopener noreferrer">LinkedIn →</a>
              </div>

              <BlogNavigation prev={prev} next={next} />
            </article>

      </div>

      <section className="shipped">
        <h2>Similar articles</h2>
        <div className="posts">
          {relatedPosts.map((post) => (
            <PostCard key={post.slug} blog={post} />
          ))}
        </div>
      </section>
    </>
  );
}
