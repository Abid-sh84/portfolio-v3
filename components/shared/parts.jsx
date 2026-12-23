import Image from "next/image";
import Link from "next/link";
import { Plus } from "lucide-react";

export function Faq({ items }) {
  return (
    <section className="faq">
      <h2>
        Frequently
        <br />
        asked questions
      </h2>
      <div>
        {items.map(([q, a]) => (
          <details key={q}>
            <summary>
              {q} <Plus size={15} aria-hidden="true" />
            </summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function CaseTile({ item }) {
  return (
    <Link href={`/work/${item.slug}`} className="tile-card">
      <Image src={item.image} alt={`Screenshot of ${item.title}`} fill sizes="(max-width: 900px) 100vw, 500px" />
      <span className="card-tag">
        <b>{item.title}</b> {item.year} · {item.industry}
      </span>
    </Link>
  );
}

export function PostCard({ blog, big }) {
  const { frontmatter, slug, readingTime } = blog;
  return (
    <Link href={`/blog/${slug}`} className={`post ${big ? "post-big" : ""}`}>
      <span className="post-img">
        {frontmatter.coverImage && <Image src={frontmatter.coverImage} alt="" fill sizes="(max-width: 900px) 100vw, 700px" />}
      </span>
      <span className="post-body">
        <strong>{frontmatter.title}</strong>
        {big && <span>{frontmatter.description}</span>}
        <small>
          {frontmatter.author} · {readingTime}
        </small>
      </span>
    </Link>
  );
}
