"use client"

import * as React from "react"
import Link from "next/link"
import { ArrowRight, Building2, Compass, Cpu, Layers, MapPin, ShieldCheck, Sparkles } from "lucide-react"
import BlueprintLogo from "@/components/shared/Logo/BlueprintLogo"
import { TeconzFooter } from "@/components/layout/Footer/Footer"

const STORY_CHAPTERS = [
  {
    step: "01",
    title: "Started with Blueprint Thinking",
    summary:
      "TECONZ began with a simple frustration: agencies were separating brand aesthetics, software speed, and conversion strategy into disconnected teams.",
  },
  {
    step: "02",
    title: "Unified Craft, Growth & Engineering",
    summary:
      "By bringing flagship Next.js web builds, performance marketing creative, and production AI workflows into one tight studio, launches became faster and cleaner.",
  },
  {
    step: "03",
    title: "Built for Ambitious Modern Teams",
    summary:
      "Today we partner directly with founders and operators worldwide to ship resilient stores, interactive product experiences, and custom AI systems.",
  },
] as const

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
  const rootRef = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const items = Array.from(root.querySelectorAll<HTMLElement>("[data-about-reveal]"))
    if (!items.length) return

    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    if (reducedMotion || typeof IntersectionObserver === "undefined") {
      items.forEach((el) => el.setAttribute("data-visible", "true"))
      return
    }

    const revealInView = () => {
      const vh = window.innerHeight || 900
      items.forEach((el) => {
        const rect = el.getBoundingClientRect()
        if (rect.top < vh * 0.96 && rect.bottom > 0) {
          el.setAttribute("data-visible", "true")
        }
      })
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          ;(entry.target as HTMLElement).setAttribute("data-visible", "true")
          observer.unobserve(entry.target)
        })
      },
      { threshold: 0.1, rootMargin: "0px 0px -24px 0px" },
    )

    items.forEach((el) => observer.observe(el))
    revealInView()

    const safety = window.setTimeout(() => {
      items.forEach((el) => el.setAttribute("data-visible", "true"))
    }, 1600)

    return () => {
      observer.disconnect()
      window.clearTimeout(safety)
    }
  }, [])

  return (
    <div
      ref={rootRef}
      className="relative flex w-full flex-1 flex-col overflow-x-hidden bg-[#dce9fa] text-[#020c20] antialiased"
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

      <main className="relative z-10 mx-auto w-full max-w-[1320px] flex-1 px-4 pb-16 pt-24 sm:px-8 sm:pb-20 sm:pt-28 lg:px-12 lg:pt-36">
        {/* Hero Split featuring animated BlueprintLogo */}
        <section className="grid grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#0049e1]">
              Inside TECONZ
            </p>
            <h1 className="mt-3 text-[34px] font-bold leading-[1.03] tracking-[-0.045em] text-[#020c20] sm:mt-4 sm:text-[56px] lg:text-[64px]">
              From blueprint
              <br />
              <span className="text-[#0755ff]">to dimensional craft.</span>
            </h1>
            <p className="mt-4 max-w-[530px] text-[16px] leading-[1.54] tracking-[-0.02em] text-[#414c60] sm:mt-5 sm:text-[18px]">
              TECONZ is a digital product, growth, and AI studio focused on
              turning ambitious ideas into clear, resilient software—engineered
              from the wireframe up.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4 sm:mt-8 sm:gap-5">
              <Link
                href="/contact"
                className="inline-flex min-h-[48px] items-center gap-2.5 rounded-[12px] bg-[#0755ff] px-5 py-3.5 text-[15px] font-semibold text-white shadow-[0_12px_24px_-8px_rgba(7,85,255,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0047ed] sm:min-h-0"
              >
                <span>Work With Us</span>
                <ArrowRight className="h-4 w-4" strokeWidth={2} />
              </Link>
              <Link
                href="/services"
                className="inline-flex min-h-[44px] items-center border-b border-[#94a4b8] py-2 text-[15px] font-medium text-[#020c20] transition-colors hover:border-[#0755ff] hover:text-[#0755ff] sm:min-h-0"
              >
                Explore Services
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <BlueprintLogo />
          </div>
        </section>

        {/* Metrics Glass Strip */}
        <section
          aria-label="Studio benchmarks"
          className="mt-10 grid grid-cols-1 gap-3.5 min-[360px]:grid-cols-2 sm:mt-14 sm:gap-4 md:grid-cols-4"
        >
          {STUDIO_METRICS.map((m, idx) => (
            <div
              key={m.label}
              className="teconz-about-tile rounded-[22px] border border-white/85 p-4 backdrop-blur-xl backdrop-saturate-150 transition-transform duration-300 hover:-translate-y-1 sm:rounded-[24px] sm:p-5"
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

        {/* Our Story Section */}
        <section
          id="story"
          aria-labelledby="about-story-heading"
          className="mt-16"
        >
          <div
            data-about-reveal="story"
            className="teconz-about-card rounded-[28px] border border-white/95 p-6 shadow-[0_24px_54px_-24px_rgba(16,56,142,0.24),inset_0_1.5px_1.5px_rgba(255,255,255,0.96)] sm:rounded-[32px] sm:p-8 lg:p-10"
            style={{
              background:
                "linear-gradient(148deg, #c6dfff 0%, #dcebff 52%, #eef5ff 100%)",
            }}
          >
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-5">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/90 bg-white/75 px-3.5 py-1.5 text-[12px] font-semibold tracking-[0.06em] text-[#0049e1] shadow-sm">
                  <Sparkles className="h-3.5 w-3.5 text-[#0755ff]" strokeWidth={2} />
                  <span>Our Story</span>
                </div>
                <h2
                  id="about-story-heading"
                  className="mt-4 text-[28px] font-bold leading-[1.1] tracking-[-0.035em] text-[#020c20] sm:text-[38px]"
                >
                  Built to close the gap between vision, craft, and scale.
                </h2>
                <p className="mt-4 text-[15.5px] leading-[1.64] text-[#35445c]">
                  Most digital projects slow down when design, engineering, and
                  growth live in separate places. Great ideas lose momentum in
                  handoffs, and speed gets traded away for surface polish.
                </p>
                <p className="mt-3 text-[15.5px] leading-[1.64] text-[#35445c]">
                  TECONZ was founded so ambitious brands and product teams get
                  one cohesive crew—pairing dimensional visual craft with
                  production code, conversion strategy, and practical AI from
                  day one.
                </p>
              </div>

              <div className="flex flex-col justify-center gap-4 lg:col-span-7">
                {STORY_CHAPTERS.map((chapter) => (
                  <div
                    key={chapter.step}
                    className="rounded-[20px] border border-white/90 bg-white/75 p-5 shadow-[inset_0_1px_1px_rgba(255,255,255,1),0_12px_28px_-18px_rgba(16,56,142,0.2)] backdrop-blur-md transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#0755ff] font-mono text-[11px] font-bold text-white shadow-[0_6px_14px_-4px_rgba(7,85,255,0.45)]">
                        {chapter.step}
                      </span>
                      <h3 className="text-[17px] font-bold tracking-[-0.02em] text-[#020c20] sm:text-[18px]">
                        {chapter.title}
                      </h3>
                    </div>
                    <p className="mt-2 pl-10 text-[14.5px] leading-[1.58] text-[#35445c]">
                      {chapter.summary}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Parent Company & Registered Office */}
          <div
            data-about-reveal="company"
            className="teconz-about-card mt-5 rounded-[24px] border border-white/95 p-5 shadow-[0_20px_46px_-24px_rgba(16,56,142,0.2),inset_0_1.5px_1.5px_rgba(255,255,255,0.96)] sm:rounded-[28px] sm:p-7"
            style={{
              background:
                "linear-gradient(150deg, rgba(255, 255, 255, 0.72) 0%, rgba(220, 236, 255, 0.56) 100%)",
            }}
          >
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-6">
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#0049e1]">
                  Name
                </p>
                <p className="mt-1.5 text-[17px] font-bold tracking-[-0.02em] text-[#020c20]">
                  TECONZ
                </p>
              </div>

              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0755ff]/10 text-[#0755ff]">
                  <Building2 className="h-4 w-4" strokeWidth={1.9} />
                </div>
                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#0049e1]">
                    Parent Company
                  </p>
                  <p className="mt-1 text-[16px] font-bold tracking-[-0.02em] text-[#020c20]">
                    Muhammad Ahsan Ayaz LTD
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0755ff]/10 text-[#0755ff]">
                  <MapPin className="h-4 w-4" strokeWidth={1.9} />
                </div>
                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#0049e1]">
                    Address
                  </p>
                  <p className="mt-1 text-[14.5px] leading-[1.55] text-[#35445c]">
                    Unit 32a 367 Birmingham Road, Bromsgrove, Bromsgrove, B61 0DD, United Kingdom
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Leadership Q&A Section (visible without JS or scroll animations) */}
        <section
          id="leadership"
          aria-label="TECONZ Leadership"
          className="mt-10 scroll-mt-28 rounded-[26px] border border-white/90 bg-white/75 p-6 shadow-[0_18px_40px_-24px_rgba(16,56,142,0.2)] backdrop-blur-xl sm:p-8"
        >
          <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#0049e1]">
            Leadership
          </p>
          <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div>
              <h2 className="text-[20px] font-bold tracking-[-0.025em] text-[#020c20] sm:text-[22px]">
                Who founded TECONZ?
              </h2>
              <p className="mt-2 text-[15.5px] leading-[1.6] text-[#35445c]">
                <strong className="font-semibold text-[#020c20]">
                  Rayan Qazalbash
                </strong>{" "}
                is the founder of TECONZ.{" "}
                <strong className="font-semibold text-[#020c20]">
                  Asad Aziz
                </strong>{" "}
                is its co-founder.
              </p>
            </div>
            <div>
              <h2 className="text-[20px] font-bold tracking-[-0.025em] text-[#020c20] sm:text-[22px]">
                Who is the CEO of TECONZ?
              </h2>
              <p className="mt-2 text-[15.5px] leading-[1.6] text-[#35445c]">
                <strong className="font-semibold text-[#020c20]">
                  Danish Ali
                </strong>{" "}
                is the Chief Executive Officer (CEO) of TECONZ.
              </p>
            </div>
          </div>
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
            {PRINCIPLES.map((item, idx) => {
              const Icon = item.icon
              return (
                <article
                  key={item.title}
                  data-about-reveal="principle"
                  style={{
                    transitionDelay: `${idx * 90}ms`,
                    background:
                      "linear-gradient(150deg, rgba(255, 255, 255, 0.68) 0%, rgba(224, 238, 255, 0.48) 100%)",
                  }}
                  className="teconz-about-card rounded-[28px] border border-white/85 p-6 shadow-[inset_0_1.5px_2px_rgba(255,255,255,0.96),0_22px_46px_-24px_rgba(16,56,142,0.22)] backdrop-blur-2xl backdrop-saturate-150 transition-all duration-300 hover:-translate-y-1 sm:p-7"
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

            <div className="flex w-full shrink-0 flex-wrap items-center gap-3 sm:w-auto">
              <Link
                href="/work"
                className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-full border border-white/95 bg-white/80 px-5 py-3 text-[14px] font-semibold text-[#020c20] shadow-sm transition-colors hover:text-[#0755ff] sm:min-h-0 sm:flex-initial"
              >
                View Work
              </Link>
              <Link
                href="/contact"
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full bg-[#0755ff] px-5 py-3 text-[14px] font-semibold text-white shadow-[0_10px_22px_-8px_rgba(7,85,255,0.45)] transition-colors hover:bg-[#0047ed] sm:min-h-0 sm:flex-initial"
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
        [data-about-reveal] {
          opacity: 0;
          transform: translate3d(0, 20px, 0);
          transition:
            opacity 0.55s cubic-bezier(0.22, 1, 0.36, 1),
            transform 0.55s cubic-bezier(0.22, 1, 0.36, 1),
            box-shadow 0.3s ease;
        }
        [data-about-reveal][data-visible="true"] {
          opacity: 1;
          transform: translate3d(0, 0, 0);
        }
        @media (prefers-reduced-motion: reduce) {
          .teconz-about-tile {
            animation: none !important;
          }
          [data-about-reveal] {
            opacity: 1 !important;
            transform: none !important;
            transition: none !important;
          }
        }
      `}</style>
    </div>
  )
}
