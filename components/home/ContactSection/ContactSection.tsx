"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import CubeFloatingMessages from "@/components/CubeFloatingMessages";
import { TeconzFooter } from "@/components/layout/Footer/Footer";
import { SERVICE_PILLARS, type ServiceSlug } from "@/data/services/services";
import projectPlans from "@/data/services/projectPlans.json";
import "./ContactSection.css";

type ProjectPlan = {
  id: string;
  label: string;
  service: string;
  title: string;
  intro: string;
  steps: ReadonlyArray<{ title: string; body: string }>;
};

const PLANS_BY_PILLAR: Record<ServiceSlug, ProjectPlan | undefined> = {
  "web-commerce": (projectPlans as ProjectPlan[]).find((p) => p.id === "website"),
  "marketing-creative": (projectPlans as ProjectPlan[]).find((p) => p.id === "growth"),
  "software-ai": (projectPlans as ProjectPlan[]).find((p) => p.id === "automation"),
};

const GlassCube = dynamic(
  () =>
    import("@/components/shared/GlassCube/GlassCube").catch(() => {
      const FailedCube = ({
        onStatusChange,
      }: {
        onStatusChange?: (status: "ready" | "failed") => void;
      }) => {
        useEffect(() => {
          onStatusChange?.("failed");
        }, [onStatusChange]);
        return null;
      };
      return { default: FailedCube };
    }),
  { ssr: false }
);

class CubeErrorBoundary extends React.Component<
  { onError: () => void; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { onError: () => void; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    this.props.onError();
  }

  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

function PlannerFallback({ interactive = true }: { interactive?: boolean }) {
  const [selectedSlug, setSelectedSlug] = useState<ServiceSlug | null>(null);
  const goalButtonRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const selectedPillar = selectedSlug
    ? SERVICE_PILLARS.find((p) => p.id === selectedSlug)
    : undefined;
  const selectedPlan = selectedSlug ? PLANS_BY_PILLAR[selectedSlug] : undefined;

  const handleBack = () => {
    const prev = selectedSlug;
    setSelectedSlug(null);
    if (prev) {
      requestAnimationFrame(() => {
        goalButtonRefs.current[prev]?.focus();
      });
    }
  };

  if (interactive && selectedPillar && selectedPlan) {
    return (
      <div
        className="tc-cube-fallback"
        role="region"
        aria-label={`${selectedPillar.desktopLabel} three-step plan`}
      >
        <div className="tc-cube-fallback-plan-head">
          <button
            type="button"
            className="tc-cube-fallback-back"
            onClick={handleBack}
          >
            ← Back
          </button>
          <span className="tc-cube-fallback-eyebrow">
            {selectedPillar.desktopLabel}
          </span>
        </div>

        <h3 className="tc-cube-fallback-plan-title">{selectedPlan.title}</h3>
        <p className="tc-cube-fallback-plan-intro">{selectedPlan.intro}</p>

        <div className="tc-cube-fallback-steps">
          {selectedPlan.steps.map((step, idx) => (
            <details key={step.title} className="tc-cube-fallback-step">
              <summary>
                <span className="tc-cube-fallback-step-num">0{idx + 1}</span>
                <span>{step.title}</span>
              </summary>
              <p>{step.body}</p>
            </details>
          ))}
        </div>

        <div className="tc-cube-fallback-actions">
          <Link
            href={`/contact?service=${selectedPillar.id}`}
            className="tc-cube-fallback-cta"
          >
            Start a project
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="tc-cube-fallback" role="region" aria-label="Project goals">
      <p className="tc-cube-fallback-eyebrow">Choose a starting point</p>
      <ul className="tc-cube-fallback-list">
        {SERVICE_PILLARS.map((pillar) => (
          <li key={pillar.id}>
            {interactive ? (
              <button
                ref={(el) => {
                  goalButtonRefs.current[pillar.id] = el;
                }}
                type="button"
                className="tc-cube-fallback-link"
                onClick={() => setSelectedSlug(pillar.id)}
              >
                <span className="tc-cube-fallback-title">{pillar.desktopLabel}</span>
                <span className="tc-cube-fallback-desc">{pillar.headline}</span>
              </button>
            ) : (
              <Link
                href={`/contact?service=${pillar.id}`}
                className="tc-cube-fallback-link"
              >
                <span className="tc-cube-fallback-title">{pillar.desktopLabel}</span>
                <span className="tc-cube-fallback-desc">{pillar.headline}</span>
              </Link>
            )}
          </li>
        ))}
      </ul>
      <div className="tc-cube-fallback-actions">
        <Link href="/contact" className="tc-cube-fallback-cta">
          Start a project
        </Link>
      </div>
    </div>
  );
}

export default function ContactSection() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [shouldMountCube, setShouldMountCube] = useState(false);
  const [cubeFailed, setCubeFailed] = useState(false);

  const handleCubeStatus = useCallback((status: "ready" | "failed") => {
    setCubeFailed(status === "failed");
  }, []);

  const handleCubeError = useCallback(() => {
    setCubeFailed(true);
  }, []);

  useEffect(() => {
    const activate = () => setShouldMountCube(true);
    if (window.location.hash === "#contact") {
      activate();
      return;
    }

    const onHash = () => {
      if (window.location.hash === "#contact") activate();
    };
    window.addEventListener("hashchange", onHash);

    let idleId: number | undefined;
    let fallbackTimer: number | undefined;
    if (typeof window.requestIdleCallback === "function") {
      idleId = window.requestIdleCallback(activate, { timeout: 800 });
    } else {
      fallbackTimer = window.setTimeout(activate, 350);
    }

    const el = stageRef.current;
    if (!el) {
      activate();
      return () => {
        window.removeEventListener("hashchange", onHash);
        if (idleId !== undefined && typeof window.cancelIdleCallback === "function") {
          window.cancelIdleCallback(idleId);
        }
        if (fallbackTimer !== undefined) window.clearTimeout(fallbackTimer);
      };
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          activate();
          io.disconnect();
        }
      },
      { rootMargin: "1800px 0px" }
    );
    io.observe(el);

    return () => {
      io.disconnect();
      window.removeEventListener("hashchange", onHash);
      if (idleId !== undefined && typeof window.cancelIdleCallback === "function") {
        window.cancelIdleCallback(idleId);
      }
      if (fallbackTimer !== undefined) window.clearTimeout(fallbackTimer);
    };
  }, []);

  return (
    <>
      <section className="tc-enquiry" id="contact" aria-labelledby="tc-enquiry-title">
        <div className="tc-enquiry-inner">
          <div className="tc-enquiry-intro">
            <p className="tc-enquiry-eyebrow">Start a project</p>
            <h2 id="tc-enquiry-title">What’s your<br /><span>next move?</span></h2>
            <p className="tc-enquiry-lead">Pick a goal to explore a three-step project plan. Open each step for details, then take the outline with you.</p>
          </div>
          <div className="tc-cube-stage" ref={stageRef}>
            {shouldMountCube && !cubeFailed ? (
              <CubeErrorBoundary onError={handleCubeError}>
                <GlassCube
                  theme="dark"
                  transparent
                  staticStage
                  pedestal={false}
                  lightColors={["#0a36b8", "#0755ff", "#4c8dff", "#b8d6ff"]}
                  glassColor="#dce9fa"
                  clarity={0.56}
                  glow={2.0}
                  shadow={1.05}
                  shadowTint={0.85}
                  wheelZoom={false}
                  zoom={false}
                  distance={9.6}
                  hideErrorMessage
                  onStatusChange={handleCubeStatus}
                  aria-label="Interactive 3D frosted glass cube in TECONZ blue"
                />
                <CubeFloatingMessages />
              </CubeErrorBoundary>
            ) : cubeFailed ? (
              <PlannerFallback interactive />
            ) : null}
            <noscript>
              <PlannerFallback interactive={false} />
            </noscript>
          </div>
        </div>
      </section>
      <TeconzFooter />
    </>
  );
}
