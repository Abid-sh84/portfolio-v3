"use client";

// A fan of tiles opens into a ring and rotates around "See more work".
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "framer-motion";
import { ring } from "@/lib/site";
import useMobile from "@/hooks/useMobile";

const lerp = (a, b, t) => a + (b - a) * t;
const ease = (v) => {
  const t = Math.min(1, Math.max(0, v));
  return t * t * (3 - 2 * t);
};

function Tile({ item, i, p, zoom, mobile }) {
  const n = ring.length;
  const k = i - (n - 1) / 2; // position in the fan
  const transform = useTransform([p, zoom], ([v, z]) => {
    const t = ease(v / 0.32);
    const angle = (i / n) * Math.PI * 2 + v * Math.PI * 2.3;
    const radius = (mobile ? 37 : 39) * z; // z shrinks while the title is hovered
    const step = mobile ? 8.5 : 11; // spread of the opening fan
    const x = lerp(k * step, Math.cos(angle) * radius, t);
    // the fan starts high in the screen, so it follows straight on from the section above
    const y = `calc(${lerp(-25, 0, t)}vh + ${lerp(Math.abs(k) * 5, Math.sin(angle) * radius, t)}vmin)`;
    const r = lerp(k * 11, (angle * 180) / Math.PI + 90, t);
    return `translate(-50%, -50%) translate(${x}vmin, ${y}) rotate(${r}deg) scale(${1 - (1 - z) * 0.8})`;
  });

  return (
    <motion.div className="tile" style={{ transform, background: item.color }}>
      {item.image ? <Image src={item.image} alt="" fill sizes="22vmin" /> : <span>{item.label}</span>}
    </motion.div>
  );
}

export default function WorkRing() {
  const mobile = useMobile(); // narrow screens get a slightly smaller ring
  const ref = useRef(null);
  const [dark, setDark] = useState(false);
  const zoom = useSpring(1, { stiffness: 190, damping: 22 });
  const shrink = (e) => e.pointerType !== "touch" && zoom.set(0.81);
  const grow = () => zoom.set(1);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.75", "end end"] }); // starts as the first cards show
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  const titleY = useTransform(p, [0, 0.3], ["60vh", "0vh"]);

  useMotionValueEvent(scrollYProgress, "change", (v) => setDark(v > 0.3)); // goes dark once the section fills the screen

  return (
    <section ref={ref} className={`more ${dark ? "is-dark" : ""}`} data-tone={dark ? "dark" : undefined}>
      <div className="more-pin">
        {ring.map((item, i) => (
          <Tile key={i} item={item} i={i} p={p} zoom={zoom} mobile={mobile} />
        ))}
        <motion.h2 style={{ y: titleY }}>
          <Link href="/works" onPointerEnter={shrink} onPointerLeave={grow} onFocus={() => zoom.set(0.81)} onBlur={grow}>
            See more
            <br />
            work
          </Link>
        </motion.h2>
      </div>
    </section>
  );
}
