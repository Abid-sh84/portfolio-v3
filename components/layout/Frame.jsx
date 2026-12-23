"use client";

// The fixed frame around the page: logo, call button, dock, menu, progress line, clock, call pill.
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from "framer-motion";
import { Briefcase, FileText, House, Layers, Mail, Phone, Smile } from "lucide-react";
import { contact } from "@/lib/site";
import useMobile from "@/hooks/useMobile";

const nav = [
  ["Home", "/", House],
  ["Work", "/works", Briefcase],
  ["Services", "/services/web-apps", Layers],
  ["About", "/about", Smile],
  ["Blog", "/blog", FileText],
  ["Contact", "/contact", Mail],
];

export default function Frame() {
  const pathname = usePathname();
  const [dark, setDark] = useState(false);
  const [pill, setPill] = useState(false);
  const [open, setOpen] = useState(false);
  const [time, setTime] = useState("");
  const mobile = useMobile();
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  const dotTop = useTransform(smooth, [0, 1], ["0%", "100%"]);

  useEffect(() => {
    const onScroll = () => {
      // white chrome while a dark section sits under the header
      setDark(Boolean(
        // the closing section darkens the whole page, not just itself
        document.querySelector('.studio:has(.team) .finale[data-tone="dark"]') ||
          [...document.querySelectorAll('[data-tone="dark"]')].some((el) => {
            const r = el.getBoundingClientRect();
            return r.top <= 40 && r.bottom >= 40;
          })
      ));
      const from = document.getElementById("toolkit")?.getBoundingClientRect().top;
      const to = document.getElementById("from-blog")?.getBoundingClientRect().top;
      // the pill would sit on top of the bottom card while the "See more" ring is there
      const ring = document.querySelector(".more")?.getBoundingClientRect();
      const onRing = ring && ring.top < innerHeight && ring.bottom > innerHeight - 100;
      setPill(from < innerHeight * 0.4 && to > innerHeight * 0.2 && !onRing);
    };
    const tick = () =>
      setTime(new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", timeZone: contact.timeZone }));
    onScroll();
    tick();
    const timer = setInterval(tick, 10000);
    addEventListener("scroll", onScroll, { passive: true });
    // sections flip their tone after a render, so watch for that too
    const observer = new MutationObserver(onScroll);
    observer.observe(document.getElementById("main-content").parentElement, { subtree: true, attributeFilter: ["data-tone"] });
    return () => {
      observer.disconnect();
      clearInterval(timer);
      removeEventListener("scroll", onScroll);
    };
  }, [pathname]);

  return (
    <div className={`frame ${dark ? "frame-dark" : ""}`}>
      <Link href="/" className="frame-logo">
        Abid
        <br />
        Shaikh
      </Link>
      <a href={contact.call} className="frame-call">Book a call now</a>

      <nav className="dock" aria-label="Sections">
        {nav.map(([label, href, Icon]) => (
          <Link key={label} href={href} aria-label={label} title={label} aria-current={pathname === href ? "page" : undefined}>
            <Icon size={23} strokeWidth={2.4} aria-hidden="true" />
          </Link>
        ))}
      </nav>

      <button type="button" className="menu-btn" aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? "Close" : "Menu"}
        <span aria-hidden="true">•••</span>
      </button>

      <div className="progress" aria-hidden="true">
        <motion.i style={{ top: dotTop }} />
      </div>
      <p className="clock">
        {contact.city} <b>{time}</b>
      </p>

      <AnimatePresence>
        {(pill || mobile) && (
          <motion.a
            key="pill"
            href={contact.call}
            className="pill"
            initial={{ y: 90, x: "-50%", opacity: 0 }}
            animate={{ y: 0, x: "-50%", opacity: 1 }}
            exit={{ y: 90, x: "-50%", opacity: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 26 }}
          >
            <span>Book a free discovery call</span>
            <strong>
              Book a call
              <Image src={contact.avatar} alt="" width={26} height={26} />
              <i aria-hidden="true"><Phone size={12} /></i>
            </strong>
          </motion.a>
        )}
        {open && (
          <motion.div
            key="menu"
            className="menu"
            initial={{ clipPath: "inset(100% 0 0 0)" }}
            animate={{ clipPath: "inset(0% 0 0 0)" }}
            exit={{ clipPath: "inset(100% 0 0 0)" }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="menu-list">
              {nav.map(([label, href, Icon], i) => (
                <motion.div key={label} initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 + i * 0.05 }}>
                  <Link href={href} onClick={() => setOpen(false)} aria-current={pathname === href ? "page" : undefined}>
                    <Icon size={18} aria-hidden="true" />
                    {label}
                  </Link>
                </motion.div>
              ))}
            </div>
            <a href={contact.call} className="menu-call">
              <Phone size={14} aria-hidden="true" /> Book a call
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
