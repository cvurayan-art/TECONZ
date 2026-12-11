"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import plans from "./projectPlans.json";
import "./ContactSection.css";

const iconPaths: Record<string, string> = {
  website: "M3 5h18v14H3z M3 9h18 M6 7h1",
  growth: "M4 20h16 M6 16v-3m5 3V9m5 7V5",
  automation: "M5 5h5v5H5z M14 14h5v5h-5z M7 10v5h7",
  download: "M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5",
};
const footerLinks = ["Services", "Work", "About", "Contact"] as const;

function Icon({ name }: { name: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={iconPaths[name]} />
    </svg>
  );
}

export default function ContactSection() {
  const [selection, setSelection] = useState({ index: 0, changed: false });
  const [openSteps, setOpenSteps] = useState(() => plans.map(() => 0));
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  function choose(index: number) {
    setSelection(current => current.index === index ? current : { index, changed: true });
  }

  useEffect(() => {
    function fromService(event: Event) {
      const service = (event as CustomEvent<{ service?: string }>).detail?.service;
      const index = plans.findIndex(plan => plan.service === service);
      if (index >= 0) choose(index);
    }
    window.addEventListener("teconz:service", fromService);
    return () => window.removeEventListener("teconz:service", fromService);
  }, []);

  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const count = plans.length;
    let next: number;
    switch (event.key) {
      case "ArrowRight": next = (index + 1) % count; break;
      case "ArrowLeft": next = (index + count - 1) % count; break;
      case "Home": next = 0; break;
      case "End": next = count - 1; break;
      default: return;
    }
    event.preventDefault();
    choose(next);
    buttons.current[next]?.focus();
  }

  function toggleStep(planIndex: number, stepIndex: number) {
    setOpenSteps(current => current.map((expanded, index) =>
      index === planIndex ? (expanded === stepIndex ? -1 : stepIndex) : expanded
    ));
  }

  return (
    <>
      <section className="tc-enquiry" id="contact" aria-labelledby="tc-enquiry-title">
        <div className="tc-enquiry-inner">
          <div className="tc-enquiry-intro">
            <p className="tc-enquiry-eyebrow">Start a project</p>
            <h2 id="tc-enquiry-title">What’s your<br /><span>next move?</span></h2>
            <p className="tc-enquiry-lead">Pick a goal to explore a three-step project plan. Open each step for details, then take the outline with you.</p>
          </div>
          <div className="px-explorer">
            <div className="px-tabs" role="tablist" aria-label="Choose a project goal">
              {plans.map((plan, i) => (
                <button
                  key={plan.id} type="button" role="tab" id={`goal-${plan.id}`}
                  aria-selected={selection.index === i} aria-controls={`plan-${plan.id}`}
                  tabIndex={selection.index === i ? 0 : -1} data-service={plan.service}
                  ref={button => { buttons.current[i] = button; }}
                  onClick={() => choose(i)} onKeyDown={event => navigate(event, i)}
                >
                  <Icon name={plan.id} /><span>{plan.label}</span>
                </button>
              ))}
            </div>
            {plans.map((plan, i) => (
              <div
                key={plan.id}
                className={`px-panel${selection.changed && selection.index === i ? " is-changing" : ""}`}
                role="tabpanel" id={`plan-${plan.id}`} aria-labelledby={`goal-${plan.id}`}
                tabIndex={0} hidden={selection.index !== i}
              >
                <div className="px-cover">
                  <div className="px-intro">
                    <p className="px-category">{plan.service}</p>
                    <h3>{plan.title}</h3>
                    <p className="px-description">{plan.intro}</p>
                  </div>
                  <Image className="px-art" src={`/teconz-explorer/${plan.id}.svg`} alt="" width={360} height={190} unoptimized />
                </div>
                <div className="px-stages">
                  {plan.steps.map((step, n) => (
                    <details key={step.title} className="px-step" name={`step-${plan.id}`} open={openSteps[i] === n}>
                      <summary onClick={event => { event.preventDefault(); toggleStep(i, n); }}>
                        <span className="px-number" aria-hidden="true">{String(n + 1).padStart(2, "0")}</span>
                        {step.title}
                        <span className="px-plus" aria-hidden="true" />
                      </summary>
                      <p>{step.body}</p>
                    </details>
                  ))}
                </div>
                <div className="px-actions">
                  <a className="px-download" href={`/teconz-explorer/${plan.id}.txt`} download={`Teconz-${plan.id}-outline.txt`}>
                    <Icon name="download" />Download outline
                  </a>
                  <span>Text file · 3 steps</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <footer className="tz-footer">
        <div className="tz-footer-inner">
          <Link className="tz-footer-brand" href="/" aria-label="Teconz home">
            <Image src="/teconz-contact/teconz-mark.svg" width={36} height={25} alt="" unoptimized />TECONZ
          </Link>
          <nav aria-label="Footer navigation">
            {footerLinks.map(link => <a key={link} href={`#${link.toLowerCase()}`}>{link}</a>)}
          </nav>
          <small>© 2026 Teconz</small>
        </div>
      </footer>
    </>
  );
}
