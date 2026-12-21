"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Compass,
  Globe,
  Layers,
  Maximize2,
  Rocket,
  TrendingUp,
  Workflow,
  X,
} from "lucide-react"
import { TeconzFooter } from "@/components/layout/Footer/Footer"
import {
  parseServiceSlug,
  PROCESS_STEPS,
  SERVICE_PILLARS,
  type ProcessIconKey,
  type ServiceIconKey,
  type ServicePillarData,
  type ServiceShowcase,
  type ServiceSlug,
} from "@/data/services/services"
import { getServicesByPillar } from "@/data/services/serviceDetails"
import type { ServiceIndex } from "./motion/services-motion"
import { useServiceMotion } from "./motion/useServiceMotion"
import "./motion/services-motion.css"
import type { GoalIndex } from "./motion/ServicesMore"
import { SelectedWork, ServiceQuestions, ProjectBrief } from "./motion/ServicesMore"
import "./motion/ServicesMore.css"

const SELECTED_WORK_IMAGES = [
  "/portfolio/web-commerce/projects/present-panic-desktop.webp",
  "/portfolio/performance-marketing/projects/liftaxo.webp",
  "/portfolio/web-commerce/projects/voltabeam-desktop.webp",
] as const

const CONTACT_HREFS = [
  "/contact?service=web-commerce",
  "/contact?service=marketing-creative",
  "/contact?service=software-ai",
] as const

const SERVICE_ICONS: Record<
  ServiceIconKey,
  React.ComponentType<{ className?: string; strokeWidth?: number }>
> = {
  globe: Globe,
  trendingUp: TrendingUp,
  workflow: Workflow,
}

const PROCESS_ICONS: Record<
  ProcessIconKey,
  React.ComponentType<{ className?: string; strokeWidth?: number }>
> = {
  compass: Compass,
  layers: Layers,
  rocket: Rocket,
}

const DEFAULT_SERVICE_ID: ServiceSlug = "web-commerce"

const emptySubscribe = () => () => { }

function subscribeServiceRoute(callback: () => void) {
  window.addEventListener("hashchange", callback)
  window.addEventListener("popstate", callback)
  window.addEventListener("teconz-service-hash", callback)
  return () => {
    window.removeEventListener("hashchange", callback)
    window.removeEventListener("popstate", callback)
    window.removeEventListener("teconz-service-hash", callback)
  }
}

function getServiceRouteSnapshot(): ServiceSlug {
  return parseServiceSlug(window.location.hash.replace(/^#/, "")) || DEFAULT_SERVICE_ID
}

function getServiceRouteServerSnapshot(): ServiceSlug {
  return DEFAULT_SERVICE_ID
}

function getShowcasePriority(index: number) {
  return index === 0
}

export function TeconzServices() {
  const enhanced = React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  )
  const activeId = React.useSyncExternalStore(
    subscribeServiceRoute,
    getServiceRouteSnapshot,
    getServiceRouteServerSnapshot
  )
  const [previewItem, setPreviewItem] = React.useState<ServiceShowcase | null>(null)

  const rootRef = React.useRef<HTMLDivElement | null>(null)
  const tabRefs = React.useRef<Record<string, HTMLAnchorElement | null>>({})
  const dialogCardRef = React.useRef<HTMLDivElement | null>(null)
  const previewCloseRef = React.useRef<HTMLButtonElement | null>(null)
  const previewTriggerRef = React.useRef<HTMLElement | null>(null)

  const index: ServiceIndex =
    activeId === "web-commerce"
      ? 0
      : activeId === "marketing-creative"
        ? 1
        : 2
  const replay = useServiceMotion(rootRef, index)

  // Accessible dialog entrance motion, keyboard handling & scroll lock.
  React.useEffect(() => {
    if (!previewItem) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    previewCloseRef.current?.focus()

    const dialogCard = dialogCardRef.current
    if (
      dialogCard &&
      typeof dialogCard.animate === "function" &&
      !window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      dialogCard.getAnimations().forEach((anim) => anim.cancel())
      dialogCard.animate(
        [
          { opacity: 0, transform: "scale(0.96)" },
          { opacity: 1, transform: "scale(1)" },
        ],
        {
          duration: 300,
          easing: "cubic-bezier(0.2, 0.8, 0.2, 1)",
          fill: "both",
        }
      )
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setPreviewItem(null)
        requestAnimationFrame(() => {
          previewTriggerRef.current?.focus()
        })
      }
    }

    window.addEventListener("keydown", onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener("keydown", onKeyDown)
    }
  }, [previewItem])

  const selectService = React.useCallback((nextId: ServiceSlug) => {
    if (typeof window === "undefined") return
    const targetHash = `#${nextId}`
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, "", targetHash)
      window.dispatchEvent(new Event("teconz-service-hash"))
    }
  }, [])

  const selectGoal = React.useCallback(
    (goal: GoalIndex) => {
      const pillar = SERVICE_PILLARS[goal]
      if (pillar) selectService(pillar.id)
    },
    [selectService]
  )

  const activateTab = React.useCallback(
    (tabIndex: number) => {
      if (tabIndex === index) {
        replay()
        return
      }
      selectService(SERVICE_PILLARS[tabIndex].id)
    },
    [index, replay, selectService]
  )

  const handleSelectorKeyDown = (
    tabIndex: number,
    event: React.KeyboardEvent<HTMLAnchorElement>
  ) => {
    if (!enhanced) return

    if (event.key === " " || event.key === "Enter") {
      event.preventDefault()
      activateTab(tabIndex)
      return
    }

    const keys = ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"]
    if (!keys.includes(event.key)) return

    event.preventDefault()
    const total = SERVICE_PILLARS.length
    const nextIndex =
      event.key === "Home"
        ? 0
        : event.key === "End"
          ? total - 1
          : event.key === "ArrowLeft" || event.key === "ArrowUp"
            ? (tabIndex + total - 1) % total
            : (tabIndex + 1) % total

    const nextId = SERVICE_PILLARS[nextIndex].id
    tabRefs.current[nextId]?.focus()
    selectService(nextId)
  }

  const openPreview = (
    showcase: ServiceShowcase,
    triggerEl: HTMLElement | null
  ) => {
    previewTriggerRef.current = triggerEl
    setPreviewItem(showcase)
  }

  const closePreview = () => {
    setPreviewItem(null)
    requestAnimationFrame(() => {
      previewTriggerRef.current?.focus()
    })
  }

  const renderShowcase = (pillar: ServicePillarData, idx: number) => {
    const { showcase } = pillar
    const isPriority = getShowcasePriority(idx)

    return (
      <figure
        data-preview=""
        className="rounded-[20px] border border-[#dce8fb] bg-[#edf4ff] p-3 sm:rounded-[22px] sm:p-4"
      >
        {showcase.presentation === "browser" ? (
          <div className="overflow-hidden rounded-[14px] border border-[#d6e4fa] bg-white shadow-[0_14px_30px_-20px_rgba(10,36,92,0.3)]">
            <div className="relative flex items-center gap-2 border-b border-[#e8effb] bg-[#f8fbff] px-3 py-2">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2 w-2 rounded-full bg-[#cbd9f1]" />
                <span className="h-2 w-2 rounded-full bg-[#cbd9f1]" />
                <span className="h-2 w-2 rounded-full bg-[#cbd9f1]" />
              </div>
              <div className="mx-auto rounded-full bg-[#eef4ff] px-3 py-0.5 text-[11px] font-medium text-[#526585]">
                {showcase.browserUrl}
              </div>
              <button
                type="button"
                data-zoom=""
                onClick={(event) => openPreview(showcase, event.currentTarget)}
                aria-label={`View full size ${showcase.name} ${showcase.caption}`}
                className="relative inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#dce8fb] bg-white text-[#0755ff] shadow-xs transition-transform duration-200 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0755ff] before:absolute before:-inset-2 before:content-['']"
              >
                <Maximize2 className="h-3.5 w-3.5" strokeWidth={2} />
              </button>
            </div>
            <div data-art="" className="relative aspect-[16/10] w-full overflow-hidden bg-white">
              <Image
                src={showcase.image}
                alt={showcase.imageAlt}
                width={showcase.imageWidth}
                height={showcase.imageHeight}
                sizes="(max-width: 1023px) calc(100vw - 64px), 540px"
                priority={isPriority}
                loading="eager"
                decoding="sync"
                unoptimized
                className="block h-full w-full object-cover"
              />
            </div>
          </div>
        ) : showcase.presentation === "creative" ? (
          <div className="relative overflow-hidden rounded-[14px] border border-[#d6e4fa] bg-white p-2 shadow-[0_14px_30px_-20px_rgba(10,36,92,0.26)]">
            <div className="relative mx-auto flex aspect-[4/3] max-h-[300px] w-full items-center justify-center overflow-hidden rounded-[10px] bg-[#f7faff]">
              <div
                data-art=""
                className="relative aspect-square w-[75%] max-w-[300px] overflow-hidden rounded-[8px]"
              >
                <Image
                  src={showcase.image}
                  alt={showcase.imageAlt}
                  width={showcase.imageWidth}
                  height={showcase.imageHeight}
                  sizes="(max-width: 1023px) calc(100vw - 64px), 540px"
                  loading="eager"
                  decoding="sync"
                  unoptimized
                  className="block h-full w-full object-contain"
                />
              </div>
            </div>
            <button
              type="button"
              data-zoom=""
              onClick={(event) => openPreview(showcase, event.currentTarget)}
              aria-label={`View full size ${showcase.name} ${showcase.caption}`}
              className="absolute right-3.5 top-3.5 inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#dce8fb] bg-white/95 text-[#0755ff] shadow-sm transition-transform duration-200 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0755ff] before:absolute before:-inset-1.5 before:content-['']"
            >
              <Maximize2 className="h-3.5 w-3.5" strokeWidth={2} />
            </button>
          </div>
        ) : (
          <div className="relative overflow-hidden rounded-[14px] border border-[#d6e4fa] bg-white p-2 shadow-[0_14px_30px_-20px_rgba(10,36,92,0.26)]">
            <div data-art="" className="relative aspect-[16/9] w-full overflow-hidden rounded-[10px] bg-[#f8fbff]">
              <Image
                src={showcase.image}
                alt={showcase.imageAlt}
                width={showcase.imageWidth}
                height={showcase.imageHeight}
                sizes="(max-width: 1023px) calc(100vw - 64px), 540px"
                loading="eager"
                decoding="sync"
                unoptimized
                className="block h-full w-full object-cover"
              />
            </div>
            <button
              type="button"
              data-zoom=""
              onClick={(event) => openPreview(showcase, event.currentTarget)}
              aria-label={`Open full-size ${showcase.name} workflow example diagram`}
              className="absolute right-3.5 top-3.5 inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#dce8fb] bg-white/95 text-[#0755ff] shadow-sm transition-transform duration-200 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0755ff] before:absolute before:-inset-1.5 before:content-['']"
            >
              <Maximize2 className="h-3.5 w-3.5" strokeWidth={2} />
            </button>
          </div>
        )}

        <figcaption className="mt-3 flex items-center justify-between gap-3 px-1">
          <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
            <span className="text-[14.5px] font-bold tracking-[-0.02em] text-[#020c20]">
              {showcase.name}
            </span>
            <span className="text-[13px] font-medium text-[#526585]">
              {showcase.caption}
            </span>
          </div>

          {showcase.href ? (
            <a
              data-project-link=""
              href={showcase.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[36px] shrink-0 items-center gap-1 rounded-lg px-2 py-1 text-[13.5px] font-semibold text-[#0655FF] transition-colors hover:text-[#003ecc] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0755ff]"
            >
              <span>{showcase.actionLabel}</span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.2} />
            </a>
          ) : (
            <button
              data-project-link=""
              type="button"
              onClick={(event) => openPreview(showcase, event.currentTarget)}
              className="inline-flex min-h-[36px] shrink-0 items-center gap-1 rounded-lg px-2 py-1 text-[13.5px] font-semibold text-[#0655FF] transition-colors hover:text-[#003ecc] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0755ff]"
            >
              <span>{showcase.actionLabel}</span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.2} />
            </button>
          )}
        </figcaption>
      </figure>
    )
  }

  return (
    <div
      ref={rootRef}
      data-tc-services=""
      data-svc-root=""
      data-enhanced={enhanced ? "true" : undefined}
      className="relative flex w-full flex-1 flex-col overflow-x-hidden bg-[#dce9fa] text-[#020c20] antialiased"
      style={{
        fontFamily: '"Teconz Inter", var(--font-sans), Inter, Arial, sans-serif',
      }}
    >
      <noscript>
        <style>{`.teconz-svc-panel[data-active="false"]{display:block!important}.teconz-svc-panel+.teconz-svc-panel{margin-top:2rem;border-top:1px solid #dce8fb;padding-top:2rem}`}</style>
      </noscript>

      {/* Ambient sky-blue radial glow matching root theme */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 74% 48% at 50% 8%, rgba(255, 255, 255, 0.56) 0%, rgba(220, 233, 250, 0.16) 56%, rgba(220, 233, 250, 0) 80%), radial-gradient(circle at 18% 24%, rgba(164, 202, 255, 0.42) 0%, rgba(220, 233, 250, 0) 58%)",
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

      <main className="relative z-10 mx-auto w-full flex-1 px-4 pb-12 pt-[86px] sm:px-8 sm:pb-16 sm:pt-[118px] min-[840px]:max-w-[min(90%,1090px)] min-[840px]:px-0 min-[840px]:pb-20 lg:pt-[132px]">
        {/* First Screen: Centered H1 + 3-Option Service Selector */}
        <section className="text-center" aria-labelledby="services-page-heading">
          <h1
            id="services-page-heading"
            data-question=""
            className="mx-auto max-w-[15ch] text-[28px] font-bold leading-[1.06] tracking-[-0.04em] text-[#020c20] sm:max-w-none sm:text-[46px] lg:text-[56px]"
          >
            What do you want to{" "}
            <span data-accent="" className="text-[#0755ff]">achieve?</span>
          </h1>

          {/* Soft White Tray Selector */}
          <div className="mt-4 flex justify-center sm:mt-6">
            <div
              role="tablist"
              aria-label="Choose a service goal"
              className="grid w-full grid-cols-3 gap-1 rounded-[18px] border border-white/95 bg-white/80 p-1.5 shadow-[0_14px_34px_-18px_rgba(16,56,142,0.24),inset_0_1px_1px_rgba(255,255,255,0.98)] backdrop-blur-md [--tc-tab-fill:linear-gradient(135deg,#0761ff_0%,#0650eb_100%)] [--tc-tab-radius:13px] sm:inline-grid sm:w-auto sm:gap-1.5 sm:rounded-[20px] sm:p-1.5 sm:[--tc-tab-radius:14px]"
            >
              <span data-slider="" aria-hidden="true" />
              {SERVICE_PILLARS.map((pillar, tabIndex) => {
                const Icon = SERVICE_ICONS[pillar.iconKey]
                const isActive = pillar.id === activeId

                return (
                  <a
                    key={pillar.id}
                    ref={(el) => {
                      tabRefs.current[pillar.id] = el
                    }}
                    id={`tab-${pillar.id}`}
                    href={`#${pillar.id}`}
                    role="tab"
                    aria-selected={isActive}
                    aria-controls={pillar.id}
                    tabIndex={isActive ? 0 : -1}
                    onClick={(event) => {
                      if (!enhanced) return
                      event.preventDefault()
                      activateTab(tabIndex)
                    }}
                    onKeyDown={(event) => handleSelectorKeyDown(tabIndex, event)}
                    className={[
                      "flex min-h-[52px] flex-col items-center justify-center gap-1 rounded-[13px] px-2 py-2 text-center text-[12px] font-semibold tracking-[-0.015em] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0755ff] focus-visible:ring-offset-2 sm:min-h-[46px] sm:flex-row sm:gap-2 sm:rounded-[14px] sm:px-5 sm:py-2.5 sm:text-[14.5px]",
                      isActive
                        ? "bg-[linear-gradient(135deg,#0761ff_0%,#0650eb_100%)] text-white shadow-[0_10px_22px_-10px_rgba(6,85,255,0.65)]"
                        : "text-[#162744] hover:bg-[#eef4ff] hover:text-[#0755ff]",
                    ].join(" ")}
                  >
                    <Icon
                      className="h-4 w-4 shrink-0 sm:h-[17px] sm:w-[17px]"
                      strokeWidth={2}
                    />
                    <span className="hidden whitespace-nowrap sm:inline">
                      {pillar.desktopLabel}
                    </span>
                    <span className="leading-[1.15] sm:hidden">
                      {pillar.mobileLabel}
                    </span>
                  </a>
                )
              })}
            </div>
          </div>
        </section>

        {/* Active Service Panel (all 3 semantic sections present for SSR/no-JS) */}
        <div
          data-stage=""
          className="mt-4 scroll-mt-24 rounded-[28px] border border-[#d6e5fa] bg-white/95 p-4 text-left shadow-[0_24px_56px_-26px_rgba(16,56,142,0.2),inset_0_1px_1px_rgba(255,255,255,1)] sm:mt-7 sm:scroll-mt-32 sm:rounded-[30px] sm:p-8 lg:p-10"
        >
          {SERVICE_PILLARS.map((pillar, idx) => {
            const isActive = pillar.id === activeId
            return (
              <section
                key={pillar.id}
                id={pillar.id}
                role="tabpanel"
                aria-labelledby={`tab-${pillar.id}`}
                hidden={enhanced ? !isActive : undefined}
                data-svc-panel="true"
                data-active={isActive ? "true" : "false"}
                className="teconz-svc-panel scroll-mt-24 sm:scroll-mt-32"
              >
                <div className="grid grid-cols-1 items-center gap-5 sm:gap-7 lg:grid-cols-[44fr_56fr] lg:gap-10">
                  {/* Left: Text, Deliverables & Primary Action */}
                  <div>
                    <p
                      data-piece=""
                      className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0049e1] sm:text-[12px]"
                    >
                      {pillar.badge}
                    </p>
                    <h2
                      data-piece=""
                      className="mt-2 text-[22px] font-bold leading-[1.12] tracking-[-0.035em] text-[#020c20] sm:mt-3 sm:text-[34px] lg:text-[38px]"
                    >
                      {pillar.headline}
                    </h2>
                    <p
                      data-piece=""
                      className="mt-2 text-[14px] leading-[1.52] text-[#3f506b] sm:mt-3.5 sm:text-[16px] sm:leading-[1.6]"
                    >
                      {pillar.description}
                    </p>

                    <ul className="mt-3.5 space-y-2 sm:mt-5 sm:space-y-2.5">
                      {pillar.deliverables.map((item, itemIdx) => {
                        const pillarServices = getServicesByPillar(pillar.id)
                        const detailRoute = pillarServices[itemIdx]
                        return (
                          <li
                            key={item}
                            data-piece=""
                            className="flex items-start gap-2.5 text-[13.5px] font-medium leading-[1.4] text-[#0e203f] sm:text-[15px]"
                          >
                            <span
                              data-check=""
                              aria-hidden="true"
                              className="mt-0.5 flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-[#e6f0ff] text-[#0755ff]"
                            >
                              <Check className="h-3 w-3" strokeWidth={2.5} />
                            </span>
                            {detailRoute ? (
                              <Link
                                href={`/services/${detailRoute.slug}`}
                                className="underline decoration-[#0755ff]/30 underline-offset-4 transition-colors hover:text-[#0755ff] hover:decoration-[#0755ff]"
                              >
                                {item}
                              </Link>
                            ) : (
                              <span>{item}</span>
                            )}
                          </li>
                        )
                      })}
                    </ul>

                    <div className="mt-4 sm:mt-7">
                      <Link
                        data-piece=""
                        data-cta=""
                        href={`/contact?service=${pillar.id}`}
                        className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#0655FF] px-6 py-2.5 text-[14.5px] font-semibold text-white shadow-[0_12px_26px_-8px_rgba(6,85,255,0.52)] transition-colors duration-200 hover:bg-[#1967ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0755ff] focus-visible:ring-offset-2 sm:w-auto"
                      >
                        <span>{pillar.ctaLabel}</span>
                        <ArrowRight className="h-4 w-4" strokeWidth={2.1} />
                      </Link>
                    </div>
                  </div>

                  {/* Right: Portfolio Example */}
                  <div className="min-w-0">
                    {renderShowcase(pillar, idx)}
                  </div>
                </div>
              </section>
            )
          })}
        </div>

        {/* Selected Project Carousel */}
        <SelectedWork images={SELECTED_WORK_IMAGES} workHref="/work" />

        {/* Compact Three-Step "How we work" Section */}
        <section
          aria-labelledby="how-we-work-heading"
          className="mt-[44px] sm:mt-[clamp(48px,6.4vw,80px)]"
        >
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0049e1]">
                How we work
              </p>
              <h2
                id="how-we-work-heading"
                className="mt-1.5 text-[22px] font-bold tracking-[-0.03em] text-[#020c20] sm:text-[28px]"
              >
                Scope, review, and launch.
              </h2>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3.5 sm:mt-5 md:grid-cols-3 md:gap-4">
            {PROCESS_STEPS.map((item) => {
              const Icon = PROCESS_ICONS[item.iconKey]
              return (
                <div
                  key={item.step}
                  data-step=""
                  className="rounded-[20px] border border-white/95 bg-white/80 p-4 shadow-[0_14px_34px_-22px_rgba(16,56,142,0.22),inset_0_1px_1px_rgba(255,255,255,0.96)] backdrop-blur-md sm:p-5"
                >
                  <span data-rule="" aria-hidden="true" />
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11.5px] font-semibold tracking-[0.08em] text-[#0755ff]">
                      {item.step}
                    </span>
                    <span
                      data-step-icon=""
                      aria-hidden="true"
                      className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#dce8fb] bg-[#eef5ff] text-[#0755ff]"
                    >
                      <Icon className="h-4 w-4" strokeWidth={1.9} />
                    </span>
                  </div>
                  <h3 className="mt-3 text-[17px] font-bold tracking-[-0.02em] text-[#020c20]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-[1.52] text-[#41526e] sm:text-[14px]">
                    {item.detail}
                  </p>
                </div>
              )
            })}
          </div>
        </section>

        <ServiceQuestions email="contact@teconz.com" />

        <ProjectBrief
          active={index}
          onChange={selectGoal}
          contactHrefs={CONTACT_HREFS}
        />
      </main>

      <TeconzFooter prefetchHome={false} />

      {/* Accessible Full-Asset Dialog for Project Visual Preview */}
      {previewItem ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-preview-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#020c20]/65 p-4 backdrop-blur-sm"
          onClick={(event) => {
            if (event.target === event.currentTarget) closePreview()
          }}
        >
          <div
            ref={dialogCardRef}
            className="relative max-h-[90dvh] w-full max-w-[820px] overflow-y-auto rounded-[24px] border border-white/90 bg-[#f6faff] p-4 text-[#020c20] shadow-[0_28px_70px_-16px_rgba(2,12,32,0.5)] sm:p-6"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#0755ff]">
                  {previewItem.caption}
                </p>
                <h2
                  id="service-preview-title"
                  className="mt-1 text-[20px] font-bold tracking-[-0.025em] text-[#020c20] sm:text-[24px]"
                >
                  {previewItem.name}
                </h2>
              </div>
              <button
                ref={previewCloseRef}
                type="button"
                onClick={closePreview}
                aria-label="Close preview"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#d4e3fa] bg-white text-[#020c20] transition-colors hover:bg-[#eef4ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0755ff]"
              >
                <X className="h-4 w-4" strokeWidth={2.2} />
              </button>
            </div>

            <div className="mt-4 overflow-hidden rounded-[16px] border border-[#dce8fb] bg-white p-2 sm:p-3">
              <Image
                src={previewItem.image}
                alt={previewItem.imageAlt}
                width={previewItem.imageWidth}
                height={previewItem.imageHeight}
                sizes="(max-width: 860px) calc(100vw - 48px), 760px"
                unoptimized
                className="mx-auto max-h-[62dvh] w-auto max-w-full object-contain"
              />
            </div>

            <p className="mt-3.5 text-[14px] leading-[1.55] text-[#41526e]">
              {previewItem.modalSummary}
            </p>
          </div>
        </div>
      ) : null}

      <style>{`
        @media (scripting: enabled) {
          [data-svc-root]:not([data-enhanced="true"]) .teconz-svc-panel[data-active="false"]:not(:target) {
            display: none;
          }
          [data-svc-root][data-enhanced="true"] .teconz-svc-panel[data-active="false"] {
            display: none;
          }
        }
        @media (scripting: none) {
          .teconz-svc-panel {
            display: block;
          }
          .teconz-svc-panel + .teconz-svc-panel {
            margin-top: 2rem;
            border-top: 1px solid #dce8fb;
            padding-top: 2rem;
          }
        }
      `}</style>
    </div>
  )
}
