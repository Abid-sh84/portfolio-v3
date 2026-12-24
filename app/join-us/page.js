import JsonLd from "@/components/shared/JsonLd";
import { pageSchema } from "@/lib/schema";
import Shell from "@/components/layout/Shell";
import CreatorRing from "@/components/home/CreatorRing";
import { pageMeta } from "@/lib/pages";
import { contact } from "@/lib/site";

export const metadata = pageMeta("/join-us", "Collaborate", "Collaborate with Abid Shaikh, a full stack developer and content creator. Get in touch to build a product or create developer content together.");

export default function JoinUs() {
  return (
    <Shell>
      <JsonLd data={pageSchema("/join-us", "Collaborate")} />
      <section className="statement join">
        <h1>Build something with me.</h1>
        <div className="two">
          <p>Designers, developers and writers: if you have an idea that needs a full stack partner, tell me about it.</p>
          <p>Send what you make, a link to your work and what you have in mind.</p>
        </div>
        <a href={`${contact.email}?subject=Collaboration`} className="btn">Say hello</a>
      </section>
      <CreatorRing />
    </Shell>
  );
}
