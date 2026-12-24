"use client";

// Pinned block that grows from a card to full screen while you scroll.
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useMotionValueEvent, useScroll, useSpring, useTransform } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { reel } from "@/lib/site";
import useMobile from "@/hooks/useMobile";

export default function Showreel() {
  const ref = useRef(null);
  const mobile = useMobile();
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const video = useRef(null);
  const inView = useInView(video, { amount: 0.4 });
  const [full, setFull] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 140, damping: 28 });
  const grow = useTransform(p, [0.3, 0.75], [0, 1]); // sizes are worked out in CSS
  const radius = useTransform(p, [0.6, 0.75], [10, 0]);
  const strip = useTransform(p, [0.66, 0.78], [80, 0]);
  const stripOpacity = useTransform(p, [0.66, 0.78], [0, 1]);

  useMotionValueEvent(p, "change", (v) => setFull(v > 0.73));

  useEffect(() => {
    if (paused || reel.video) return;
    const timer = setInterval(() => setSlide((s) => (s + 1) % reel.slides.length), 1800);
    return () => clearInterval(timer);
  }, [paused]);

  // the clip plays only while it is on screen, so it isn't half over on arrival
  useEffect(() => {
    if (!video.current) return;
    if (inView && !paused) video.current.play().catch(() => {});
    else video.current.pause();
  }, [inView, paused]);

  const Icon = paused ? Play : Pause;

  return (
    <section ref={ref} className={reel.video ? "reel reel-video" : "reel"}>
      <div className="reel-pin">
        <motion.div className={reel.video ? "reel-box has-video" : "reel-box"} data-tone={full && !(mobile && reel.video) ? "dark" : undefined} style={{ "--t": grow, borderRadius: radius }}>
          {reel.video ? (
            <video ref={video} poster={reel.poster} loop muted playsInline preload="metadata" aria-label="About Abid Shaikh: full stack developer in Thane, and what I do">
              {reel.mobileVideo && <source src={reel.mobileVideo} type="video/mp4" media="(max-width: 900px)" />}
              <source src={reel.video} type="video/mp4" />
            </video>
          ) : (
            <AnimatePresence initial={false}>
              <motion.div key={slide} className="reel-slide" initial={{ clipPath: "inset(0 0 0 100%)", scale: 1.08 }} animate={{ clipPath: "inset(0 0 0 0%)", scale: 1 }} exit={{ opacity: 0.99 }} transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}>
                <Image src={reel.slides[slide]} alt="" fill sizes="100vw" />
              </motion.div>
            </AnimatePresence>
          )}

          <button type="button" className="reel-btn" onClick={() => setPaused(!paused)} aria-label={paused ? "Play" : "Pause"}>
            <Icon size={18} />
          </button>

          {!reel.video && (
            <motion.div className="reel-strip" style={{ y: strip, opacity: stripOpacity }}>
              {reel.slides.map((src, i) => (
                <button type="button" key={src} onClick={() => setSlide(i)} aria-label={`Show slide ${i + 1}`} className={i === slide ? "on" : ""}>
                  <Image src={src} alt="" fill sizes="130px" />
                </button>
              ))}
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
