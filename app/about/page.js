import JsonLd from "@/components/shared/JsonLd";
import { pageSchema, PERSON_ID } from "@/lib/schema";
import Image from "next/image";
import Shell from "@/components/layout/Shell";
import Reveal from "@/components/shared/Reveal";
import Toolkit from "@/components/home/Toolkit";
import BlogSection from "@/components/home/BlogSection";
import { Score, Timeline } from "@/components/pages/AboutParts";
import { getAllBlogs } from "@/lib/blog";
import { education, experience, personalInfo, projects, socialLinks } from "@/lib/profile";
import { pageMeta, principles } from "@/lib/pages";
import { contact, hero } from "@/lib/site";

export const metadata = pageMeta("/about", "About, Full Stack Developer in Thane", "About Abid Shaikh, a full stack developer in Thane, India: experience, education, toolkit and how I build web and AI-powered products.");

export default function About() {
  const school = education[0];
  const job = experience[0];
  const [cgpa, outOf] = school.cgpa.split("/").map(Number);

  const stats = [
    [cgpa, `CGPA in ${school.degree.replace("Bachelor of Science", "BSc")}`, "ink"],
    [projects.length, "Products built and online", "orange"],
    [getAllBlogs().length, "Technical articles published", "red"],
    [experience.length, "Developer roles, internship included", "indigo"],
  ];

  return (
    <Shell>
      <JsonLd data={pageSchema("/about", "About", { type: "ProfilePage", mainEntity: { "@id": PERSON_ID } })} />
      <header className="ab-hero">
        <div>
          <p className="label">About me · {personalInfo.name}</p>
          <h1>
            Curious mind. <span>Engineering mindset</span>
          </h1>
          <p className="ab-intro">
            I&apos;m a Full Stack Developer who enjoys understanding how things work, solving complex problems, and turning ideas into
            functional products. From frontend experiences to backend architecture, APIs and databases, I enjoy working across the
            entire stack. I also leverage AI-assisted development to experiment faster, build smarter and bring ideas to life.
          </p>
          <ul className="ab-chips">
            <li>{contact.city}</li>
            <li>{job.title} at {job.company}</li>
            <li>{school.institution} graduate</li>
          </ul>
          <p className="ab-links">
            <a href={contact.call} className="btn">Book a call</a>
            <a href={socialLinks.github} target="_blank" rel="noreferrer">GitHub</a>
            <a href={socialLinks.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          </p>
        </div>
        <div className="ab-photo">
          <Image src={hero.portrait} alt={personalInfo.name} fill priority sizes="(max-width: 900px) 100vw, 520px" />
          <b className="one">FULL STACK</b>
          <b className="two">Real-time</b>
          <b className="three">AI</b>
        </div>
      </header>

      <section className="ab-stats">
        {stats.map(([big, text, tone], i) => (
          <Reveal key={text} delay={i * 0.08} className={`ab-stat ${tone}`}>
            <strong>{big}</strong>
            <p>{text}</p>
          </Reveal>
        ))}
      </section>

      <section className="ab-xp">
        <h2>
          Experience <span>where I have worked</span>
        </h2>
        <Timeline jobs={experience} />
      </section>

      <section className="ab-edu">
        <Reveal className="ab-degree">
          <div>
            <p className="label">Education · {school.status}</p>
            <h2>{school.degree}</h2>
            <p className="ab-school">{school.institution} · {school.duration}</p>
            <p>{school.description}</p>
            <ul className="ab-chips">
              {school.coursework.map((course) => <li key={course}>{course}</li>)}
            </ul>
          </div>
          <Score value={cgpa} max={outOf} />
        </Reveal>
      </section>

      <Toolkit />

      <section className="ab-beliefs">
        <h2>
          How I work <span>what I believe</span>
        </h2>
        <div>
          {principles.map(([title, text], i) => (
            <Reveal key={title} delay={(i % 3) * 0.08} className="ab-belief">
              <span>0{i + 1}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <BlogSection />
    </Shell>
  );
}
