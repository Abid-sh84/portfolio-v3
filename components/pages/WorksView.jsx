"use client";

import Link from "next/link";
import { useState } from "react";
import { LayoutGrid, Rows3 } from "lucide-react";
import { CaseTile } from "@/components/shared/parts";
import Reveal from "@/components/shared/Reveal";

export default function WorksView({ cases, soon }) {
  const [view, setView] = useState("grid");

  return (
    <section className="works">
      <h1>Our Work</h1>
      {view === "grid" ? (
        <div className="works-grid">
          {cases.map((item) => (
            <Reveal key={item.slug}>
              <CaseTile item={item} />
            </Reveal>
          ))}
          {soon.map((item) => (
            <Reveal key={item.name}>
              <div className="tile-card" style={{ background: item.color }}>
                <span className="card-word">{item.name}</span>
                <span className="card-tag">
                  <b>{item.name}</b> {item.meta}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      ) : (
        <ul className="works-list">
          {cases.map((item) => (
            <li key={item.slug}>
              <Link href={`/work/${item.slug}`}>
                <strong>{item.title}</strong>
                <span>{item.industry}</span>
                <span>{item.year}</span>
              </Link>
            </li>
          ))}
          {soon.map((item) => (
            <li key={item.name}>
              <div>
                <strong>{item.name}</strong>
                <span>{item.meta}</span>
                <span />
              </div>
            </li>
          ))}
        </ul>
      )}

      <div className="switch" role="group" aria-label="View">
        {[["grid", "Grid view", LayoutGrid], ["list", "List view", Rows3]].map(([key, label, Icon]) => (
          <button type="button" key={key} aria-pressed={view === key} onClick={() => setView(key)}>
            <Icon size={13} aria-hidden="true" /> {label}
          </button>
        ))}
      </div>
    </section>
  );
}
