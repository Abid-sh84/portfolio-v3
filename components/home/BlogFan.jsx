"use client";

// Fanned blog cards; hovering one brings it forward and pushes the rest aside.
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import useMobile from "@/hooks/useMobile";

const tilt = [7, 8, -7, 3, 4];

export default function BlogFan({ posts }) {
  const [active, setActive] = useState(null);
  const mobile = useMobile();

  return (
    <section id="from-blog" className="words">
      <motion.h2 initial={{ opacity: 0.1, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
        From my blog
        <br />
        <span>notes on what I build</span>
      </motion.h2>

      <div className="fan" onMouseLeave={() => setActive(null)}>
        {posts.map((post, i) => (
          <motion.article
            key={post.slug}
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            className={i % 2 ? "alt" : ""}
            style={{ zIndex: active === i ? 10 : i }}
            initial={{ y: 220, rotate: 0 }}
            animate={{
              y: active === i ? -24 : 0,
              rotate: active === i ? 0 : tilt[i % tilt.length] * (mobile ? 0.35 : 1),
              x: active === null || active === i ? 0 : i < active ? -60 : 60,
            }}
            transition={{ type: "spring", stiffness: 180, damping: 22 }}
          >
            <span className="fan-img">
              {post.image && <Image src={post.image} alt="" fill sizes="(max-width: 900px) 80vw, 290px" />}
            </span>
            <small>{post.category}</small>
            <h3>
              <Link href={`/blog/${post.slug}`}>{post.title}</Link>
            </h3>
            <p>
              {post.meta} <ArrowUpRight size={16} aria-hidden="true" />
            </p>
          </motion.article>
        ))}
      </div>

      <Link href="/blog" className="fan-all">Read all articles</Link>
    </section>
  );
}
