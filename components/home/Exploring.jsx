"use client";

// "Engineering Focus": cards on a 3D spiral that turns as you scroll.
// GSAP eases the spiral towards the scroll position, CSS 3D places the cards, Framer Motion lifts them on hover,
// and React Three Fiber draws the particle helix behind them.
import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { ArrowUpRight, BrainCircuit, Cloud, Gauge, Globe, Network, Workflow } from "lucide-react";
import gsap from "gsap";
import { exploring } from "@/lib/site";
import "@/styles/exploring.css";

const Scene = dynamic(() => import("./ExploringScene"), { ssr: false });
const icons = [BrainCircuit, Network, Gauge, Cloud, Workflow, Globe]; // same order as the cards

export default function Exploring() {
  const section = useRef(null);
  const tilt = useRef(null);
  const count = useRef(null);
  // shared with the WebGL scene without re-rendering React
  const motionState = useRef({ open: 0, pos: 0, x: 0, y: 0 });
  const inView = useInView(section);
  const [scene, setScene] = useState(false);

  // three.js is heavy: fetch it once the page has settled, well before you scroll down here
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || navigator.connection?.saveData) return;
    const idle = window.requestIdleCallback ?? ((run) => setTimeout(run, 1));
    let timer;
    const start = () => {
      timer = setTimeout(() => idle(() => setScene(true)), 1500);
    };
    if (document.readyState === "complete") start();
    else addEventListener("load", start, { once: true });
    return () => {
      clearTimeout(timer);
      removeEventListener("load", start);
    };
  }, []);

  useEffect(() => {
    const root = section.current;
    const state = motionState.current;
    const cards = [...root.querySelectorAll(".xp-card")];
    const media = gsap.matchMedia();
    let shown = 0;

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const draw = () => {
        const width = root.clientWidth;
        const small = width <= 900;
        const radius = small ? width * 0.3 : Math.min(width * 0.32, 560);
        const rise = small ? 270 : 190;
        const hidden = 1 - state.open;
        cards.forEach((card, i) => {
          const f = i - state.pos; // 0 = front and centre
          const angle = (f * 62 * Math.PI) / 180;
          const x = Math.sin(angle) * radius * state.open;
          const y = f * rise - hidden * innerHeight * 0.35; // drops in from above, so it shows early
          const z = (Math.cos(angle) - 1) * radius - hidden * 500;
          const turn = f * 62 * 0.55 + hidden * 80;
          card.style.transform = `translate(-50%, -50%) translate3d(${x}px, ${y}px, ${z}px) rotateY(${turn}deg)`;
          const opacity = Math.max(0, 1 - Math.abs(f) * (f < 0 ? 0.5 : 0.24));
          card.style.opacity = opacity;
          card.style.visibility = opacity ? "visible" : "hidden"; // skip painting cards you can't see
          card.style.zIndex = Math.round(100 - Math.abs(f) * 10);
          card.style.pointerEvents = Math.abs(f) < 1.4 ? "auto" : "none";
        });
        const now = Math.round(state.pos) + 1;
        if (now !== shown && count.current) count.current.textContent = String((shown = now)).padStart(2, "0");
      };

      // Cards fly in as soon as the section shows, then the spiral turns while it is pinned.
      // A plain scroll listener, because ScrollTrigger keeps a frame loop running on the whole page.
      // One eased number: 0 to 1 is the cards flying in, 1 to 2 is the spiral turning.
      const eased = { p: 0 };
      const ease = gsap.quickTo(eased, "p", {
        duration: 0.7,
        ease: "power3.out",
        onUpdate: () => {
          state.open = Math.min(1, eased.p);
          state.pos = Math.max(0, eased.p - 1) * (cards.length - 1);
          draw();
        },
      });
      const clamp = gsap.utils.clamp(0, 1);
      let target = 0;
      const onScroll = () => {
        const { top, height } = root.getBoundingClientRect();
        const enter = innerHeight * 0.85;
        const next = clamp((enter - top) / enter) + clamp(-top / (height - innerHeight));
        if (next !== target) ease((target = next));
      };
      const onResize = () => {
        onScroll();
        draw();
      };
      draw();
      onResize();
      addEventListener("scroll", onScroll, { passive: true });
      addEventListener("resize", onResize);

      // the whole spiral leans towards the mouse
      const lean = { duration: 0.7, ease: "power3.out" };
      const turnY = gsap.quickTo(tilt.current, "rotationY", lean);
      const turnX = gsap.quickTo(tilt.current, "rotationX", lean);
      const move = (e) => {
        if (e.pointerType === "touch") return;
        state.x = e.clientX / innerWidth - 0.5;
        state.y = e.clientY / innerHeight - 0.5;
        turnY(state.x * 14);
        turnX(state.y * -10);
      };
      root.addEventListener("pointermove", move);

      return () => {
        removeEventListener("scroll", onScroll);
        removeEventListener("resize", onResize);
        ease.tween.kill();
        root.removeEventListener("pointermove", move);
        // keeps --accent, which React set
        cards.forEach((card) => ["transform", "opacity", "visibility", "z-index", "pointer-events"].forEach((name) => card.style.removeProperty(name)));
      };
    });

    return () => media.revert();
  }, []);

  return (
    <section ref={section} className="explore" data-tone="dark">
      <div className="xp-pin">
        <div className="xp-canvas" aria-hidden="true">
          {(scene || inView) && <Scene motionState={motionState} active={inView} />}
        </div>

        <header className="xp-head">
          <h2>
            Engineering <span>Focus</span>
          </h2>
          <p>Experienced enough to ship, curious enough to improve.</p>
        </header>

        <div className="xp-stage">
          <div ref={tilt} className="xp-tilt">
            {exploring.map((item, i) => {
              const Icon = icons[i % icons.length];
              return (
                <article key={item.title} className="xp-card" style={{ "--accent": item.color }}>
                  <motion.div className="xp-face" whileHover={{ z: 70, scale: 1.04 }} transition={{ type: "spring", stiffness: 260, damping: 20 }}>
                    <p className="xp-status">
                      <i /> {item.status}
                    </p>
                    <Icon className="xp-icon" aria-hidden="true" />
                    <h3>{item.title}</h3>
                    <p className="xp-text">{item.text}</p>
                    <ul>
                      {item.tools.map((tool) => <li key={tool}>{tool}</li>)}
                    </ul>
                  </motion.div>
                </article>
              );
            })}
          </div>
        </div>

        <footer className="xp-foot">
          <p aria-hidden="true">
            <b ref={count}>01</b> / {String(exploring.length).padStart(2, "0")}
          </p>
          <Link href="/works">
            See my work <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        </footer>
      </div>
    </section>
  );
}
