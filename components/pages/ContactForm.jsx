"use client";

// There is no backend: sending opens a pre-filled message in the visitor's email app.
import { contact } from "@/lib/site";

const fields = [["name", "Full name", "text"], ["email", "Email address", "email"], ["company", "Company", "text"], ["website", "Website", "text"]];
const selects = [
  ["service", "Service", ["Web app", "AI features", "APIs and real-time", "Deployment and SEO", "Something else"]],
  ["timeline", "Timeline", ["As soon as possible", "1 to 3 months", "Flexible"]],
];

export default function ContactForm() {
  const send = (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const body = Object.entries(data).filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join("\n");
    location.href = `${contact.email}?subject=${encodeURIComponent(`Project enquiry from ${data.name}`)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <form className="form" onSubmit={send}>
      {fields.map(([name, label, type]) => (
        <label key={name}>
          <span>{label}</span>
          <input name={name} type={type} required={name === "name" || name === "email"} />
        </label>
      ))}
      {selects.map(([name, label, options]) => (
        <label key={name}>
          <span>{label}</span>
          <select name={name} defaultValue="">
            <option value="">Select</option>
            {options.map((o) => <option key={o}>{o}</option>)}
          </select>
        </label>
      ))}
      <label className="wide">
        <span>Message</span>
        <textarea name="message" rows={5} required placeholder="Your project, timeline and what success looks like." />
      </label>
      <button type="submit" className="wide">Send message</button>
      <p className="wide">This opens your email app with the details filled in.</p>
    </form>
  );
}
