import Image from "next/image";
import { Phone } from "lucide-react";
import { contact, hero } from "@/lib/site";

export default function Hero() {
  return (
    <section id="top" className="hero">
      <h1>
        {hero.lines.map((line, i) => (
          <span className="mask" key={line}>
            <span className="rise" style={{ animationDelay: `${i * 80}ms` }}>
              {line}
              {i === 0 && <em aria-hidden="true">©</em>}
            </span>
          </span>
        ))}
      </h1>

      {/* portrait between the headline and the intro, with shapes drawn behind it */}
      <div className="hero-art">
        <div className="hero-frame">
          <i className="art-panel one" />
          <i className="art-panel two" />
          <i className="art-panel three" />
          <i className="art-ring" />
          <i className="art-spark">✦</i>
          <Image src={hero.portrait} alt={hero.portraitAlt} fill sizes="(max-width: 900px) 100vw, 640px" loading="eager" fetchPriority="high" />
        </div>
      </div>

      <div className="hero-copy">
        <p>{hero.text}</p>
        <a href={contact.call}>
          Book an intro call
          <span>
            <Image src={contact.avatar} alt="" width={24} height={24} />
            <i><Phone size={11} aria-hidden="true" /></i>
          </span>
        </a>
      </div>

      <div className="logos" aria-label={`Tools: ${hero.logos.join(", ")}`}>
        <div aria-hidden="true">
          {[...hero.logos, ...hero.logos].map((name, i) => (
            <span key={i}>{name}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
