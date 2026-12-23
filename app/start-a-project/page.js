import Shell from "@/components/layout/Shell";
import ContactForm from "@/components/pages/ContactForm";
import BlogSection from "@/components/home/BlogSection";
import Showreel from "@/components/home/Showreel";
import { Faq } from "@/components/shared/parts";
import { pageMeta } from "@/lib/pages";
import { hero } from "@/lib/site";

export const metadata = pageMeta("/start-a-project", "Start a project", "Tell Abid Shaikh about your next project.");

export default function Start() {
  return (
    <Shell>
      <section className="start">
        <div>
          <h1>The right developer for your next project</h1>
          <p>I work with founders and teams who want short cycles and working software early.</p>
          <small>{hero.logos.join(" · ")}</small>
        </div>
        <div className="start-card">
          <ContactForm />
        </div>
      </section>
      <Faq
        items={[
          ["Do you only work with startups?", "No. Teams and individuals are welcome too."],
          ["How fast can you deliver?", "It depends on scope. You get an estimate after the first call."],
          ["Do you handle deployment?", "Yes."],
          ["I don't have a clear spec yet. Can you help?", "Yes. We can shape it together on the first call."],
        ]}
      />
      <BlogSection />
      <Showreel />
    </Shell>
  );
}
