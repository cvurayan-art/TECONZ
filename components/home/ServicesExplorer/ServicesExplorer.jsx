"use client";

import { useState } from "react";
import styles from "./ServicesExplorer.module.css";

const SERVICES = [
  {
    id: "web",
    title: "Web & Commerce",
    tagline: "Sites and stores that sell",
    description:
      "Fast, conversion-minded websites and online stores built to turn visitors into customers.",
    points: ["Business websites", "E-commerce stores", "SEO and performance"],
  },
  {
    id: "marketing",
    title: "Marketing & Creative",
    tagline: "Stories people remember",
    description:
      "Brand identity, content and campaigns that get you noticed and keep you top of mind.",
    points: ["Brand identity", "Social and content", "Paid campaigns"],
  },
  {
    id: "software",
    title: "Software & AI",
    tagline: "Systems that work for you",
    description:
      "Custom apps, automation and AI assistants that remove busywork and open new revenue.",
    points: ["Custom web apps", "Workflow automation", "AI assistants"],
  },
];

export default function ServicesExplorer() {
  const [active, setActive] = useState(0);
  const current = SERVICES[active];

  return (
    <section className={styles.section} id="services">
      <div className={styles.wrap}>
        <p className={styles.eyebrow}>What we build</p>
        <h2 className={styles.heading}>
          Pick a path.
          <br />
          <span>See what’s inside.</span>
        </h2>

        <div className={styles.explorer}>
          <div className={styles.tabs} role="tablist" aria-label="Services">
            {SERVICES.map((s, i) => (
              <button
                key={s.id}
                id={`tab-${s.id}`}
                role="tab"
                type="button"
                aria-selected={i === active}
                aria-controls="services-panel"
                className={styles.tab}
                onClick={() => setActive(i)}
              >
                {s.title}
                <small>{s.tagline}</small>
              </button>
            ))}
          </div>

          <div
            className={styles.panel}
            id="services-panel"
            role="tabpanel"
            aria-labelledby={`tab-${current.id}`}
          >
            <span className={styles.orb} aria-hidden="true" />
            {/* key re-mounts the content so the fade plays on every tab change */}
            <div className={styles.content} key={current.id}>
              <h3>{current.title}</h3>
              <p>{current.description}</p>
              <ul>
                {current.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
