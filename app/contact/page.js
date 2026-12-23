import Shell from "@/components/layout/Shell";
import ContactForm from "@/components/pages/ContactForm";
import { pageMeta } from "@/lib/pages";
import { contact, quote } from "@/lib/site";

export const metadata = pageMeta("/contact", "Contact", "Start a project with Abid Shaikh.");

export default function Contact() {
  return (
    <Shell>
      <section className="contact" data-tone="dark">
        <div>
          <h1>Start a project with me.</h1>
          <p>
            Want to talk instead? <a href={contact.call}>Book a call →</a>
          </p>
          <figure>
            <blockquote>{quote.text}</blockquote>
            <figcaption>{quote.name} · {quote.role}</figcaption>
          </figure>
        </div>
        <ContactForm />
      </section>
    </Shell>
  );
}
