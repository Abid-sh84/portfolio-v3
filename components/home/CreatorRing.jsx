"use client";

// Tilted 3D ring of reel covers: spins on its own and faster as you scroll.
import Image from "next/image";
import Link from "next/link";
import { motion, useAnimationFrame, useMotionValue, useReducedMotion, useScroll } from "framer-motion";
import { reelCovers } from "@/lib/site";

// How far each card sits above (-) or below (+) the ring, as % of its height.
// Neighbours alternate so no two sit level.
const lift = [-20, 18, -8, 22, -18, 10, -22, 16, 4];

export default function CreatorRing() {
  const spin = useMotionValue(0);
  const still = useReducedMotion();
  const { scrollY } = useScroll();

  useAnimationFrame((time) => {
    if (!still) spin.set(-(time * 0.015 + scrollY.get() * 0.06));
  });

  return (
    <section id="about" className="team">
      <h2>
        Developer &amp;<span className="sr-only"> content creator</span>
      </h2>
      <div className="team-stage">
        <p aria-hidden="true">
          content
          <br />
          creator
        </p>
        <div className="carousel">
          <motion.div className="drum" style={{ rotate: 4, rotateX: -6, rotateY: spin }}>
            {reelCovers.map((item, i) => (
              <div key={i} className="face" style={{ transform: `translateY(${lift[i % lift.length]}%) rotateY(${(i * 360) / reelCovers.length}deg) translateZ(var(--radius))` }}>
                {/* two sides, so cards at the back of the ring don't read mirrored */}
                {["front", "back"].map((side) => (
                  <div key={side} className={`side ${side}`}>
                    <Image src={item.image} alt="" fill sizes="(max-width: 900px) 45vw, 25vw" />
                  </div>
                ))}
              </div>
            ))}
          </motion.div>
        </div>
      </div>
      <Link href="/about" className="team-link">Know more about me</Link>
    </section>
  );
}
