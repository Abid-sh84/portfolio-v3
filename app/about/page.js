import Image from "next/image";
import Shell from "@/components/layout/Shell";
import Reveal from "@/components/shared/Reveal";
import BlogSection from "@/components/home/BlogSection";
import { PostCard } from "@/components/shared/parts";
import { getAllBlogs } from "@/lib/blog";
import { education, experience, skills } from "@/lib/profile";
import { pageMeta, principles } from "@/lib/pages";

export const metadata = pageMeta("/about", "About", "Abid Shaikh, full stack developer based in Thane, India.");

export default function About() {
  const school = education[0];

  return (
    <Shell>
      <header className="about-hero" data-tone="dark">
        <Image src="/abid_img.jpg" alt="Abid Shaikh" fill priority sizes="100vw" />
        <h1>One developer. One conversation.</h1>
        <p>No account layers, no handoffs. The person you talk to writes the code.</p>
      </header>

      <section className="numbers">
        {[
          [school.cgpa.split(" ")[0], `CGPA, ${school.degree}`, "ink"],
          ["2", "Products built and online", "orange"],
          [String(getAllBlogs().length), "Technical articles published", "red"],
          ["2026", `Full Stack Developer at ${experience[0].company}`, "ink"],
        ].map(([big, text, tone], i) => (
          <Reveal key={text} delay={(i % 2) * 0.1} className={`number ${tone}`}>
            <p>{text}</p>
            <strong>{big}</strong>
          </Reveal>
        ))}
      </section>

      <section className="statement">
        <h2>Experience</h2>
        <ul className="rows">
          {experience.map((job) => (
            <li key={job.id}>
              <span>{job.duration}</span>
              <div>
                <h3>{job.title} · {job.company}</h3>
                <p>{job.description}</p>
              </div>
            </li>
          ))}
          <li>
            <span>{school.duration}</span>
            <div>
              <h3>{school.degree}</h3>
              <p>{school.institution}</p>
            </div>
          </li>
        </ul>
      </section>

      <section className="river" data-tone="dark">
        <p className="label">Tools I work with</p>
        {Object.values(skills).flat().slice(0, 12).map((s) => (
          <Reveal key={s.name} className="river-item">{s.name}</Reveal>
        ))}
      </section>

      <BlogSection />

      <section className="manifesto">
        <p className="label">What I believe</p>
        {principles.map(([title, text], i) => (
          <Reveal key={title} className="principle">
            <span>{["I", "II", "III", "IV", "V"][i]}.</span>
            <div>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          </Reveal>
        ))}
      </section>

      <section className="shipped">
        <h2>Writing</h2>
        <div className="posts">
          {getAllBlogs().slice(0, 3).map((blog) => <PostCard key={blog.slug} blog={blog} />)}
        </div>
      </section>
    </Shell>
  );
}
