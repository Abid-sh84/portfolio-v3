import JsonLd from "@/components/shared/JsonLd";
import { pageSchema } from "@/lib/schema";
import { Check } from "lucide-react";
import Shell from "@/components/layout/Shell";
import Reveal from "@/components/shared/Reveal";
import BlogSection from "@/components/home/BlogSection";
import { Faq } from "@/components/shared/parts";
import { pageMeta } from "@/lib/pages";
import { contact } from "@/lib/site";

export const metadata = pageMeta("/pricing", "Web development pricing", "Two ways to work with Abid Shaikh: one scoped project with a price agreed up front, or ongoing monthly development with flexible priorities.");

// No figures here on purpose: add your own when you have decided them.
const plans = [
  ["One project", "You know what you need, and it has an end.", ["Scope agreed up front", "One price before work starts", "Handover with source code"]],
  ["Ongoing", "You keep needing changes and new features.", ["A set amount of time each month", "Priorities you can reorder", "Stop with notice"]],
];

export default function Pricing() {
  return (
    <Shell>
      <JsonLd data={pageSchema("/pricing", "Pricing")} />
      <header className="land-hero center" data-tone="dark">
        <h1>Two ways to work together.</h1>
        <p>A single project, or a monthly arrangement. Both start with the same call.</p>
      </header>

      <section className="statement">
        <h2>
          Pay for one project, <span>or keep me on monthly.</span>
        </h2>
        <div className="two plans">
          {plans.map(([name, line, points]) => (
            <Reveal key={name} className="plan">
              <h3>{name}</h3>
              <p>{line}</p>
              <ul>
                {points.map((p) => (
                  <li key={p}><Check size={14} aria-hidden="true" /> {p}</li>
                ))}
              </ul>
              <a href={contact.call}>Book a discovery call</a>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bento">
        <h2>
          <span>Whichever you take,</span>
          <br />
          this is what you get
        </h2>
        <div>
          {[
            ["One person, start to finish.", "You talk to the developer writing the code."],
            ["Regular updates.", "You see working software as it is built."],
            ["Your repository.", "Code and setup notes are handed over."],
            ["Deployment included.", "It isn't done until it is running."],
          ].map(([title, text], i) => (
            <Reveal key={title} className={`bx b${i}`}>
              <h3>{title}</h3>
              <p>{text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <BlogSection />
      <Faq
        items={[
          ["Why is there no price on this page?", "It depends on the scope. You get a figure after the first call."],
          ["Project or monthly?", "A project if the work has a clear end. Monthly if it keeps evolving."],
          ["Who owns the work?", "Agree this in writing before we start. My default is that you do, once paid."],
        ]}
      />
    </Shell>
  );
}
