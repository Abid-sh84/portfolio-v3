// JSON-LD structured data. Person and WebSite are on every page (app/layout.js);
// each page adds its own node and breadcrumbs, pointing back to them by @id.
import { personalInfo, socialLinks, experience, education } from "./profile";
import { SITE_URL } from "./seo";

export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
const job = experience.find((item) => item.current);

export const siteGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": PERSON_ID,
      name: personalInfo.name,
      url: SITE_URL,
      image: `${SITE_URL}${personalInfo.profileImage}`,
      jobTitle: personalInfo.title,
      description: "Full stack developer building MERN products with real-time and AI features.",
      email: `mailto:${personalInfo.email}`,
      address: { "@type": "PostalAddress", addressLocality: "Thane", addressRegion: "Maharashtra", addressCountry: "IN" },
      sameAs: [socialLinks.github, socialLinks.linkedin, socialLinks.twitter],
      knowsAbout: ["JavaScript", "React", "Next.js", "Node.js", "Express.js", "MongoDB", "REST APIs", "AI integration", "Full stack development"],
      alumniOf: { "@type": "CollegeOrUniversity", name: education[0].institution },
      ...(job && { worksFor: { "@type": "Organization", name: job.company } }),
    },
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: SITE_URL,
      name: personalInfo.name,
      inLanguage: "en-IN",
      publisher: { "@id": PERSON_ID },
    },
  ],
};

// trail: [[name, path], ...] after Home
export const breadcrumbs = (trail) => ({
  "@type": "BreadcrumbList",
  itemListElement: [["Home", ""], ...trail].map(([name, path], i) => ({
    "@type": "ListItem",
    position: i + 1,
    name,
    item: `${SITE_URL}${path}`,
  })),
});

// The page itself plus its breadcrumbs. extra: any other schema.org properties.
export const pageSchema = (path, name, { type = "WebPage", parents = [], ...extra } = {}) => ({
  "@context": "https://schema.org",
  "@graph": [
    { "@type": type, "@id": `${SITE_URL}${path}`, url: `${SITE_URL}${path}`, name, isPartOf: { "@id": WEBSITE_ID }, ...extra },
    breadcrumbs([...parents, [name, path]]),
  ],
});
