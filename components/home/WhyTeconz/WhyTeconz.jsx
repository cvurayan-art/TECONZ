"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./WhyTeconz.module.css";

/** Counts up from 0 to `to` once the element scrolls into view, while keeping final text in initial HTML. */
function CountUp({ to, suffix = "" }) {
  const ref = useRef(null);
  const [animatingValue, setAnimatingValue] = useState(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // If the page loaded/restored past this counter, do not rewind a completed count.
    const initialRect = el.getBoundingClientRect();
    if (initialRect.bottom < 0) return;

    let timer;
    let active = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const step = Math.max(1, Math.ceil(to / 30));
        let current = 0;
        setAnimatingValue(0);
        timer = setInterval(() => {
          if (!active) return;
          current = Math.min(to, current + step);
          if (current >= to) {
            clearInterval(timer);
            setAnimatingValue(null);
          } else {
            setAnimatingValue(current);
          }
        }, 35);
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => {
      active = false;
      observer.disconnect();
      clearInterval(timer);
      setAnimatingValue(null);
    };
  }, [to]);

  const finalLabel = `${to}${suffix}`;

  return (
    <span ref={ref} className={styles.num}>
      {animatingValue !== null ? (
        <>
          <span className={styles.numAnchor}>{finalLabel}</span>
          <span aria-hidden="true" className={styles.numLive}>
            {animatingValue}
            {suffix}
          </span>
        </>
      ) : (
        finalLabel
      )}
    </span>
  );
}

export default function WhyTeconz() {
  return (
    <section className={styles.section} id="why">
      <div className={styles.wrap}>
        <p className={styles.eyebrow}>Why Teconz</p>
        <h2 className={styles.heading}>
          Small team energy.
          <br />
          <span>Big system thinking.</span>
        </h2>

        <div className={styles.bento}>
          <article className={`${styles.card} ${styles.big}`}>
            <h3>Strategy to shipped, under one roof</h3>
            <p>
              No hand-offs between agencies. Design, marketing and engineering
              sit at the same table from day one.
            </p>
          </article>

          <article className={styles.card}>
            <div className={styles.bars} aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
            </div>
            <CountUp to={3} suffix="×" />
            <p>average lead growth (×)</p>
          </article>

          <article className={`${styles.card} ${styles.dark}`}>
            <div className={styles.aiPulse} aria-hidden="true">
              <span />
              <span />
            </div>
            <h3>AI-ready</h3>
            <p>Every build is ready for automation.</p>
          </article>

          <article className={styles.card}>
            <div className={styles.spark} aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <CountUp to={120} suffix="+" />
            <p>projects delivered</p>
          </article>

          <article className={styles.card}>
            <div className={styles.cycles} aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <h3>Fast cycles</h3>
            <p>Weekly demos, no surprises.</p>
          </article>
        </div>
      </div>
    </section>
  );
}
