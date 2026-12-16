"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import {
  ArrowRight,
  CheckCircle2,
  Code2,
  Cpu,
  Layers,
  Megaphone,
  Sparkles,
  Zap,
} from "lucide-react"
import BlueprintLogo from "@/components/BlueprintLogo"
import { TeconzFooter } from "@/components/teconz-footer"

type ServicePillar = {
  id: string
  badge: string
  title: string
  tagline: string
  description: string
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>
  deliverables: string[]
  image: string
  imageAlt: string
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
    image: "/images/services/web-commerce-studio.webp",
    imageAlt:
      "Editorial daylight studio photograph of a silver MacBook Pro and iPhone on a concrete desk displaying an e-commerce storefront and shopping cart.",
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
    image: "/images/services/marketing-creative-studio.webp",
    imageAlt:
      "Bright architectural studio photograph of an aluminum monitor showing light-blue campaign analytics curves alongside printed brand swatches and stationery.",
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
    image: "/images/services/software-ai-studio.webp",
    imageAlt:
      "Natural daylight studio photograph of a space-grey MacBook Pro running a split-screen code editor and AI node workflow diagram on a clean timber desk.",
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

function ServiceImageStage({ src, alt }: { src: string; alt: string }) {
  const frameRef = React.useRef<HTMLDivElement>(null)

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch") return
    const el = frameRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const px = ((event.clientX - rect.left) / rect.width) * 2 - 1
    const py = ((event.clientY - rect.top) / rect.height) * 2 - 1
    el.style.setProperty("--svc-px", px.toFixed(3))
    el.style.setProperty("--svc-py", py.toFixed(3))
  }

  const handlePointerLeave = () => {
    const el = frameRef.current
    if (!el) return
    el.style.setProperty("--svc-px", "0")
    el.style.setProperty("--svc-py", "0")
  }

  return (
    <div
      ref={frameRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="teconz-svc-imgframe group/vis relative aspect-[4/3] w-full overflow-hidden rounded-[20px] border border-white/90 bg-[#c2dcfb] shadow-[0_18px_38px_-18px_rgba(12,44,108,0.3)]"
      style={
        {
          "--svc-px": "0",
          "--svc-py": "0",
        } as React.CSSProperties
      }
    >
      <div className="teconz-svc-parallax h-full w-full">
        <Image
          src={src}
          alt={alt}
          width={1200}
          height={900}
          sizes="(max-width: 1023px) 100vw, 480px"
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover/vis:scale-[1.045]"
        />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[20px] shadow-[inset_0_1px_1px_rgba(255,255,255,0.14)]"
      />
    </div>
  )
}

export function TeconzServices() {
  const rootRef = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const items = Array.from(root.querySelectorAll<HTMLElement>("[data-svc-reveal]"))
    if (!items.length) return

    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    if (reducedMotion || typeof IntersectionObserver === "undefined") {
      items.forEach((el) => el.setAttribute("data-visible", "true"))
      return
    }

    const revealVisibleInView = () => {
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
      { threshold: 0.12, rootMargin: "0px 0px -32px 0px" },
    )

    items.forEach((el) => observer.observe(el))
    revealVisibleInView()

    // Fallback ensures elements never stay hidden after fast anchor jumps
    const safety = window.setTimeout(() => {
      items.forEach((el) => el.setAttribute("data-visible", "true"))
    }, 1800)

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
      {/* Ambient sky-blue radial glow matching root theme */}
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

      <main className="relative z-10 mx-auto w-full max-w-[1320px] flex-1 px-4 pb-16 pt-24 sm:px-8 sm:pb-20 sm:pt-28 lg:px-12 lg:pt-36">
        {/* Preserved Hero Split */}
        <section className="grid grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#0049e1]">
              Capabilities &amp; Architecture
            </p>
            <h1 className="mt-3 text-[34px] font-bold leading-[1.03] tracking-[-0.045em] text-[#020c20] sm:mt-4 sm:text-[56px] lg:text-[64px]">
              Systems crafted
              <br />
              <span className="text-[#0755ff]">to scale every move.</span>
            </h1>
            <p className="mt-4 max-w-[540px] text-[16px] leading-[1.54] tracking-[-0.02em] text-[#414c60] sm:mt-5 sm:text-[18px]">
              We combine clean frontend craft, conversion-driven creative, and
              production AI engineering into integrated systems built for speed.
            </p>

            {/* Quick Pillar Jump Pills */}
            <div className="mt-6 flex flex-wrap items-center gap-2 sm:mt-7 sm:gap-2.5">
              {SERVICE_PILLARS.map((pillar) => (
                <a
                  key={pillar.id}
                  href={`#${pillar.id}`}
                  className="inline-flex min-h-[40px] items-center rounded-full border border-white/90 bg-white/55 px-4 py-2 text-[13.5px] font-medium text-[#020c20] shadow-[inset_0_1px_1px_rgba(255,255,255,0.95),0_10px_24px_-14px_rgba(16,56,142,0.24)] backdrop-blur-xl transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/85 hover:text-[#0755ff] sm:min-h-0"
                >
                  {pillar.badge.split("·")[1]?.trim()}
                </a>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-4 sm:mt-8 sm:gap-5">
              <Link
                href="/contact"
                className="inline-flex min-h-[48px] items-center gap-2.5 rounded-[12px] bg-[#0655FF] px-5 py-3.5 text-[15px] font-semibold text-white shadow-[0_12px_24px_-8px_rgba(6,85,255,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1967ff] sm:min-h-0"
              >
                <span>Start a Project</span>
                <ArrowRight className="h-4 w-4" strokeWidth={2} />
              </Link>
              <Link
                href="/work"
                className="inline-flex min-h-[44px] items-center border-b border-[#94a4b8] py-2 text-[15px] font-medium text-[#020c20] transition-colors hover:border-[#0655FF] hover:text-[#0655FF] sm:min-h-0"
              >
                Explore Case Folders
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <BlueprintLogo />
          </div>
        </section>

        {/* Three Horizontal Deep Navy Service Cards */}
        <section
          aria-label="Service pillars"
          className="mt-16 flex flex-col gap-7 sm:gap-8"
        >
          {SERVICE_PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon
            return (
              <article
                key={pillar.id}
                id={pillar.id}
                data-svc-reveal="card"
                style={{
                  transitionDelay: `${idx * 70}ms`,
                  background:
                    "linear-gradient(148deg, #c6dfff 0%, #dcebff 52%, #eef5ff 100%)",
                }}
                className="teconz-svc-card scroll-mt-28 rounded-[26px] border border-white/95 p-5 text-[#020c20] shadow-[0_22px_50px_-24px_rgba(16,56,142,0.24),inset_0_1.5px_1.5px_rgba(255,255,255,0.95)] sm:scroll-mt-32 sm:rounded-[30px] sm:p-8 lg:p-10"
              >
                <div className="grid grid-cols-1 items-center gap-7 sm:gap-8 lg:grid-cols-12 lg:gap-10">
                  <div className="order-2 lg:order-1 lg:col-span-7">
                    <div className="inline-flex items-center gap-2 rounded-full border border-white/90 bg-white/75 px-3.5 py-1.5 text-[12px] font-semibold tracking-[0.06em] text-[#0049e1] shadow-sm">
                      <Icon className="h-3.5 w-3.5 text-[#0655FF]" strokeWidth={2} />
                      <span>{pillar.badge}</span>
                    </div>

                    <h2 className="mt-4 text-[24px] font-bold leading-[1.12] tracking-[-0.035em] text-[#020c20] sm:text-[34px]">
                      {pillar.title}
                    </h2>
                    <p className="mt-2 text-[15.5px] font-medium text-[#0655FF]">
                      {pillar.tagline}
                    </p>
                    <p className="mt-3 max-w-[60ch] text-[15.5px] leading-[1.6] text-[#35445c]">
                      {pillar.description}
                    </p>

                    <ul className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {pillar.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-[14px] font-medium text-[#0c1d3a]"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#0655FF]"
                            strokeWidth={2}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-7 flex flex-wrap items-center">
                      <Link
                        href="/contact"
                        className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#0655FF] px-5 py-2.5 text-[13.5px] font-semibold text-[#FFFFFF] shadow-[0_12px_24px_-8px_rgba(6,85,255,0.48)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1a66ff] hover:shadow-[0_14px_28px_-6px_rgba(6,85,255,0.6)] sm:min-h-0 sm:w-auto"
                      >
                        <span>Discuss Scope</span>
                        <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
                      </Link>
                    </div>
                  </div>

                  <div className="order-1 lg:order-2 lg:col-span-5">
                    <ServiceImageStage src={pillar.image} alt={pillar.imageAlt} />
                  </div>
                </div>
              </article>
            )
          })}
        </section>

        {/* How We Ship: 3 Deep Navy Execution Process Cards */}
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
              className="inline-flex items-center gap-2 text-[14.5px] font-semibold text-[#0655FF] hover:underline"
            >
              <span>Book a discovery note</span>
              <ArrowRight className="h-4 w-4" strokeWidth={2} />
            </Link>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-3">
            {PROCESS_STEPS.map((item, idx) => {
              const Icon = item.icon
              return (
                <div
                  key={item.step}
                  data-svc-reveal="process"
                  style={{
                    transitionDelay: `${idx * 110}ms`,
                    background:
                      "linear-gradient(150deg, #c8e1ff 0%, #deecff 55%, #eff6ff 100%)",
                  }}
                  className="teconz-svc-card rounded-[24px] border border-white/95 p-6 text-[#020c20] shadow-[0_18px_40px_-22px_rgba(16,56,142,0.22),inset_0_1.5px_1.5px_rgba(255,255,255,0.95)]"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[12px] font-semibold tracking-[0.08em] text-[#0655FF]">
                      {item.step}
                    </span>
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/90 bg-white/80 text-[#0655FF] shadow-sm">
                      <Icon className="h-4 w-4" strokeWidth={1.9} />
                    </div>
                  </div>
                  <h3 className="mt-4 text-[19px] font-bold tracking-[-0.025em] text-[#020c20]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-[1.55] text-[#35445c]">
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
        [data-svc-reveal] {
          opacity: 0;
          transform: translate3d(0, 22px, 0);
          transition:
            opacity 0.55s cubic-bezier(0.22, 1, 0.36, 1),
            transform 0.55s cubic-bezier(0.22, 1, 0.36, 1),
            border-color 0.3s ease,
            box-shadow 0.3s ease;
        }
        [data-svc-reveal][data-visible="true"] {
          opacity: 1;
          transform: translate3d(0, 0, 0);
        }
        .teconz-svc-card:hover {
          border-color: rgba(6, 85, 255, 0.32);
          box-shadow:
            0 26px 54px -22px rgba(6, 85, 255, 0.22),
            0 0 0 1px rgba(147, 197, 253, 0.45),
            inset 0 1.5px 1.5px rgba(255, 255, 255, 1);
        }
        .teconz-svc-parallax {
          transform:
            perspective(920px)
            rotateX(calc(var(--svc-py, 0) * -3deg))
            rotateY(calc(var(--svc-px, 0) * 3.5deg))
            translate3d(calc(var(--svc-px, 0) * -4px), calc(var(--svc-py, 0) * -4px), 0);
          transition: transform 0.32s cubic-bezier(0.22, 1, 0.36, 1);
          will-change: transform;
        }
        @media (prefers-reduced-motion: reduce) {
          [data-svc-reveal] {
            opacity: 1 !important;
            transform: none !important;
            transition: none !important;
          }
          .teconz-svc-parallax {
            transform: none !important;
            transition: none !important;
          }
          .teconz-svc-imgframe img {
            transition: none !important;
            transform: none !important;
          }
        }
      `}</style>
    </div>
  )
}
