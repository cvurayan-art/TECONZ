"use client"

import * as React from "react"
import Link from "next/link"
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  Code2,
  Cpu,
  Layers,
  Megaphone,
  Sparkles,
  Zap,
} from "lucide-react"
import { Teconz3DShowcase } from "@/components/teconz-3d-showcase"
import { TeconzFooter } from "@/components/teconz-footer"

type ServicePillar = {
  id: string
  badge: string
  title: string
  tagline: string
  description: string
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>
  deliverables: string[]
  metrics: { label: string; value: string }[]
  visual: "web" | "marketing" | "ai"
}

const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: "web-commerce",
    badge: "01 · Web & Commerce",
    title: "Fast storefronts & flagship web platforms.",
    tagline: "Sub-second Next.js architecture engineered to convert.",
    description:
      "We architect responsive marketing flagships, headless commerce experiences, and modular component systems where glass-crisp interfaces meet measurable speed.",
    icon: Layers,
    deliverables: [
      "Flagship brand & conversion websites",
      "Headless e-commerce & checkout flows",
      "Scalable React / TypeScript design systems",
      "Technical SEO & Core Web Vitals tuning",
    ],
    metrics: [
      { label: "Performance", value: "99+ Score" },
      { label: "Architecture", value: "Next.js · Edge" },
    ],
    visual: "web",
  },
  {
    id: "marketing-creative",
    badge: "02 · Marketing & Creative",
    title: "Visual identities & launch engines.",
    tagline: "Cohesive storytelling tuned for modern attention.",
    description:
      "From dimensional 3D product visuals and interactive campaign pages to full-funnel launch creative, every touchpoint speaks the same sharp design language.",
    icon: Megaphone,
    deliverables: [
      "Brand identity systems & motion direction",
      "3D product renders & interactive hero rigs",
      "Paid social creative & landing experiments",
      "Conversion copywriting & funnel telemetry",
    ],
    metrics: [
      { label: "Creative Output", value: "Brand + Motion" },
      { label: "Focus", value: "Demand & Launch" },
    ],
    visual: "marketing",
  },
  {
    id: "software-ai",
    badge: "03 · Software & AI",
    title: "Custom software & practical AI workflows.",
    tagline: "Autonomous tools wired into your real operations.",
    description:
      "We design internal copilots, document retrieval pipelines, and custom full-stack software that take repetitive work off your team cleanly and reliably.",
    icon: Code2,
    deliverables: [
      "Custom LLM agents & knowledge retrieval",
      "Workflow automation & CRM integrations",
      "Real-time dashboards & client portals",
      "Evaluation harnesses & production monitoring",
    ],
    metrics: [
      { label: "Stack", value: "TypeScript · AI" },
      { label: "Reliability", value: "Eval-Driven" },
    ],
    visual: "ai",
  },
]

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Blueprint & Scope",
    detail:
      "We map your user journey, stack constraints, and measurable KPIs into a crisp build blueprint.",
    icon: Sparkles,
  },
  {
    step: "02",
    title: "Layered Build",
    detail:
      "Design systems, animated interfaces, and backend AI workflows ship in tight weekly milestones.",
    icon: Cpu,
  },
  {
    step: "03",
    title: "Launch & Velocity",
    detail:
      "Zero-glitch rollout, analytics instrumentation, and continuous iteration after go-live.",
    icon: Zap,
  },
] as const

function ServiceLayerVisual({ kind }: { kind: ServicePillar["visual"] }) {
  if (kind === "web") {
    return (
      <div className="teconz-svc-stage group/vis relative flex h-[230px] w-full items-center justify-center overflow-hidden rounded-[22px] border border-white/85 bg-[#eef5ff]/70 p-4 shadow-[inset_0_1px_1px_rgba(255,255,255,0.95)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-45"
          style={{
            backgroundImage: "radial-gradient(#4a7ad4 1px, transparent 1.2px)",
            backgroundSize: "18px 18px",
          }}
        />
        {/* Back layer */}
        <div className="teconz-svc-layer-1 relative h-[138px] w-[230px] rounded-2xl border border-white/90 bg-white/75 p-3 shadow-[0_18px_36px_-18px_rgba(16,56,142,0.3)] backdrop-blur-md">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#0755ff]/75" />
            <span className="h-2 w-2 rounded-full bg-[#60a5fa]/75" />
            <span className="h-2 w-2 rounded-full bg-[#bfdbfe]" />
            <span className="ml-auto h-2 w-14 rounded-full bg-[#dbeafe]" />
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2">
            <div className="col-span-2 h-16 rounded-xl bg-gradient-to-br from-[#0755ff]/15 to-[#60a5fa]/25" />
            <div className="h-16 rounded-xl bg-[#dce9fa]" />
          </div>
          <div className="mt-2.5 h-2.5 w-2/3 rounded-full bg-[#cbdcf7]" />
        </div>
        {/* Floating glass UI card */}
        <div className="teconz-svc-layer-2 absolute right-6 bottom-5 flex items-center gap-2.5 rounded-xl border border-white/95 bg-white/90 px-3.5 py-2.5 shadow-[0_16px_28px_-12px_rgba(7,85,255,0.35)] backdrop-blur-xl">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#0755ff] text-white text-[11px] font-bold">
            99
          </span>
          <div className="leading-tight">
            <p className="text-[11px] font-semibold text-[#020c20]">Core Vitals</p>
            <p className="font-mono text-[10px] text-[#0755ff]">0.4s LCP</p>
          </div>
        </div>
      </div>
    )
  }

  if (kind === "marketing") {
    return (
      <div className="teconz-svc-stage group/vis relative flex h-[230px] w-full items-center justify-center overflow-hidden rounded-[22px] border border-white/85 bg-[#eef5ff]/70 p-4 shadow-[inset_0_1px_1px_rgba(255,255,255,0.95)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute h-40 w-40 rounded-full bg-[#0755ff]/15 blur-2xl teconz-svc-pulse"
        />
        <div className="teconz-svc-layer-1 relative flex w-[235px] flex-col gap-2.5 rounded-2xl border border-white/90 bg-white/80 p-3.5 shadow-[0_18px_36px_-18px_rgba(16,56,142,0.3)] backdrop-blur-md">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-[#0049e1]">
              Launch Pulse
            </span>
            <span className="rounded-full bg-[#0755ff]/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#0755ff]">
              +142% CTR
            </span>
          </div>
          {/* Animated wave bars */}
          <div className="flex h-16 items-end gap-2 pt-1">
            {[42, 64, 54, 82, 70, 96].map((h, i) => (
              <span
                key={i}
                className="teconz-svc-bar flex-1 rounded-t-md bg-gradient-to-t from-[#0755ff] to-[#60a5fa]"
                style={{
                  height: `${h}%`,
                  animationDelay: `${i * 0.18}s`,
                }}
              />
            ))}
          </div>
        </div>
        <div className="teconz-svc-layer-2 absolute left-6 bottom-5 rounded-full border border-white/95 bg-white/90 px-3.5 py-1.5 text-[11px] font-semibold text-[#020c20] shadow-[0_14px_26px_-10px_rgba(16,56,142,0.28)] backdrop-blur-xl">
          Brand · 3D · Motion
        </div>
      </div>
    )
  }

  return (
    <div className="teconz-svc-stage group/vis relative flex h-[230px] w-full items-center justify-center overflow-hidden rounded-[22px] border border-white/85 bg-[#eef5ff]/70 p-4 shadow-[inset_0_1px_1px_rgba(255,255,255,0.95)]">
      {/* Stacked 3D Neural Layers matching Hero CPU motion */}
      <div className="relative flex flex-col items-center">
        <div className="teconz-svc-layer-3 z-30 flex w-[205px] items-center justify-between rounded-xl border border-white/95 bg-white/80 px-3.5 py-2.5 shadow-[0_14px_26px_-14px_rgba(7,85,255,0.35)] backdrop-blur-xl">
          <span className="flex items-center gap-2 text-[12px] font-semibold text-[#020c20]">
            <Bot className="h-4 w-4 text-[#0755ff]" />
            Agent Layer
          </span>
          <span className="h-2 w-2 rounded-full bg-[#0755ff] teconz-svc-pulse" />
        </div>
        <div className="teconz-svc-layer-2 z-20 -mt-2 flex w-[220px] items-center justify-between rounded-xl border border-white/85 bg-[#dce9fa]/90 px-3.5 py-2.5 shadow-[0_14px_26px_-14px_rgba(16,56,142,0.28)] backdrop-blur-md">
          <span className="text-[11.5px] font-medium text-[#020c20]">
            Vector Retrieval &amp; Tools
          </span>
          <span className="font-mono text-[10px] text-[#0049e1]">96.4%</span>
        </div>
        <div className="teconz-svc-layer-1 z-10 -mt-2 flex w-[235px] items-center justify-between rounded-xl border border-white/80 bg-[#0755ff]/10 px-3.5 py-2.5 shadow-[0_16px_28px_-16px_rgba(16,56,142,0.22)]">
          <span className="font-mono text-[11px] font-medium text-[#414c60]">
            Telemetry · APIs · Cloud
          </span>
          <Cpu className="h-3.5 w-3.5 text-[#0755ff]" />
        </div>
      </div>
    </div>
  )
}

export function TeconzServices() {
  return (
    <div
      className="relative flex flex-1 w-full flex-col overflow-x-hidden bg-[#dce9fa] text-[#020c20] antialiased"
      style={{
        fontFamily: '"Teconz Inter", var(--font-sans), Inter, Arial, sans-serif',
      }}
    >
      {/* Ambient sky-blue radial glow extending seamlessly under floating header */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 74% 48% at 76% 12%, rgba(164, 202, 255, 0.52) 0%, rgba(220, 233, 250, 0.16) 52%, rgba(220, 233, 250, 0) 78%), radial-gradient(circle at 16% 24%, rgba(255, 255, 255, 0.46) 0%, rgba(220, 233, 250, 0) 58%)",
        }}
      />

      {/* Subtle architectural blueprint dot grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage: "radial-gradient(#4a7ad4 1.1px, transparent 1.3px)",
          backgroundSize: "24px 24px",
        }}
      />

      <main className="relative z-10 mx-auto w-full max-w-[1320px] flex-1 px-5 pb-20 pt-48 sm:px-8 md:pt-36 lg:px-12">
        {/* Hero Split */}
        <section className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#0049e1]">
              Capabilities &amp; Architecture
            </p>
            <h1 className="mt-4 text-[42px] font-bold leading-[1.02] tracking-[-0.045em] text-[#020c20] sm:text-[56px] lg:text-[64px]">
              Systems crafted
              <br />
              <span className="text-[#0755ff]">to scale every move.</span>
            </h1>
            <p className="mt-5 max-w-[540px] text-[17px] leading-[1.52] tracking-[-0.02em] text-[#414c60] sm:text-[18px]">
              We combine clean frontend craft, conversion-driven creative, and
              production AI engineering into integrated systems built for speed.
            </p>

            {/* Quick Pillar Jump Pills */}
            <div className="mt-7 flex flex-wrap items-center gap-2.5">
              {SERVICE_PILLARS.map((pillar) => (
                <a
                  key={pillar.id}
                  href={`#${pillar.id}`}
                  className="rounded-full border border-white/90 bg-white/55 px-4 py-2 text-[13.5px] font-medium text-[#020c20] shadow-[inset_0_1px_1px_rgba(255,255,255,0.95),0_10px_24px_-14px_rgba(16,56,142,0.24)] backdrop-blur-xl transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/85 hover:text-[#0755ff]"
                >
                  {pillar.badge.split("·")[1]?.trim()}
                </a>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2.5 rounded-[12px] bg-[#0755ff] px-5 py-3.5 text-[15px] font-semibold text-white shadow-[0_12px_24px_-8px_rgba(7,85,255,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0047ed]"
              >
                <span>Start a Project</span>
                <ArrowRight className="h-4 w-4" strokeWidth={2} />
              </Link>
              <Link
                href="/work"
                className="border-b border-[#94a4b8] py-2 text-[15px] font-medium text-[#020c20] transition-colors hover:border-[#0755ff] hover:text-[#0755ff]"
              >
                Explore Case Folders
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div
              className="rounded-[34px] border border-white/85 p-3 backdrop-blur-2xl backdrop-saturate-150"
              style={{
                background:
                  "linear-gradient(145deg, rgba(255, 255, 255, 0.52) 0%, rgba(220, 236, 255, 0.36) 100%)",
                boxShadow:
                  "inset 0 1.5px 2px rgba(255, 255, 255, 0.96), 0 28px 58px -26px rgba(16, 56, 142, 0.25)",
              }}
            >
              <Teconz3DShowcase />
            </div>
          </div>
        </section>

        {/* Three Service Pillars */}
        <section
          aria-label="Service pillars"
          className="mt-16 flex flex-col gap-8"
        >
          {SERVICE_PILLARS.map((pillar) => {
            const Icon = pillar.icon
            return (
              <article
                key={pillar.id}
                id={pillar.id}
                className="scroll-mt-32 rounded-[32px] border border-white/85 p-6 backdrop-blur-2xl backdrop-saturate-150 transition-all duration-300 hover:-translate-y-1 sm:p-8 lg:p-10"
                style={{
                  background:
                    "linear-gradient(145deg, rgba(255, 255, 255, 0.62) 0%, rgba(224, 238, 255, 0.44) 55%, rgba(255, 255, 255, 0.56) 100%)",
                  boxShadow:
                    "inset 0 1.5px 2px rgba(255, 255, 255, 0.96), inset 0 -2px 10px rgba(59, 130, 246, 0.1), 0 24px 54px -26px rgba(16, 56, 142, 0.22)",
                }}
              >
                <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                  <div className="lg:col-span-7">
                    <div className="inline-flex items-center gap-2 rounded-full border border-white/90 bg-white/70 px-3.5 py-1.5 text-[12px] font-semibold tracking-[0.06em] text-[#0049e1] shadow-sm">
                      <Icon className="h-3.5 w-3.5 text-[#0755ff]" strokeWidth={2} />
                      <span>{pillar.badge}</span>
                    </div>

                    <h2 className="mt-4 text-[28px] font-bold leading-[1.1] tracking-[-0.035em] text-[#020c20] sm:text-[34px]">
                      {pillar.title}
                    </h2>
                    <p className="mt-2 text-[15.5px] font-medium text-[#0755ff]">
                      {pillar.tagline}
                    </p>
                    <p className="mt-3 max-w-[60ch] text-[15.5px] leading-[1.6] text-[#414c60]">
                      {pillar.description}
                    </p>

                    <ul className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {pillar.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-[14px] font-medium text-[#020c20]"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#0755ff]"
                            strokeWidth={2}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-7 flex flex-wrap items-center gap-3">
                      {pillar.metrics.map((m) => (
                        <div
                          key={m.label}
                          className="rounded-xl border border-white/90 bg-white/75 px-3.5 py-2 shadow-[inset_0_1px_0_rgba(255,255,255,1)]"
                        >
                          <span className="block font-mono text-[10px] uppercase tracking-[0.08em] text-[#414c60]">
                            {m.label}
                          </span>
                          <span className="text-[13.5px] font-semibold text-[#020c20]">
                            {m.value}
                          </span>
                        </div>
                      ))}
                      <Link
                        href="/contact"
                        className="ml-auto inline-flex items-center gap-2 rounded-full bg-[#0755ff] px-4 py-2.5 text-[13.5px] font-semibold text-white shadow-[0_10px_20px_-8px_rgba(7,85,255,0.45)] transition-colors hover:bg-[#0047ed]"
                      >
                        <span>Discuss Scope</span>
                        <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
                      </Link>
                    </div>
                  </div>

                  <div className="lg:col-span-5">
                    <ServiceLayerVisual kind={pillar.visual} />
                  </div>
                </div>
              </article>
            )
          })}
        </section>

        {/* How We Ship: 3 Process Glass Cards */}
        <section className="mt-16">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#0049e1]">
                Execution Rhythm
              </p>
              <h2 className="mt-2 text-[28px] font-bold tracking-[-0.035em] text-[#020c20] sm:text-[34px]">
                From blueprint to live deployment.
              </h2>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 text-[14.5px] font-semibold text-[#0755ff] hover:underline"
            >
              <span>Book a discovery note</span>
              <ArrowRight className="h-4 w-4" strokeWidth={2} />
            </Link>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-3">
            {PROCESS_STEPS.map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.step}
                  className="rounded-[26px] border border-white/85 p-6 backdrop-blur-xl backdrop-saturate-150 transition-transform duration-300 hover:-translate-y-1"
                  style={{
                    background:
                      "linear-gradient(155deg, rgba(255, 255, 255, 0.62) 0%, rgba(226, 238, 255, 0.42) 100%)",
                    boxShadow:
                      "inset 0 1px 1.5px rgba(255, 255, 255, 0.96), 0 18px 36px -22px rgba(16, 56, 142, 0.22)",
                  }}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[12px] font-semibold tracking-[0.08em] text-[#0755ff]">
                      {item.step}
                    </span>
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0755ff]/10 text-[#0755ff]">
                      <Icon className="h-4 w-4" strokeWidth={1.9} />
                    </div>
                  </div>
                  <h3 className="mt-4 text-[19px] font-bold tracking-[-0.025em] text-[#020c20]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-[1.55] text-[#414c60]">
                    {item.detail}
                  </p>
                </div>
              )
            })}
          </div>
        </section>
      </main>

      <TeconzFooter />

      <style>{`
        .teconz-svc-layer-1 {
          animation: teconzSvcFloatA 5.4s ease-in-out infinite;
        }
        .teconz-svc-layer-2 {
          animation: teconzSvcFloatB 4.4s ease-in-out -0.8s infinite;
        }
        .teconz-svc-layer-3 {
          animation: teconzSvcFloatC 3.8s ease-in-out -1.5s infinite;
        }
        .teconz-svc-pulse {
          animation: teconzSvcPulse 3.2s ease-in-out infinite;
        }
        .teconz-svc-bar {
          transform-origin: bottom;
          animation: teconzSvcBar 2.8s ease-in-out infinite;
        }
        @keyframes teconzSvcFloatA {
          0%, 100% { transform: translate3d(0, 2px, 0); }
          50% { transform: translate3d(0, -4px, 0); }
        }
        @keyframes teconzSvcFloatB {
          0%, 100% { transform: translate3d(0, 0, 0); }
          50% { transform: translate3d(0, -7px, 0); }
        }
        @keyframes teconzSvcFloatC {
          0%, 100% { transform: translate3d(0, 0, 0); }
          50% { transform: translate3d(0, -10px, 0); }
        }
        @keyframes teconzSvcPulse {
          0%, 100% { opacity: 0.6; transform: scale(0.95); }
          50% { opacity: 1; transform: scale(1.06); }
        }
        @keyframes teconzSvcBar {
          0%, 100% { transform: scaleY(0.86); }
          50% { transform: scaleY(1); }
        }
        @media (prefers-reduced-motion: reduce) {
          .teconz-svc-layer-1,
          .teconz-svc-layer-2,
          .teconz-svc-layer-3,
          .teconz-svc-pulse,
          .teconz-svc-bar {
            animation: none !important;
          }
        }
      `}</style>
    </div>
  )
}
