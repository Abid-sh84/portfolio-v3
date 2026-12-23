// Layout shared by the service and industry pages.
import Shell from "@/components/layout/Shell";
import Reveal from "@/components/shared/Reveal";
import WorkRing from "@/components/home/WorkRing";
import BlogSection from "@/components/home/BlogSection";
import { CaseTile, Faq } from "@/components/shared/parts";
import { contact } from "@/lib/site";
import { cases } from "@/lib/pages";

export default function Landing({ page }) {
  const shown = page.slug ? cases.filter((c) => c.slug === page.slug) : cases;

  return (
    <Shell>
      <header className="land-hero" data-tone="dark">
        <h1>{page.title}</h1>
        <p>{page.intro}</p>
        <a href={contact.call} className="btn btn-light">Book a discovery call</a>
      </header>

      <section className="statement">
        <h2>
          <span>{page.statement[0]}</span> {page.statement[1]}
        </h2>
        <div className="two">
          {page.columns.map((text) => <p key={text}>{text}</p>)}
        </div>
      </section>

      <WorkRing />

      <section className="bento">
        <h2>
          <span>What goes into</span>
          <br />
          {page.nav.toLowerCase()}
        </h2>
        <div>
          {page.blocks.map(([title, text], i) => (
            <Reveal key={title} delay={(i % 2) * 0.1} className={`bx b${i}`}>
              <h3>{title}</h3>
              <p>{text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="shipped">
        <h2>Built and shipped</h2>
        <div className="works-grid">
          {shown.map((item) => <CaseTile key={item.slug} item={item} />)}
        </div>
      </section>

      <BlogSection />
      <Faq items={page.faq} />
    </Shell>
  );
}
