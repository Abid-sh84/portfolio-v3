"use client";

// Every skill in one open section: logos pop in and ride a gentle wave. A filter shows only its group.
import { useState } from "react";
import { motion } from "framer-motion";
import { SiAnthropic, SiCss, SiExpress, SiFirebase, SiFramer, SiGit, SiGithub, SiGooglegemini, SiHtml5, SiJavascript, SiMeta, SiMongodb, SiMysql, SiNextdotjs, SiNodedotjs, SiPostgresql, SiPostman, SiPython, SiReact, SiRedis, SiSocketdotio, SiTailwindcss, SiTypescript, SiVercel } from "react-icons/si";
import { TbBrandOpenai, TbSql } from "react-icons/tb";

// name shown on the card -> [logo, brand colour]
const logos = {
  JavaScript: [SiJavascript, "#d9b800"], TypeScript: [SiTypescript, "#3178c6"], Python: [SiPython, "#3776ab"],
  SQL: [TbSql, "#0f6e8c"], HTML: [SiHtml5, "#e34f26"], CSS: [SiCss, "#663399"],
  React: [SiReact, "#149eca"], "Next.js": [SiNextdotjs, "#000"], "Node.js": [SiNodedotjs, "#3c873a"],
  Express: [SiExpress, "#000"], "Tailwind CSS": [SiTailwindcss, "#06b6d4"], "Framer Motion": [SiFramer, "#0055ff"],
  PostgreSQL: [SiPostgresql, "#4169e1"], MySQL: [SiMysql, "#4479a1"], MongoDB: [SiMongodb, "#47a248"], Redis: [SiRedis, "#ff4438"],
  Anthropic: [SiAnthropic, "#191919"], Gemini: [SiGooglegemini, "#4f7cf0"], Meta: [SiMeta, "#0467df"], ChatGPT: [TbBrandOpenai, "#10a37f"],
  Postman: [SiPostman, "#ff6c37"], "Socket.IO": [SiSocketdotio, "#000"], Git: [SiGit, "#f05032"], GitHub: [SiGithub, "#181717"],
  Firebase: [SiFirebase, "#dd8a00"], Vercel: [SiVercel, "#000"],
};

import { toolkit } from "@/lib/site";

const groups = ["All", ...Object.keys(toolkit)];
const tools = Object.entries(toolkit).flatMap(([group, names]) => names.map((name) => ({ name, group })));

// wide screens show rows of 8 and 10 in turn; phones let them wrap
function toRows(list) {
  const rows = [];
  for (let i = 0, size = 8; i < list.length; i += size, size = size === 8 ? 10 : 8) rows.push(list.slice(i, i + size));
  return rows;
}

const list = { show: { transition: { staggerChildren: 0.035 } } };
const pop = {
  hidden: { opacity: 0, scale: 0.3, y: 40 },
  show: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 240, damping: 17 } },
};

export default function Toolkit() {
  const [group, setGroup] = useState("All");
  const [filtered, setFiltered] = useState(false); // true once a filter has been used
  const rows = toRows(group === "All" ? tools : tools.filter((tool) => tool.group === group));
  const choose = (name) => {
    setGroup(name);
    setFiltered(true);
  };

  return (
    <section id="toolkit" className="toolkit">
      <h2>
        My <span>toolkit</span>
      </h2>

      <div className="tk-tabs">
        {groups.map((name) => (
          <button key={name} type="button" aria-pressed={group === name} onClick={() => choose(name)}>
            {name}
          </button>
        ))}
      </div>

      {/* the first time it waits to scroll into view; after a filter it replays straight away */}
      <motion.div key={group} className="tk-wall" variants={list} initial="hidden" {...(filtered ? { animate: "show" } : { whileInView: "show", viewport: { once: true, margin: "0px 0px -15% 0px" } })}>
        {rows.map((row, r) => (
          <ul key={r} className="tk-row">
            {row.map((tool, i) => {
              const [Icon, color] = logos[tool.name];
              return (
                <motion.li key={tool.name} variants={pop}>
                  {/* the delay grows along the row, which makes the wave */}
                  <span className="tk-float" style={{ animationDelay: `${(i + r * 2) * -0.35}s` }}>
                    <span className="tk-tile" style={{ "--brand": color }}>
                      <Icon aria-hidden="true" />
                      <b>{tool.name}</b>
                    </span>
                  </span>
                </motion.li>
              );
            })}
          </ul>
        ))}
      </motion.div>
    </section>
  );
}
