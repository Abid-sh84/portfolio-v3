"use client";

// Tilted 3D ring of reel covers: spins on its own and faster as you scroll.
// Each card opens its reel; the ring holds still while the mouse is on a card.
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useAnimationFrame, useInView, useMotionValue, useReducedMotion, useScroll } from "framer-motion";
import { reelCovers } from "@/lib/site";

// How far each card sits above (-) or below (+) the ring, as % of its height.
// Neighbours alternate so no two sit level.
const lift = [-20, 18, -8, 22, -18, 10, -22, 16, 4];

// Mounted only while the ring is on screen: a running frame loop keeps the whole page busy.
function Spin({ spin, scrollY, turned, paused }) {
  useAnimationFrame((_, delta) => {
    if (paused.current) return;
    turned.set(turned.get() + delta * 0.015);
    spin.set(-(turned.get() + scrollY.get() * 0.06));
  });
  return null;
}

export default function CreatorRing() {
  const spin = useMotionValue(0);
  const still = useReducedMotion();
  const { scrollY } = useScroll();
  const ref = useRef(null);
  const turned = useMotionValue(0);
  const paused = useRef(false);
  const inView = useInView(ref, { margin: "100px" });

  return (
    <section ref={ref} id="about" className="team">
      {inView && !still && <Spin spin={spin} scrollY={scrollY} turned={turned} paused={paused} />}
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
              <a
                key={i}
                className="face"
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Watch the reel: ${item.title}`}
                // the ring repeats each reel: keyboard and screen readers get each one once
                tabIndex={reelCovers.indexOf(item) === i ? undefined : -1}
                aria-hidden={reelCovers.indexOf(item) === i ? undefined : true}
                onPointerEnter={(e) => { if (e.pointerType === "mouse") paused.current = true; }}
                onPointerLeave={() => { paused.current = false; }}
                style={{ transform: `translateY(${lift[i % lift.length]}%) rotateY(${(i * 360) / reelCovers.length}deg) translateZ(var(--radius))` }}
              >
                {/* two sides, so cards at the back of the ring don't read mirrored */}
                {["front", "back"].map((side) => (
                  <span key={side} className={`side ${side}`}>
                    <Image src={item.image} alt="" fill sizes="(max-width: 900px) 30vw, 16vw" />
                  </span>
                ))}
              </a>
            ))}
          </motion.div>
        </div>
      </div>
      <Link href="/about" className="team-link">Know more about me</Link>
    </section>
  );
}
