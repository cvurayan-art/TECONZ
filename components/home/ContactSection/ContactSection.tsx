"use client";

import dynamic from "next/dynamic";
import CubeFloatingMessages from "@/components/CubeFloatingMessages";
import { TeconzFooter } from "@/components/layout/Footer/Footer";
import "./ContactSection.css";

const GlassCube = dynamic(() => import("@/components/shared/GlassCube/GlassCube"), {
  ssr: false,
});

export default function ContactSection() {
  return (
    <>
      <section className="tc-enquiry" id="contact" aria-labelledby="tc-enquiry-title">
        <div className="tc-enquiry-inner">
          <div className="tc-enquiry-intro">
            <p className="tc-enquiry-eyebrow">Start a project</p>
            <h2 id="tc-enquiry-title">What’s your<br /><span>next move?</span></h2>
            <p className="tc-enquiry-lead">Pick a goal to explore a three-step project plan. Open each step for details, then take the outline with you.</p>
          </div>
          <div className="tc-cube-stage">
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
              aria-label="Interactive 3D frosted glass cube in TECONZ blue"
            />
            <CubeFloatingMessages />
          </div>
        </div>
      </section>
      <TeconzFooter />
    </>
  );
}