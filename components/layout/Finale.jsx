"use client";

// Closing call to action: the page fades from cream to ink as it arrives.
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "framer-motion";
import { Phone } from "lucide-react";
import { contact, footer } from "@/lib/site";

export default function Finale() {
  const ref = useRef(null);
  const [dark, setDark] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start start"] });
  const p = useSpring(scrollYProgress, { stiffness: 110, damping: 26 });
  const opacity = useTransform(p, [0.4, 1], [0.25, 1]);
  const swing = useTransform(p, [0, 1], [-50, 14]);
  const lift = useTransform(p, [0, 1], [160, 0]);

  useMotionValueEvent(scrollYProgress, "change", (v) => setDark(v > 0.35));

  return (
    <footer ref={ref} id="contact" className="finale" data-tone={dark ? "dark" : undefined}>
      <motion.div className="cta" style={{ opacity }}>
        <h2>
          <span>Good ideas</span>
          <br />
          deserve great
          <br />
          engineering
        </h2>
        <motion.svg className="keys" viewBox="0 0 120 180" style={{ rotate: swing, y: lift }} aria-hidden="true">
          <circle cx="60" cy="30" r="24" fill="none" stroke="#d9d6cf" strokeWidth="5" />
          <path d="M52 52 L34 100" stroke="#d9d6cf" strokeWidth="4" />
          <rect x="8" y="94" width="50" height="74" rx="14" fill="#ff7a29" transform="rotate(18 33 131)" />
          <path d="M70 52 L86 96" stroke="#d9d6cf" strokeWidth="4" />
          <circle cx="90" cy="120" r="26" fill="#3b2ea8" />
          <text x="90" y="126" textAnchor="middle" fontSize="16" fontWeight="700" fill="#fff">{"</>"}</text>
        </motion.svg>
        <a href={contact.call} className="cta-btn">
          Book a call <i><Phone size={12} aria-hidden="true" /></i>
        </a>
      </motion.div>

      <div className="cols">
        {Object.entries(footer.columns).map(([title, links]) => (
          <div key={title}>
            <h3>{title}</h3>
            {links.map(([label, href]) => (
              <Link key={label} href={href}>{label}</Link>
            ))}
          </div>
        ))}
      </div>

      <div className="socials">
        {footer.socials.map(([label, href]) => (
          <a key={label} href={href} target="_blank" rel="noopener noreferrer">{label}</a>
        ))}
      </div>
      <p className="copy">©{new Date().getFullYear()} Abid Shaikh</p>

      <motion.p className="wordmark" aria-hidden="true" initial={{ y: "70%" }} whileInView={{ y: 0 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>
        {footer.wordmark}
      </motion.p>
    </footer>
  );
}
