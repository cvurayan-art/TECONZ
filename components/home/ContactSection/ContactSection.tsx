"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import CubeFloatingMessages from "@/components/CubeFloatingMessages";
import { TeconzFooter } from "@/components/layout/Footer/Footer";
import { SERVICE_PILLARS } from "@/data/services/services";
import "./ContactSection.css";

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

function PlannerFallback() {
  return (
    <div className="tc-cube-fallback" role="region" aria-label="Project goals">
      <p className="tc-cube-fallback-eyebrow">Choose a starting point</p>
      <ul className="tc-cube-fallback-list">
        {SERVICE_PILLARS.map((pillar) => (
          <li key={pillar.id}>
            <Link
              href={`/contact?service=${pillar.id}`}
              className="tc-cube-fallback-link"
            >
              <span className="tc-cube-fallback-title">{pillar.desktopLabel}</span>
              <span className="tc-cube-fallback-desc">{pillar.headline}</span>
            </Link>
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

    const el = stageRef.current;
    if (!el) {
      activate();
      return () => window.removeEventListener("hashchange", onHash);
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          activate();
          io.disconnect();
        }
      },
      { rootMargin: "1000px 0px" }
    );
    io.observe(el);

    return () => {
      io.disconnect();
      window.removeEventListener("hashchange", onHash);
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
              <PlannerFallback />
            ) : null}
            <noscript>
              <PlannerFallback />
            </noscript>
          </div>
        </div>
      </section>
      <TeconzFooter />
    </>
  );
}
