"use client";

// Floating section switcher on case study pages.
import { useEffect, useState } from "react";

export default function Tabs({ items }) {
  const [active, setActive] = useState(items[0][0]);

  useEffect(() => {
    const onScroll = () => {
      const passed = items.filter(([id]) => document.getElementById(id)?.getBoundingClientRect().top < innerHeight * 0.5);
      setActive((passed.at(-1) || items[0])[0]);
    };
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, [items]);

  return (
    <nav className="tabs" aria-label="On this page">
      {items.map(([id, label]) => (
        <a key={id} href={`#${id}`} className={active === id ? "on" : ""}>
          {label}
        </a>
      ))}
    </nav>
  );
}
