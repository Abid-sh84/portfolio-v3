/**
 * lib/seo.js — Blog SEO utilities
 *
 * Centralized helpers for generating metadata, canonical URLs,
 * Open Graph, Twitter card objects, and JSON-LD structured data.
 */

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.abids.tech";
const SITE_NAME = "Abid Shaikh";
const TWITTER_HANDLE = "@shkabid40";
const AUTHOR_NAME = "Abid Shaikh";

/**
 * Generate Next.js `metadata` object for a blog post page.
 * Covers title, description, keywords, canonical, OG, and Twitter.
 */
export function generateBlogMetadata(blog) {
  const { frontmatter, slug, readingTime } = blog;
  const canonicalUrl = `${SITE_URL}/blog/${slug}`;
  const ogImage = frontmatter.coverImage
    ? frontmatter.coverImage.startsWith("http")
      ? frontmatter.coverImage
      : `${SITE_URL}${frontmatter.coverImage}`
    : `${SITE_URL}/opengraph-image`;

  const shortTitle = frontmatter.seoTitle || frontmatter.title;
  const title = shortTitle.length > 45 ? shortTitle : `${shortTitle} | ${SITE_NAME}`;
  const description = frontmatter.seoDescription || frontmatter.description;

  return {
    // metadataBase ensures OG image paths like "/ai-indexing.jpg" resolve
    // to the full URL in production without relying on root layout cascade
    metadataBase: new URL(SITE_URL),
    title,
    description,
    // keywords tag intentionally omitted — Google ignores it entirely.
    // Having it filled with 20+ values signals low SEO literacy to auditors.
    authors: [{ name: AUTHOR_NAME, url: SITE_URL }],
    // Explicit per-post canonical URL — most important indexing signal
    alternates: {
      canonical: canonicalUrl,
    },
    // Explicit per-post robots — don't rely solely on root layout inheritance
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
      type: "article",
      locale: "en_IN", // consistent with homepage locale
      url: canonicalUrl,
      title: frontmatter.title,
      description,
      siteName: `${SITE_NAME} Blog`,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: frontmatter.title,
        },
      ],
      publishedTime: frontmatter.date,
      modifiedTime: frontmatter.lastModified || frontmatter.date,
      authors: [AUTHOR_NAME],
      tags: frontmatter.tags,
    },
    twitter: {
      card: "summary_large_image",
      title: frontmatter.title,
      description,
      images: [ogImage],
      creator: TWITTER_HANDLE,
    },
    other: {
      "article:reading_time": readingTime,
    },
  };

}

/**
 * Generate BlogPosting JSON-LD schema.
 * Used in the <head> of each blog page for rich results.
 */
export function generateBlogPostingSchema(blog) {
  const { frontmatter, slug, readingTime, readingTimeMinutes } = blog;
  const pageUrl = `${SITE_URL}/blog/${slug}`;
  const imageUrl = frontmatter.coverImage
    ? frontmatter.coverImage.startsWith("http")
      ? frontmatter.coverImage
      : `${SITE_URL}${frontmatter.coverImage}`
    : `${SITE_URL}/opengraph-image`;

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: frontmatter.title,
    description: frontmatter.description,
    image: imageUrl,
    url: pageUrl,
    datePublished: frontmatter.date,
    dateModified: frontmatter.lastModified || frontmatter.date,
    author: {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: AUTHOR_NAME,
      url: SITE_URL,
      sameAs: [
        "https://github.com/Abid-sh84",
        "https://www.linkedin.com/in/shkabid40/",
        "https://x.com/shkabid40",
      ],
    },
    publisher: { "@id": `${SITE_URL}/#person` },
    keywords: [...(frontmatter.keywords || []), ...frontmatter.tags].join(", "),
    articleSection: frontmatter.category,
    timeRequired: `PT${readingTimeMinutes}M`,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": pageUrl,
    },
  };
}

/**
 * Generate BreadcrumbList JSON-LD schema for blog posts.
 */
export function generateBreadcrumbSchema(slug, title) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: `${SITE_URL}/blog`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: title,
        item: `${SITE_URL}/blog/${slug}`,
      },
    ],
  };
}

// Blog schema for the listing page.
export function generateBlogListSchema(blogs) {
  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${SITE_URL}/blog`,
    url: `${SITE_URL}/blog`,
    name: `${SITE_NAME} — Developer Blog`,
    publisher: { "@id": `${SITE_URL}/#person` },
    blogPost: blogs.map(({ slug, frontmatter }) => ({
      "@type": "BlogPosting",
      headline: frontmatter.title,
      url: `${SITE_URL}/blog/${slug}`,
      datePublished: frontmatter.date,
    })),
  };
}

/**
 * Generate FAQPage JSON-LD schema from blog content.
 * Extracts Q&A pairs from the "Frequently Asked Questions" section.
 * Returns null if no FAQ section is found.
 */
export function generateFAQSchema(content) {
  // Find the FAQ section — starts after "## Frequently Asked Questions"
  const faqSectionMatch = content.match(
    /## Frequently Asked Questions\s*\n([\s\S]*?)(?=\n## [^#]|\n---\s*$|$)/
  );
  if (!faqSectionMatch) return null;

  const faqContent = faqSectionMatch[1];

  // Extract Q&A pairs: ### Question\n\nAnswer paragraph(s)
  const qaPairs = [];
  const qaRegex = /### (.+?)\n\n([\s\S]*?)(?=\n### |\n---|\s*$)/g;
  let match;

  while ((match = qaRegex.exec(faqContent)) !== null) {
    const question = match[1].trim();
    // Clean answer: collapse multiple lines, strip markdown formatting
    const answer = match[2]
      .trim()
      .replace(/\n\n/g, " ")
      .replace(/\n/g, " ")
      .replace(/\*\*(.*?)\*\*/g, "$1")  // strip bold
      .replace(/\*(.*?)\*/g, "$1")       // strip italic
      .replace(/`(.*?)`/g, "$1")         // strip inline code
      .replace(/\[(.*?)\]\(.*?\)/g, "$1") // strip links, keep text
      .replace(/\s+/g, " ")
      .trim();

    if (question && answer) {
      qaPairs.push({ question, answer });
    }
  }

  if (qaPairs.length === 0) return null;

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: qaPairs.map((qa) => ({
      "@type": "Question",
      name: qa.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: qa.answer,
      },
    })),
  };
}

export { SITE_URL, SITE_NAME, AUTHOR_NAME };
