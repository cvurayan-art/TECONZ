import styles from "./TechMarquee.module.css";

const TECH = [
  "Next.js",
  "React",
  "Shopify",
  "Node.js",
  "Python",
  "OpenAI",
  "Figma",
  "Stripe",
  "AWS",
  "WordPress",
];

// No state or effects needed, so this works as a Server Component.
export default function TechMarquee() {
  return (
    <div className={styles.marquee} aria-label="Technologies we work with">
      <div className={styles.track}>
        {/* The list is rendered twice. The track slides left by exactly 50%,
            so the second copy lands where the first started: a seamless loop. */}
        {[0, 1].map((copy) => (
          <ul
            key={copy}
            className={styles.list}
            aria-hidden={copy === 1 ? "true" : undefined}
          >
            {TECH.map((name) => (
              <li key={name} className={styles.item}>
                {name}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
