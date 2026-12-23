"use client";

// The two scroll-animated pieces of the About page: the experience timeline and the CGPA ring.
import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import Reveal from "@/components/shared/Reveal";

export function Timeline({ jobs }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 65%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 26 });

  return (
    <div className="ab-line" ref={ref}>
      <motion.i style={{ scaleY }} aria-hidden="true" />
      <ol>
        {jobs.map((job) => (
          <li key={job.id} className={job.current ? "now" : ""}>
            <Reveal className="ab-job">
              <p className="ab-when">
                {job.duration} <span>{job.current ? "Current" : job.type}</span>
              </p>
              <h3>{job.title}</h3>
              <p className="ab-company">{job.company}</p>
              <p>{job.description}</p>
              {job.highlights.length > 0 && (
                <ul className="ab-points">
                  {job.highlights.map((point) => <li key={point}>{point}</li>)}
                </ul>
              )}
              {job.technologies.length > 0 && (
                <ul className="ab-chips">
                  {job.technologies.map((tech) => <li key={tech}>{tech}</li>)}
                </ul>
              )}
            </Reveal>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function Score({ value, max }) {
  return (
    <div className="ab-score">
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <circle cx="60" cy="60" r="52" />
        <motion.circle
          cx="60"
          cy="60"
          r="52"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: value / max }}
          viewport={{ once: true }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
      <p>
        <strong>{value}</strong>
        <span>CGPA out of {max}</span>
      </p>
    </div>
  );
}
