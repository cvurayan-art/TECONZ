import Image from "next/image";
import Link from "next/link";
import styles from "./StudioSection.module.css";

const process = [
  {
    title: "Define the brief",
    description:
      "We map the customer journey, agree on one business goal and put the scope, deliverables and timeline in writing.",
  },
  {
    title: "Build it together",
    description:
      "You review a working prototype while there’s still time to change direction. Your feedback shapes the design, the build and the launch checklist.",
  },
  {
    title: "Launch and learn",
    description:
      "We check the live experience and its tracking, walk you through the handover and agree on what to test next.",
  },
];

export default function StudioSection() {
  return (
    <section id="about" className={styles.studio} aria-labelledby="studio-title">
      <div className={styles.layout}>
        <div className={styles.art} aria-hidden="true">
          <Image src="/images/shared/tc-blueprint.svg" alt="" width={1380} height={920} loading="eager" decoding="sync" unoptimized />
        </div>

        <div className={styles.copy}>
          <p className={styles.eyebrow}>The studio</p>
          <h2 id="studio-title">Three brothers.<br />One studio.</h2>
          <p className={styles.intro}>
            <Link href="/team/rayan-qazalbash" className={styles.leaderLink}>
              Rayan Qazalbash
            </Link>{" "}
            and{" "}
            <Link href="/team/asad-aziz" className={styles.leaderLink}>
              Asad Aziz
            </Link>{" "}
            founded TECONZ.{" "}
            <Link href="/team/danish-ali" className={styles.leaderLink}>
              Danish Ali
            </Link>{" "}
            is the CEO of TECONZ. Our team brings web development, digital
            marketing and AI automation together in one studio.
          </p>

          <h3>How we work with you</h3>
          {process.map(({ title, description }) => (
            <details key={title} name="teconz-studio-process" className={styles.row}>
              <summary>{title}<span className={styles.indicator} aria-hidden="true" /></summary>
              <p>{description}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
