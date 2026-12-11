"use client"

import * as React from "react"
import Link from "next/link"
import { ArrowRight, Compass, Cpu, Layers, ShieldCheck } from "lucide-react"
import BlueprintLogo from "@/components/BlueprintLogo"
import { TeconzFooter } from "@/components/teconz-footer"

const PRINCIPLES = [
  {
    title: "Architecture Before Decoration",
    description:
      "Like our wireframe-to-silicon mark, every product starts with clear systems, fast routes, and reliable data flow before visual polish is layered on top.",
    icon: Compass,
  },
  {
    title: "Tactile Glass Craft",
    description:
      "We pair icy frosted surfaces, responsive depth layers, and purposeful motion so complex web apps feel effortless from the very first interaction.",
    icon: Layers,
  },
  {
    title: "Practical AI Engineering",
    description:
      "Beyond prototypes—we ship retrieval workflows, automated triage, and measurable copilot systems hardened for everyday team operations.",
    icon: Cpu,
  },
] as const

const STUDIO_METRICS = [
  { value: "3", label: "Core Disciplines", note: "Web · Growth · AI" },
  { value: "99+", label: "Speed Target", note: "Next.js & Edge tuned" },
  { value: "< 24h", label: "Studio Response", note: "Direct team access" },
  { value: "100%", label: "Custom Built", note: "Zero generic templates" },
] as const

export function TeconzAbout() {
  return (
    <div
      className="relative flex flex-1 w-full flex-col overflow-x-hidden bg-[#dce9fa] text-[#020c20] antialiased"
      style={{
        fontFamily: '"Teconz Inter", var(--font-sans), Inter, Arial, sans-serif',
      }}
    >
      {/* Ambient sky-blue radial glow extending seamlessly behind floating header */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 72% 50% at 74% 14%, rgba(164, 202, 255, 0.52) 0%, rgba(220, 233, 250, 0.16) 52%, rgba(220, 233, 250, 0) 78%), radial-gradient(circle at 18% 28%, rgba(255, 255, 255, 0.48) 0%, rgba(220, 233, 250, 0) 58%)",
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
        {/* Hero Split featuring animated BlueprintLogo */}
        <section className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#0049e1]">
              Inside TECONZ
            </p>
            <h1 className="mt-4 text-[42px] font-bold leading-[1.02] tracking-[-0.045em] text-[#020c20] sm:text-[56px] lg:text-[64px]">
              From blueprint
              <br />
              <span className="text-[#0755ff]">to dimensional craft.</span>
            </h1>
            <p className="mt-5 max-w-[530px] text-[17px] leading-[1.52] tracking-[-0.02em] text-[#414c60] sm:text-[18px]">
              TECONZ is a digital product, growth, and AI studio focused on
              turning ambitious ideas into clear, resilient software—engineered
              from the wireframe up.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2.5 rounded-[12px] bg-[#0755ff] px-5 py-3.5 text-[15px] font-semibold text-white shadow-[0_12px_24px_-8px_rgba(7,85,255,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0047ed]"
              >
                <span>Work With Us</span>
                <ArrowRight className="h-4 w-4" strokeWidth={2} />
              </Link>
              <Link
                href="/services"
                className="border-b border-[#94a4b8] py-2 text-[15px] font-medium text-[#020c20] transition-colors hover:border-[#0755ff] hover:text-[#0755ff]"
              >
                Explore Services
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div
              className="rounded-[34px] border border-white/85 px-4 py-6 backdrop-blur-2xl backdrop-saturate-150 sm:px-6"
              style={{
                background:
                  "linear-gradient(145deg, rgba(255, 255, 255, 0.56) 0%, rgba(222, 236, 255, 0.4) 55%, rgba(255, 255, 255, 0.5) 100%)",
                boxShadow:
                  "inset 0 1.5px 2px rgba(255, 255, 255, 0.96), inset 0 -2px 10px rgba(59, 130, 246, 0.1), 0 28px 60px -24px rgba(16, 56, 142, 0.24)",
              }}
            >
              <BlueprintLogo />
            </div>
          </div>
        </section>

        {/* Metrics Glass Strip */}
        <section
          aria-label="Studio benchmarks"
          className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-4"
        >
          {STUDIO_METRICS.map((m, idx) => (
            <div
              key={m.label}
              className="teconz-about-tile rounded-[24px] border border-white/85 p-5 backdrop-blur-xl backdrop-saturate-150 transition-transform duration-300 hover:-translate-y-1"
              style={{
                background:
                  "linear-gradient(155deg, rgba(255, 255, 255, 0.62) 0%, rgba(226, 238, 255, 0.42) 100%)",
                boxShadow:
                  "inset 0 1px 1.5px rgba(255, 255, 255, 0.96), 0 16px 34px -20px rgba(16, 56, 142, 0.2)",
                animationDelay: `${idx * 0.45}s`,
              }}
            >
              <p className="text-[30px] font-bold tracking-[-0.04em] text-[#0755ff] sm:text-[34px]">
                {m.value}
              </p>
              <p className="mt-1 text-[14.5px] font-semibold text-[#020c20]">
                {m.label}
              </p>
              <p className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.06em] text-[#414c60]">
                {m.note}
              </p>
            </div>
          ))}
        </section>

        {/* Operating Principles */}
        <section className="mt-16">
          <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#0049e1]">
            How We Think
          </p>
          <h2 className="mt-2 text-[28px] font-bold tracking-[-0.035em] text-[#020c20] sm:text-[36px]">
            Built around clarity, speed, and longevity.
          </h2>

          <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-3">
            {PRINCIPLES.map((item) => {
              const Icon = item.icon
              return (
                <article
                  key={item.title}
                  className="rounded-[28px] border border-white/85 p-6 backdrop-blur-2xl backdrop-saturate-150 transition-all duration-300 hover:-translate-y-1 sm:p-7"
                  style={{
                    background:
                      "linear-gradient(150deg, rgba(255, 255, 255, 0.62) 0%, rgba(224, 238, 255, 0.44) 100%)",
                    boxShadow:
                      "inset 0 1.5px 2px rgba(255, 255, 255, 0.96), 0 22px 46px -24px rgba(16, 56, 142, 0.22)",
                  }}
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0755ff]/10 text-[#0755ff]">
                    <Icon className="h-5 w-5" strokeWidth={1.8} />
                  </div>
                  <h3 className="mt-5 text-[20px] font-bold tracking-[-0.025em] text-[#020c20]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-[1.6] text-[#414c60]">
                    {item.description}
                  </p>
                </article>
              )
            })}
          </div>
        </section>

        {/* Bottom Glass CTA Banner */}
        <section className="mt-14">
          <div
            className="flex flex-col items-start justify-between gap-6 rounded-[30px] border border-white/90 p-7 backdrop-blur-2xl backdrop-saturate-150 sm:flex-row sm:items-center sm:px-10 sm:py-8"
            style={{
              background:
                "linear-gradient(135deg, rgba(255, 255, 255, 0.68) 0%, rgba(218, 234, 255, 0.56) 100%)",
              boxShadow:
                "inset 0 1.5px 2px rgba(255, 255, 255, 0.98), 0 24px 50px -24px rgba(16, 56, 142, 0.24)",
            }}
          >
            <div className="flex items-start gap-4">
              <div className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#0755ff] text-white shadow-[0_10px_20px_-6px_rgba(7,85,255,0.45)]">
                <ShieldCheck className="h-5 w-5" strokeWidth={1.9} />
              </div>
              <div>
                <h2 className="text-[22px] font-bold tracking-[-0.03em] text-[#020c20] sm:text-[26px]">
                  Ready for your next build?
                </h2>
                <p className="mt-1 max-w-[52ch] text-[15px] text-[#414c60]">
                  Browse our interactive work folders or drop us a quick letter
                  and we&apos;ll reply with a clear roadmap.
                </p>
              </div>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-3">
              <Link
                href="/work"
                className="rounded-full border border-white/95 bg-white/80 px-5 py-3 text-[14px] font-semibold text-[#020c20] shadow-sm transition-colors hover:text-[#0755ff]"
              >
                View Work
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#0755ff] px-5 py-3 text-[14px] font-semibold text-white shadow-[0_10px_22px_-8px_rgba(7,85,255,0.45)] transition-colors hover:bg-[#0047ed]"
              >
                <span>Send a Letter</span>
                <ArrowRight className="h-4 w-4" strokeWidth={2} />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <TeconzFooter />

      <style>{`
        .teconz-about-tile {
          animation: teconzAboutFloat 5.6s ease-in-out infinite;
        }
        @keyframes teconzAboutFloat {
          0%, 100% { transform: translate3d(0, 0, 0); }
          50% { transform: translate3d(0, -4px, 0); }
        }
        @media (prefers-reduced-motion: reduce) {
          .teconz-about-tile {
            animation: none !important;
          }
        }
      `}</style>
    </div>
  )
}
