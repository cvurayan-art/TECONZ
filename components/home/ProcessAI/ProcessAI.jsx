"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./ProcessAI.module.css";

// Ordered top-to-bottom as Grow -> Build -> Design -> Discover
// so progression runs from bottom (Discover) up to top (Grow).
const STEPS = [
  {
    id: "grow",
    stepIndex: 3,
    title: "Grow",
    text: "We measure, refine and scale whatever the data says is working.",
  },
  {
    id: "build",
    stepIndex: 2,
    title: "Build",
    text: "Clean, tested releases shipped in short cycles with weekly demos.",
  },
  {
    id: "design",
    stepIndex: 1,
    title: "Design",
    text: "Clickable prototypes you can react to before any code is written.",
  },
  {
    id: "discover",
    stepIndex: 0,
    title: "Discover",
    text: "We map your goals, customers and constraints in a focused workshop.",
  },
];

// Each step has a user question and an AI reply tied directly to that step.
const STEP_DIALOGS = [
  {
    stepIndex: 0,
    question: "How do we start without wasting budget?",
    answer: "One focused workshop to align on goals, users and scope.",
  },
  {
    stepIndex: 1,
    question: "Can we see the flow before coding?",
    answer: "Yes—you test clickable prototypes before any code is written.",
  },
  {
    stepIndex: 2,
    question: "How do we avoid surprises in dev?",
    answer: "Short cycles, clean code and live weekly demos.",
  },
  {
    stepIndex: 3,
    question: "What happens after launch?",
    answer: "We track data, automate follow-ups and scale what works.",
  },
];

const TYPE_SPEED = 28; // ms per character for comfortable, brisk typing

export default function ProcessAI() {
  const [messages, setMessages] = useState([]);
  const [activeStep, setActiveStep] = useState(0);
  const [run, setRun] = useState(0);
  const [trackMetrics, setTrackMetrics] = useState(null);

  const timelineRef = useRef(null);
  const dotRefs = useRef([]);
  const chatRef = useRef(null);

  // Measure dot positions so the upward-moving line and active dot align on all viewports
  useEffect(() => {
    const timelineEl = timelineRef.current;
    if (!timelineEl) return;

    const measure = () => {
      const tlRect = timelineEl.getBoundingClientRect();
      const centers = [0, 1, 2, 3].map((idx) => {
        const dotEl = dotRefs.current[idx];
        if (!dotEl) return 0;
        const r = dotEl.getBoundingClientRect();
        return r.top - tlRect.top + r.height / 2;
      });
      if (centers.some((c) => c <= 0)) return;
      setTrackMetrics({
        tlHeight: tlRect.height,
        centers,
      });
    };

    const rafId = requestAnimationFrame(measure);
    const ro = new ResizeObserver(measure);
    ro.observe(timelineEl);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, []);

  // Auto-scroll chat smoothly to keep the latest message in view
  useEffect(() => {
    const chatEl = chatRef.current;
    if (!chatEl) return;
    chatEl.scrollTo({ top: chatEl.scrollHeight, behavior: "smooth" });
  }, [messages]);

  // Continuous synchronized loop across Discover -> Design -> Build -> Grow
  useEffect(() => {
    const timers = [];

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      timers.push(
        setTimeout(() => {
          setMessages(
            STEP_DIALOGS.flatMap((d) => [
              { role: "user", text: d.question, shown: d.question, typing: false },
              { role: "ai", text: d.answer, shown: d.answer, typing: false },
            ])
          );
          setActiveStep(0);
        }, 0)
      );

      let step = 0;
      const interval = setInterval(() => {
        step = (step + 1) % STEP_DIALOGS.length;
        setActiveStep(step);
      }, 2400);

      return () => {
        timers.forEach(clearTimeout);
        clearInterval(interval);
      };
    }

    let delay = 180;

    STEP_DIALOGS.forEach((dialog, idx) => {
      const stepDelay = delay;
      timers.push(
        setTimeout(() => {
          setActiveStep(dialog.stepIndex);
        }, stepDelay)
      );

      const questionDelay = stepDelay + 350;
      timers.push(
        setTimeout(() => {
          setMessages((prev) => [
            ...prev,
            {
              role: "user",
              text: dialog.question,
              shown: dialog.question,
              typing: false,
            },
          ]);
        }, questionDelay)
      );

      const answerStartDelay = questionDelay + 850;
      timers.push(
        setTimeout(() => {
          setMessages((prev) => [
            ...prev,
            { role: "ai", text: dialog.answer, shown: "", typing: true },
          ]);
        }, answerStartDelay)
      );

      for (let i = 1; i <= dialog.answer.length; i++) {
        timers.push(
          setTimeout(() => {
            setMessages((prev) =>
              prev.map((m, j) =>
                j === prev.length - 1
                  ? {
                    ...m,
                    shown: dialog.answer.slice(0, i),
                    typing: i < dialog.answer.length,
                  }
                  : m
              )
            );
          }, answerStartDelay + i * TYPE_SPEED)
        );
      }

      const answerEndDelay = answerStartDelay + dialog.answer.length * TYPE_SPEED;
      delay = answerEndDelay + (idx < STEP_DIALOGS.length - 1 ? 1000 : 1800);
    });

    // Restart loop continuously after the final Grow reply completes
    timers.push(
      setTimeout(() => {
        setMessages([]);
        setActiveStep(0);
        setRun((r) => r + 1);
      }, delay)
    );

    return () => timers.forEach(clearTimeout);
  }, [run]);

  const topY = trackMetrics ? trackMetrics.centers[3] : null;
  const bottomY = trackMetrics ? trackMetrics.centers[0] : null;
  const activeY = trackMetrics ? trackMetrics.centers[activeStep] : null;

  return (
    <section className={styles.section} id="process">
      <div className={styles.wrap}>
        {/* ---------- Left: process timeline (bottom Discover -> top Grow) ---------- */}
        <div>
          <p className={styles.eyebrow}>How we work</p>
          <h2 className={styles.heading}>
            Four steps.
            <br />
            <span>Zero guesswork.</span>
          </h2>

          <ol ref={timelineRef} className={styles.timeline}>
            {trackMetrics && topY !== null && bottomY !== null && activeY !== null && (
              <>
                <span
                  className={styles.track}
                  aria-hidden="true"
                  style={{
                    top: `${topY}px`,
                    height: `${Math.max(0, bottomY - topY)}px`,
                  }}
                />
                <span
                  className={styles.progress}
                  aria-hidden="true"
                  style={{
                    bottom: `${Math.max(0, trackMetrics.tlHeight - bottomY)}px`,
                    height: `${Math.max(0, bottomY - activeY)}px`,
                  }}
                />
                <span
                  className={styles.activeDot}
                  aria-hidden="true"
                  style={{ top: `${activeY}px` }}
                />
              </>
            )}

            {STEPS.map((s) => {
              const isActive = s.stepIndex === activeStep;
              const isDone = s.stepIndex < activeStep;
              return (
                <li
                  key={s.id}
                  className={`${styles.step} ${isActive ? styles.stepActive : ""} ${isDone ? styles.stepDone : ""
                    }`}
                >
                  <span
                    ref={(el) => {
                      dotRefs.current[s.stepIndex] = el;
                    }}
                    className={styles.dot}
                    aria-hidden="true"
                  />
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </li>
              );
            })}
          </ol>
        </div>

        {/* ---------- Right: AI chat demo ---------- */}
        <div>
          <p className={styles.eyebrow}>Software &amp; AI, live</p>
          <h3 className={styles.subheading}>
            AI-powered delivery,
            <br />
            built to ship at scale.
          </h3>

          <div
            ref={chatRef}
            className={styles.chat}
            aria-label="Example AI conversation"
          >
            {messages.map((m, i) => (
              <div
                key={`${run}-${i}`}
                className={`${styles.msg} ${m.role === "user" ? styles.user : styles.ai
                  } ${m.typing ? styles.typing : ""}`}
              >
                {m.shown}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
