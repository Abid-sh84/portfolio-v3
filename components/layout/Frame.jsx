"use client";

// The fixed frame around the page: logo, dock, menu, progress line, clock, ask bar.
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from "framer-motion";
import { Briefcase, FileText, House, Layers, Mail, Phone, Smile } from "lucide-react";
import { contact } from "@/lib/site";
import AskBar from "./AskBar";

const nav = [
  ["Home", "/", House],
  ["About", "/about", Smile],
  ["Work", "/works", Briefcase],
  ["Services", "/services/web-apps", Layers],
  ["Blog", "/blog", FileText],
  ["Contact", "/contact", Mail],
];

export default function Frame() {
  const pathname = usePathname();
  const [dark, setDark] = useState(false);
  const [ring, setRing] = useState(false); // the "See more work" ring fills the screen
  const [open, setOpen] = useState(false);
  const [time, setTime] = useState("");
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  const dotTop = useTransform(smooth, [0, 1], ["0%", "100%"]);

  // Looping CSS animations keep the browser drawing even when nobody sees them, so pause them off screen.
  useEffect(() => {
    const observer = new IntersectionObserver((entries) =>
      entries.forEach((entry) => entry.target.classList.toggle("paused", !entry.isIntersecting))
    );
    document.querySelectorAll(".hero, .toolkit, .explore, .ab-photo").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    // look elements up once; this runs on every scroll frame
    const pinned = document.querySelector(".more");
    const team = document.querySelector(".team");
    let darkParts = [];
    const findDark = () => {
      darkParts = [...document.querySelectorAll('[data-tone="dark"]')];
    };

    const onScroll = () => {
      // white chrome while a dark section sits under the header
      setDark(darkParts.some((el) => {
        // with the creator ring on the page, the closing section darkens everything
        if (team && el.classList.contains("finale")) return true;
        const r = el.getBoundingClientRect();
        return r.top <= 40 && r.bottom >= 40;
      }));
      // the ask bar would sit on top of the ring's lowest card
      const box = pinned?.getBoundingClientRect();
      setRing(Boolean(box && box.top < innerHeight && box.bottom > innerHeight - 100));
    };
    const tick = () =>
      setTime(new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", timeZone: contact.timeZone }));
    findDark();
    onScroll();
    tick();
    const timer = setInterval(tick, 10000);
    addEventListener("scroll", onScroll, { passive: true });
    // sections flip their tone after a render, so watch for that too
    const observer = new MutationObserver(() => {
      findDark();
      onScroll();
    });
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

      <AskBar hidden={ring} />

      <AnimatePresence>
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
