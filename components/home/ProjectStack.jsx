"use client";

// Stacked cards: the front one tilts back and lifts away, revealing the next.
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { projectCards } from "@/lib/site";
import useMobile from "@/hooks/useMobile";

const clamp = (v) => Math.min(1, Math.max(0, v));

function Card({ item, i, p, mobile }) {
  const n = projectCards.length;
  const last = i === n - 1;
  const transform = useTransform(p, (v) => {
    const step = v * n; // one screen of scroll per card
    const out = last ? 0 : clamp((step - i - 0.45) / 0.55);
    let depth = 0; // how many cards are still in front
    for (let j = 0; j < i; j++) depth += 1 - clamp((step - j - 0.45) / 0.55);
    return `perspective(1100px) translateY(calc(${-out * 115}vh + ${depth * (mobile ? 16 : 32)}px)) rotateX(${out * 38}deg) scale(${1 - depth * (mobile ? 0.05 : 0.075)})`;
  });

  return (
    <motion.article className={item.soon ? "service soon" : "service"} style={{ transform, zIndex: n - i, background: item.color }}>
      <h3>
        {item.title[0]}
        <br />
        {item.title[1]}
      </h3>
      <span className="service-num">(0{i + 1})</span>
      {!item.soon && (
        <>
          <p className="service-text">{item.text}</p>
          <div className="service-row">
            <p>{item.note}</p>
            <div className="service-shots">
              <Link href={item.project.href}>
                <Image src={item.project.image} alt="" fill sizes="(max-width: 900px) 90vw, 520px" />
                <b>{item.project.name}</b>
              </Link>
            </div>
          </div>
          <Link href={item.project.href} className="service-link">
            See case study <ArrowRight size={12} aria-hidden="true" />
          </Link>
        </>
      )}
    </motion.article>
  );
}

export default function ProjectStack() {
  const ref = useRef(null);
  const mobile = useMobile();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 130, damping: 28 });

  return (
    <section id="services" className="services">
      <h2>
        <span>What I ship.</span>
        <br />
        My ways to move fast
      </h2>
      <div ref={ref} className="services-track" style={{ height: `${projectCards.length * 100}vh` }}>
        <div className="services-pin">
          <div className="stack">
            {projectCards.map((item, i) => (
              <Card key={i} item={item} i={i} p={p} mobile={mobile} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
