import JsonLd from "@/components/shared/JsonLd";
import { pageSchema, PERSON_ID } from "@/lib/schema";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Shell from "@/components/layout/Shell";
import Reveal from "@/components/shared/Reveal";
import Tabs from "@/components/pages/Tabs";
import { Faq } from "@/components/shared/parts";
import { cases, pageMeta, SITE_URL } from "@/lib/pages";
import { contact } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => cases.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const item = cases.find((c) => c.slug === slug);
  return item ? pageMeta(`/work/${slug}`, `${item.title} case study`, `${item.tagline} Built by Abid Shaikh with ${item.technologies.slice(0, 4).join(", ")}.`) : {};
}

const sections = [["overview", "Overview"], ["challenge", "Challenge"], ["approach", "Approach"], ["deliverable", "Deliverable"], ["result", "Result"]];

export default async function CaseStudy({ params }) {
  const { slug } = await params;
  const index = cases.findIndex((c) => c.slug === slug);
  if (index < 0) notFound();
  const item = cases[index];
  const next = cases[(index + 1) % cases.length];

  return (
    <Shell>
      <JsonLd data={pageSchema(`/work/${item.slug}`, item.title, { parents: [["Work", "/works"]], mainEntity: { "@type": "CreativeWork", name: item.title, description: item.tagline, url: item.liveUrl, image: `${SITE_URL}${item.gallery[0]}`, keywords: item.technologies.join(", "), creator: { "@id": PERSON_ID } } })} />
      <header className="case-hero" data-tone="dark">
        <h1>{item.title}</h1>
        <dl>
          <div><dt>Year</dt><dd>{item.year}</dd></div>
          <div><dt>Industry</dt><dd>{item.industry}</dd></div>
        </dl>
        <p>{item.tagline}</p>
      </header>

      <section id="overview" className="case-intro">
        <div>
          <p>{item.description}</p>
          {item.liveUrl && (
            <a href={item.liveUrl} target="_blank" rel="noopener noreferrer" className="btn">Visit live site</a>
          )}
        </div>
        <ul>
          <li className="label">Services</li>
          {item.services.map((s) => <li key={s}>{s}</li>)}
        </ul>
      </section>

      <div className="case-gallery">
        {item.gallery.map((src) => (
          <Reveal key={src} className="shot">
            <Image src={src} alt={`${item.title} interface`} fill sizes="(max-width: 1040px) 100vw, 990px" />
          </Reveal>
        ))}
      </div>

      <section id="challenge" className="case-block">
        <p className="label">The challenge</p>
        <div className="three">
          {item.challenge.map(([title, text], i) => (
            <Reveal key={title} delay={i * 0.1} className="note">
              <h3>{title}</h3>
              <p>{text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="approach" className="case-block prose">
        <p className="label">Approach</p>
        <h2>Built with {item.stack}.</h2>
        <p>{item.technologies.join(", ")}.</p>
      </section>

      <section id="deliverable" className="case-block prose">
        <p className="label">Deliverable</p>
        <h2>What I built</h2>
        <ul>
          {item.highlights.map((h) => <li key={h}>{h}</li>)}
        </ul>
      </section>

      <section id="result" className="case-block prose">
        <p className="label">Result</p>
        <h2>{!item.liveUrl ? "Built end to end." : item.status === "Deployed" ? "Live and usable today." : "In active development."}</h2>
        <p>
          {!item.liveUrl
            ? "The live demo is offline right now."
            : item.status === "Deployed"
              ? "The product is deployed and you can try it from the link above."
              : "The current build is online while I keep working on it."}
        </p>
      </section>

      <Faq
        items={[
          [`What is ${item.title}?`, item.tagline],
          ["What did you build?", `${item.services.join(", ")}.`],
          ["Is it live?", !item.liveUrl ? "Not right now. The demo is offline." : item.status === "Deployed" ? "Yes." : "It is online and still in development."],
        ]}
      />

      <div className="cta-card">
        <h2>
          Your product,
          <br />
          next level.
          <br />
          Let&apos;s build it.
        </h2>
        <a href={contact.call}>Book a call</a>
      </div>

      <Link href={`/work/${next.slug}`} className="next-case">
        <span>Next project</span>
        <strong>{next.title}</strong>
      </Link>

      <Tabs items={sections} />
    </Shell>
  );
}
