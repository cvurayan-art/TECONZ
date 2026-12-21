"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowRight, ArrowUpRight, CheckCircle2, Sparkles, X, ZoomIn } from "lucide-react"
import GlassFolder, { type FolderFile } from "@/components/work/FolderCards/GlassFolderCards"
import ProjectViewer, { type WorkFile } from "./ProjectViewer"
import "./ProjectViewer.css"
import { TeconzFooter } from "@/components/layout/Footer/Footer"
import { type BrandSystemProject } from "@/data/portfolio/brand-systems"
import { WORK_CATEGORIES, WORK_PROJECTS } from "@/data/portfolio"
import { CASE_STUDIES } from "@/data/portfolio/caseStudies"
import type {
  AutomationProject,
  CampaignStrategyCard,
  SeoProject,
  WorkCategory,
  WorkProject,
} from "@/types/portfolio"

const CATEGORIES = WORK_CATEGORIES

export function TeconzWork() {
  const router = useRouter()
  const [activeCategory, setActiveCategory] = React.useState<WorkCategory>("All")
  const [expandedFolderId, setExpandedFolderId] = React.useState<string | null>(null)
  const [viewer, setViewer] = React.useState<{
    id: string
    title: string
    projects: WorkFile[]
    index: number
    trigger: HTMLElement | null
  } | null>(null)
  const [activeStrategy, setActiveStrategy] = React.useState<CampaignStrategyCard | null>(null)
  const [enlargedStrategyAnalytics, setEnlargedStrategyAnalytics] =
    React.useState<CampaignStrategyCard | null>(null)
  const [folderWidth, setFolderWidth] = React.useState(320)
  const folderWrapRefs = React.useRef<Record<string, HTMLDivElement | null>>({})
  const pendingOpenRef = React.useRef<{
    id: string
    index: number
    trigger: HTMLElement | null
    token: number
  } | null>(null)
  const openTokenRef = React.useRef(0)
  const fallbackTimerRef = React.useRef<number | null>(null)
  const selectedBannerRef = React.useRef<HTMLDivElement>(null)
  const modalCloseButtonRef = React.useRef<HTMLButtonElement>(null)
  const modalDialogRef = React.useRef<HTMLDivElement>(null)
  const strategyTriggerRef = React.useRef<HTMLElement | null>(null)
  const [activeSeo, setActiveSeo] = React.useState<SeoProject | null>(null)
  const [enlargedSeoImage, setEnlargedSeoImage] = React.useState<SeoProject | null>(null)
  const [activeAutomation, setActiveAutomation] =
    React.useState<AutomationProject | null>(null)
  const [enlargedAutomationImage, setEnlargedAutomationImage] =
    React.useState<AutomationProject | null>(null)
  const [activeBrand, setActiveBrand] = React.useState<BrandSystemProject | null>(null)

  React.useEffect(() => {
    const updateWidth = () => {
      const vw = window.innerWidth
      setFolderWidth(vw < 380 ? Math.max(264, Math.min(320, vw - 40)) : 320)
    }
    updateWidth()
    window.addEventListener("resize", updateWidth)
    return () => window.removeEventListener("resize", updateWidth)
  }, [])
  const [selectedFile, setSelectedFile] = React.useState<{
    folder: string
    summary: string
    file: FolderFile
  } | null>(null)

  const filteredProjects =
    activeCategory === "All"
      ? WORK_PROJECTS
      : WORK_PROJECTS.filter((project) => project.category === activeCategory)

  const visibleStrategy = activeStrategy
  const visibleStrategyLightbox = enlargedStrategyAnalytics
  const visibleSeo = activeSeo
  const visibleSeoLightbox = enlargedSeoImage
  const visibleAutomation = activeAutomation
  const visibleAutomationLightbox = enlargedAutomationImage
  const visibleBrand = activeBrand

  const buildWorkFiles = React.useCallback(
    (project: WorkProject, triggerEl: HTMLElement | null): WorkFile[] => {
      if (project.liveProjects?.length) {
        return project.liveProjects.map((item) => ({
          title: item.name,
          category: item.category,
          image: item.desktopImage,
          alt: `${item.name} live website preview`,
          description: item.description,
          url: item.url,
          actionLabel: "Visit Live Project",
        }))
      }
      if (project.campaignProjects?.length) {
        return project.campaignProjects.map((item) => ({
          title: item.title,
          category: item.category,
          image: item.image,
          alt: item.alt,
          description: item.summary,
          actionLabel: "View strategy",
          action: () => {
            strategyTriggerRef.current = triggerEl
            setActiveStrategy(item)
          },
        }))
      }
      if (project.seoProjects?.length) {
        return project.seoProjects.map((item) => ({
          title: item.title,
          category: `${item.category} · ${item.subtitle}`,
          image: item.image,
          alt: item.alt,
          description: item.description,
          actionLabel: "View Project",
          action: () => {
            strategyTriggerRef.current = triggerEl
            setActiveSeo(item)
          },
        }))
      }
      if (project.automationProjects?.length) {
        return project.automationProjects.map((item) => ({
          title: item.title,
          category: item.category,
          image: item.image,
          alt: item.alt,
          description: item.description,
          actionLabel: "View Project",
          action: () => {
            strategyTriggerRef.current = triggerEl
            setActiveAutomation(item)
          },
        }))
      }
      if (project.brandProjects?.length) {
        return project.brandProjects.map((item) => ({
          title: item.title,
          category: item.category,
          image: item.thumbnail,
          alt: item.title,
          description: item.description,
          actionLabel: "View Project",
          action: () => {
            strategyTriggerRef.current = triggerEl
            setActiveBrand(item)
          },
        }))
      }
      return []
    },
    [],
  )

  const cancelPendingOpen = React.useCallback(() => {
    openTokenRef.current += 1
    pendingOpenRef.current = null
    if (fallbackTimerRef.current !== null) {
      window.clearTimeout(fallbackTimerRef.current)
      fallbackTimerRef.current = null
    }
  }, [])

  const closeWorkViewer = React.useCallback(() => {
    cancelPendingOpen()
    setViewer(null)
    setExpandedFolderId(null)
  }, [cancelPendingOpen])

  React.useEffect(() => () => cancelPendingOpen(), [cancelPendingOpen])

  const closeBrandModal = React.useCallback(() => {
    setActiveBrand(null)
    const trigger = strategyTriggerRef.current
    if (trigger) {
      window.requestAnimationFrame(() => {
        trigger.focus({ preventScroll: true })
      })
    }
  }, [])

  React.useEffect(() => {
    if (!visibleBrand) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    if (modalDialogRef.current) modalDialogRef.current.scrollTop = 0
    const focusTimer = window.requestAnimationFrame(() => {
      modalCloseButtonRef.current?.focus({ preventScroll: true })
    })
    const onModalKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault()
        event.stopImmediatePropagation()
        closeBrandModal()
      }
    }
    window.addEventListener("keydown", onModalKeyDown, true)
    return () => {
      window.cancelAnimationFrame(focusTimer)
      window.removeEventListener("keydown", onModalKeyDown, true)
      document.body.style.overflow = prevOverflow
    }
  }, [visibleBrand, closeBrandModal])

  const closeSeoModal = React.useCallback(() => {
    setEnlargedSeoImage(null)
    setActiveSeo(null)
    const trigger = strategyTriggerRef.current
    if (trigger) {
      window.requestAnimationFrame(() => {
        trigger.focus({ preventScroll: true })
      })
    }
  }, [])

  React.useEffect(() => {
    if (!visibleSeo && !visibleSeoLightbox) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    if (modalDialogRef.current) modalDialogRef.current.scrollTop = 0
    const focusTimer = window.requestAnimationFrame(() => {
      modalCloseButtonRef.current?.focus({ preventScroll: true })
    })
    const onModalKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault()
        event.stopImmediatePropagation()
        if (visibleSeoLightbox) {
          setEnlargedSeoImage(null)
        } else {
          closeSeoModal()
        }
      }
    }
    window.addEventListener("keydown", onModalKeyDown, true)
    return () => {
      window.cancelAnimationFrame(focusTimer)
      window.removeEventListener("keydown", onModalKeyDown, true)
      document.body.style.overflow = prevOverflow
    }
  }, [visibleSeo, visibleSeoLightbox, closeSeoModal])

  const closeAutomationModal = React.useCallback(() => {
    setEnlargedAutomationImage(null)
    setActiveAutomation(null)
    const trigger = strategyTriggerRef.current
    if (trigger) {
      window.requestAnimationFrame(() => {
        trigger.focus({ preventScroll: true })
      })
    }
  }, [])

  React.useEffect(() => {
    if (!visibleAutomation && !visibleAutomationLightbox) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    if (modalDialogRef.current) modalDialogRef.current.scrollTop = 0
    const focusTimer = window.requestAnimationFrame(() => {
      modalCloseButtonRef.current?.focus({ preventScroll: true })
    })
    const onModalKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault()
        event.stopImmediatePropagation()
        if (visibleAutomationLightbox) {
          setEnlargedAutomationImage(null)
        } else {
          closeAutomationModal()
        }
      }
    }
    window.addEventListener("keydown", onModalKeyDown, true)
    return () => {
      window.cancelAnimationFrame(focusTimer)
      window.removeEventListener("keydown", onModalKeyDown, true)
      document.body.style.overflow = prevOverflow
    }
  }, [visibleAutomation, visibleAutomationLightbox, closeAutomationModal])

  const closeStrategyModal = React.useCallback(() => {
    setEnlargedStrategyAnalytics(null)
    setActiveStrategy(null)
    const trigger = strategyTriggerRef.current
    if (trigger) {
      window.requestAnimationFrame(() => {
        trigger.focus({ preventScroll: true })
      })
    }
  }, [])

  React.useEffect(() => {
    if (!visibleStrategy && !visibleStrategyLightbox) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    if (modalDialogRef.current) modalDialogRef.current.scrollTop = 0
    const focusTimer = window.requestAnimationFrame(() => {
      modalCloseButtonRef.current?.focus({ preventScroll: true })
    })
    const onModalKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault()
        event.stopImmediatePropagation()
        if (visibleStrategyLightbox) {
          setEnlargedStrategyAnalytics(null)
        } else {
          closeStrategyModal()
        }
      }
    }
    window.addEventListener("keydown", onModalKeyDown, true)
    return () => {
      window.cancelAnimationFrame(focusTimer)
      window.removeEventListener("keydown", onModalKeyDown, true)
      document.body.style.overflow = prevOverflow
    }
  }, [visibleStrategy, visibleStrategyLightbox, closeStrategyModal])

  React.useEffect(() => {
    if (!selectedFile) return
    const t = window.setTimeout(() => {
      selectedBannerRef.current?.scrollIntoView({ behavior: "smooth", block: "center" })
    }, 80)
    return () => window.clearTimeout(t)
  }, [selectedFile])

  React.useEffect(() => {
    const pending = pendingOpenRef.current
    if (!pending || pending.id !== expandedFolderId) return
    const project = WORK_PROJECTS.find((p) => p.id === pending.id)
    if (!project) return
    const wrap = folderWrapRefs.current[pending.id]
    let cancelled = false
    let rafId = 0

    const openNow = () => {
      if (cancelled || openTokenRef.current !== pending.token) return
      pendingOpenRef.current = null
      if (fallbackTimerRef.current !== null) {
        window.clearTimeout(fallbackTimerRef.current)
        fallbackTimerRef.current = null
      }
      const files = buildWorkFiles(project, pending.trigger)
      if (!files.length) return
      setViewer({
        id: project.id,
        title: project.label,
        projects: files,
        index: pending.index,
        trigger: pending.trigger,
      })
    }

    if (!wrap || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      rafId = window.requestAnimationFrame(openNow)
      return () => {
        cancelled = true
        window.cancelAnimationFrame(rafId)
      }
    }

    rafId = window.requestAnimationFrame(() => {
      if (cancelled || openTokenRef.current !== pending.token) return
      const sheets = Array.from(wrap.querySelectorAll<HTMLElement>(".gf-sheet"))
      if (!sheets.length) {
        openNow()
        return
      }

      let maxMs = 0
      for (const el of sheets) {
        const cs = window.getComputedStyle(el)
        const parseTimeList = (list: string) =>
          list.split(",").map((v) => {
            const trimmed = v.trim()
            const num = parseFloat(trimmed)
            if (Number.isNaN(num)) return 0
            return trimmed.endsWith("ms") ? num : num * 1000
          })
        const durs = parseTimeList(cs.transitionDuration)
        const delays = parseTimeList(cs.transitionDelay)
        const props = cs.transitionProperty.split(",").map((s) => s.trim())
        const tIdx = props.indexOf("transform")
        const idx = tIdx >= 0 ? tIdx : 0
        const total = (durs[idx] ?? durs[0] ?? 0) + (delays[idx] ?? delays[0] ?? 0)
        if (total > maxMs) maxMs = total
      }

      const allAnims = sheets.flatMap((el) =>
        typeof el.getAnimations === "function" ? el.getAnimations() : [],
      )
      const transformAnims = allAnims.filter((anim) => {
        const prop = (anim as Animation & { transitionProperty?: string }).transitionProperty
        return prop === undefined || prop === "transform"
      })
      const targetAnims = transformAnims.length ? transformAnims : allAnims

      if (!targetAnims.length || maxMs <= 0) {
        openNow()
        return
      }

      fallbackTimerRef.current = window.setTimeout(openNow, Math.ceil(maxMs) + 60)
      Promise.allSettled(targetAnims.map((a) => a.finished)).then(openNow)
    })

    return () => {
      cancelled = true
      window.cancelAnimationFrame(rafId)
      if (fallbackTimerRef.current !== null) {
        window.clearTimeout(fallbackTimerRef.current)
        fallbackTimerRef.current = null
      }
    }
  }, [expandedFolderId, buildWorkFiles])

  return (
    <div
      className="relative flex min-h-screen flex-col overflow-x-hidden bg-[#dce9fa] text-[#020c20] antialiased"
      style={{
        fontFamily: '"Teconz Inter", var(--font-sans), Inter, Arial, sans-serif',
      }}
    >
      {/* Ambient sky-blue radial glow matching the hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 72% 52% at 74% 16%, rgba(164, 202, 255, 0.48) 0%, rgba(220, 233, 250, 0.16) 52%, rgba(220, 233, 250, 0) 76%), radial-gradient(circle at 18% 28%, rgba(255, 255, 255, 0.42) 0%, rgba(220, 233, 250, 0) 58%)",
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

      {/* Main Work Content */}
      <main className="relative z-10 mx-auto w-full max-w-[1320px] flex-1 px-4 pb-16 pt-24 sm:px-8 sm:pb-20 sm:pt-28 lg:px-12 lg:pt-36">
        {/* Page Hero Intro */}
        <div className="flex flex-col items-start justify-between gap-6 sm:gap-8 lg:flex-row lg:items-end">
          <div className="max-w-[680px]">
            <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#0049e1]">
              Selected Work &amp; Case Archives
            </p>
            <h1 className="mt-3 text-[34px] font-bold leading-[1.03] tracking-[-0.045em] text-[#020c20] sm:mt-4 sm:text-[56px] lg:text-[64px]">
              Crafted systems.
              <br />
              <span className="text-[#0755ff]">Built by Teconz.</span>
            </h1>
            <p className="mt-4 max-w-[540px] text-[16px] leading-[1.54] tracking-[-0.02em] text-[#414c60] sm:mt-5 sm:text-[18px]">
              Explore interactive project folders across websites, creative
              campaigns, and AI software. Hover to tilt, click to open
              deliverables, or drop a new file in.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter work by discipline"
            className="flex flex-wrap items-center gap-2 rounded-[24px] border border-white/85 bg-white/45 p-1.5 shadow-[inset_0_1px_1px_rgba(255,255,255,0.9),0_12px_28px_-14px_rgba(20,64,150,0.2)] backdrop-blur-xl"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    closeWorkViewer()
                    setActiveStrategy(null)
                    setActiveSeo(null)
                    setEnlargedSeoImage(null)
                    setActiveAutomation(null)
                    setEnlargedAutomationImage(null)
                    setActiveBrand(null)
                    setActiveCategory(category)
                  }}
                  className={[
                    "min-h-[40px] cursor-pointer rounded-full px-3.5 py-2 text-[13px] font-medium transition-all duration-200 sm:min-h-0 sm:px-4 sm:text-[13.5px]",
                    isActive
                      ? "bg-white/90 text-[#0755ff] shadow-[0_6px_16px_-6px_rgba(7,85,255,0.28),inset_0_1px_0_rgba(255,255,255,1)]"
                      : "text-[#414c60] hover:bg-white/45 hover:text-[#020c20]",
                  ].join(" ")}
                >
                  {category}
                </button>
              )
            })}
          </div>
        </div>

        {/* Interactive Glass Folder Cards Grid */}
        <section
          aria-label="Project folders"
          className="mt-10 grid grid-cols-1 items-end justify-items-center gap-x-10 gap-y-10 sm:mt-12 sm:gap-y-12 md:grid-cols-2 xl:grid-cols-3"
        >
          {filteredProjects.map((project, index) => (
            <div
              key={project.id}
              ref={(el) => {
                folderWrapRefs.current[project.id] = el
              }}
              className="flex flex-col items-center text-center"
            >
              <GlassFolder
                className={`teconz-folder--${project.id}`}
                label={project.label}
                meta={project.meta}
                tone={project.tone}
                art={project.art}
                seed={project.seed}
                image={project.image}
                imagePosition={project.imagePosition}
                backStyle={project.backStyle}
                frontTint={project.frontTint}
                inkColor={project.inkColor}
                inkSoftColor={project.inkSoftColor}
                action={project.action}
                labelPlacement={project.labelPlacement}
                width={folderWidth}
                appearDelay={index * 110}
                files={project.files.map((file) => ({
                  name: file.name,
                  meta: file.meta,
                  art: file.art,
                  image: file.image,
                }))}
                open={
                  project.liveProjects ||
                    project.campaignProjects ||
                    project.seoProjects ||
                    project.automationProjects ||
                    project.brandProjects
                    ? expandedFolderId === project.id
                    : undefined
                }
                onOpenChange={(isOpen) => {
                  const hasViewerProjects = Boolean(
                    project.liveProjects?.length ||
                      project.campaignProjects?.length ||
                      project.seoProjects?.length ||
                      project.automationProjects?.length ||
                      project.brandProjects?.length,
                  )
                  if (!hasViewerProjects) return
                  if (!isOpen) {
                    closeWorkViewer()
                    return
                  }
                  cancelPendingOpen()
                  const wrap = folderWrapRefs.current[project.id]
                  const hitBtn = wrap?.querySelector<HTMLElement>(".gf-hit") ?? null
                  pendingOpenRef.current = {
                    id: project.id,
                    index: 0,
                    trigger: hitBtn,
                    token: ++openTokenRef.current,
                  }
                  setExpandedFolderId(project.id)
                }}
                onAdd={(existing) => ({
                  name: `Project Brief v${existing.length + 1}.pdf`,
                  meta: "PDF · Draft",
                })}
                menu={[
                  {
                    label: "Inspect summary",
                    onSelect: () =>
                      setSelectedFile({
                        folder: project.label,
                        summary: project.summary,
                        file: project.files[0],
                      }),
                  },
                  {
                    label: "Start similar project",
                    onSelect: () => {
                      router.push("/contact")
                    },
                  },
                ]}
                onFileSelect={(file, fileIndex) => {
                  const wrap = folderWrapRefs.current[project.id]
                  const sheetButtons = wrap?.querySelectorAll<HTMLElement>(".gf-sheet")
                  const triggerEl =
                    sheetButtons?.[fileIndex] ??
                    wrap?.querySelector<HTMLElement>(".gf-hit") ??
                    null
                  const files = buildWorkFiles(project, triggerEl)
                  if (files.length) {
                    cancelPendingOpen()
                    setExpandedFolderId(project.id)
                    setViewer({
                      id: project.id,
                      title: project.label,
                      projects: files,
                      index: fileIndex,
                      trigger: triggerEl,
                    })
                    return
                  }
                  setSelectedFile({
                    folder: project.label,
                    summary: project.summary,
                    file,
                  })
                }}
              />
              <p className="mt-4 max-w-[300px] text-[13.5px] leading-[1.45] text-[#414c60]">
                {project.summary}
              </p>
            </div>
          ))}
        </section>

        {/* Interactive Hint */}
        <p className="mt-12 text-center font-mono text-[11px] uppercase tracking-[0.18em] text-[#414c60]/80">
          Hover to lean · Click to open · + to add · ··· for options
        </p>

        {/* Shared Project Viewer (mounted after folder fan-out completes) */}
        {viewer && viewer.projects.length > 0 ? (
          <div data-gf-keep-open="true">
            <ProjectViewer
              key={viewer.id}
              folder={viewer.title}
              projects={viewer.projects}
              initialIndex={viewer.index}
              opener={viewer.trigger}
              onDismiss={closeWorkViewer}
            />
          </div>
        ) : null}

        {/* Selected Deliverable Preview Banner */}
        {selectedFile ? (
          <div ref={selectedBannerRef} data-gf-keep-open="true" className="mx-auto mt-8 scroll-mt-32 flex max-w-[780px] flex-col items-start justify-between gap-4 rounded-[22px] border border-white/90 bg-white/75 p-5 shadow-[0_18px_40px_-16px_rgba(16,56,142,0.22),inset_0_1px_1px_rgba(255,255,255,0.95)] backdrop-blur-xl sm:flex-row sm:items-center sm:px-6">
            <div className="flex items-start gap-3.5">
              <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0755ff]/10 text-[#0755ff]">
                <Sparkles className="h-5 w-5" strokeWidth={1.8} />
              </div>
              <div>
                <p className="text-[11.5px] font-semibold uppercase tracking-[0.1em] text-[#0755ff]">
                  {selectedFile.folder}
                </p>
                <p className="mt-0.5 text-[16px] font-semibold text-[#020c20]">
                  {selectedFile.file.name}{" "}
                  {selectedFile.file.meta ? (
                    <span className="ml-1.5 font-mono text-[12px] font-normal text-[#414c60]">
                      ({selectedFile.file.meta})
                    </span>
                  ) : null}
                </p>
                <p className="mt-1 text-[13.5px] text-[#414c60]">
                  {selectedFile.summary}
                </p>
              </div>
            </div>
            <div className="flex w-full shrink-0 items-center justify-end gap-2 sm:w-auto sm:self-center">
              <Link
                href="/contact"
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-[11px] bg-[#0755ff] px-4 py-2.5 text-[13.5px] font-medium text-white shadow-[0_10px_18px_-6px_rgba(7,85,255,0.45)] transition-colors hover:bg-[#0047ed] sm:min-h-0 sm:flex-initial"
              >
                <span>Start a Project</span>
                <ArrowRight className="h-4 w-4" strokeWidth={2} />
              </Link>
              <button
                type="button"
                aria-label="Close deliverable preview"
                onClick={() => setSelectedFile(null)}
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#dce5f5] bg-white/80 text-[#414c60] transition-colors hover:text-[#020c20] sm:h-9 sm:w-9"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        ) : null}

        <section
          aria-labelledby="work-project-index-heading"
          className="mt-12 rounded-[26px] border border-white/90 bg-white/70 p-5 shadow-[0_18px_40px_-24px_rgba(16,56,142,0.18)] backdrop-blur-xl sm:p-7"
        >
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0049e1]">
                Project Index
              </p>
              <h2
                id="work-project-index-heading"
                className="mt-1 text-[20px] font-bold tracking-[-0.025em] text-[#020c20] sm:text-[24px]"
              >
                Browse individual project walkthroughs
              </h2>
            </div>
          </div>

          <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {CASE_STUDIES.map((study) => (
              <li key={study.slug}>
                <Link
                  href={`/work/${study.slug}`}
                  className="group flex h-full flex-col justify-between rounded-[18px] border border-white/95 bg-white/85 p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#0755ff]/35"
                >
                  <div>
                    <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.06em] text-[#0755ff]">
                      {study.categoryLabel}
                    </p>
                    <p className="mt-1 text-[16px] font-bold text-[#020c20] group-hover:text-[#0755ff]">
                      {study.title}
                    </p>
                    <p className="mt-1 text-[13px] leading-[1.45] text-[#414c60]">
                      {study.projectType}
                    </p>
                  </div>
                  <span className="mt-3 inline-flex items-center gap-1 text-[13px] font-semibold text-[#0755ff]">
                    <span>View project</span>
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>

      {/* Performance Marketing Strategy Detail Modal */}
      {visibleStrategy ? (
        <div
          data-gf-keep-open="true"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              closeStrategyModal()
            }
          }}
          className="fixed inset-0 z-50 grid place-items-center bg-[#031a36]/58 p-3 backdrop-blur-[7px] sm:p-5"
        >
          <div
            ref={modalDialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="pm-strategy-detail-title"
            className="relative max-h-[92dvh] w-full max-w-[min(860px,94vw)] overflow-y-auto rounded-[26px] bg-[#f8fbff] text-[#061f45] shadow-[0_16px_40px_rgba(1,29,65,0.18)] max-[820px]:max-w-[min(92vw,500px)]"
          >
            <button
              ref={modalCloseButtonRef}
              type="button"
              aria-label="Close details"
              onClick={closeStrategyModal}
              className="absolute right-[15px] top-[15px] z-10 grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-[#0d2b53]/15 bg-white text-[#0d2b53] shadow-[0_2px_4px_rgba(13,43,83,0.04)] transition-colors hover:bg-[#e5f1ff] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1372cf]"
            >
              <X className="h-5 w-5" strokeWidth={1.8} />
            </button>

            <div className="grid grid-cols-1 items-center gap-4 px-[21px] pb-[26px] pt-[60px] min-[821px]:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] min-[821px]:gap-7 min-[821px]:px-[30px] min-[821px]:pb-[30px] min-[821px]:pt-[54px]">
              <figure className="m-0 text-center">
                <Image
                  src={visibleStrategy.image}
                  alt={visibleStrategy.alt}
                  width={visibleStrategy.imageWidth}
                  height={visibleStrategy.imageHeight}
                  unoptimized
                  className="mx-auto block h-auto max-h-[38vh] w-full rounded-[10px] object-contain min-[821px]:max-h-[62vh]"
                />
                <figcaption className="mt-2.5 text-[12px] text-[#405b7d]">
                  {visibleStrategy.caption}
                </figcaption>
              </figure>

              <div>
                <p className="text-[12px] font-semibold leading-[1.4] tracking-[0.015em] text-[#165ea3]">
                  {visibleStrategy.category}
                </p>
                <div className="mb-2 mt-[5px] flex flex-wrap items-center justify-between gap-2">
                  <h2
                    id="pm-strategy-detail-title"
                    className="text-[24px] font-bold leading-[1.12] tracking-[-0.047em] text-[#061f45] min-[821px]:text-[26px]"
                  >
                    {visibleStrategy.title}
                  </h2>
                  {visibleStrategy.url ? (
                    <a
                      href={visibleStrategy.url}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-1 rounded-full border border-[#cce0ff] bg-white px-3 py-1 text-[12px] font-semibold text-[#165ea3] transition-colors hover:bg-[#e5f1ff]"
                    >
                      <span>Visit store</span>
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
                    </a>
                  ) : null}
                </div>
                <h3 className="mb-1.5 mt-5 text-[18px] font-bold leading-[1.3] tracking-[-0.02em] text-[#061f45]">
                  {visibleStrategy.detailTitle}
                </h3>
                <p className="text-[15px] leading-[1.47] text-[#394e68]">
                  {visibleStrategy.detail}
                </p>
                <h3 className="mb-1.5 mt-5 text-[18px] font-bold leading-[1.3] tracking-[-0.02em] text-[#0d579e]">
                  Proposed test
                </h3>
                <p className="text-[15px] leading-[1.47] text-[#394e68]">
                  {visibleStrategy.test}
                </p>
              </div>
            </div>

            {visibleStrategy.analyticsImage ? (
              <div className="border-t border-[#e1ebf8] px-[21px] pb-[26px] pt-5 min-[821px]:px-[30px] min-[821px]:pb-[30px]">
                <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                  <p className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#165ea3]">
                    {visibleStrategy.analyticsCaption ?? "Verified Shopify Analytics"}
                  </p>
                  <span className="text-[11.5px] font-medium text-[#405b7d]">
                    Click screenshot to enlarge
                  </span>
                </div>
                <button
                  type="button"
                  aria-label={`Enlarge ${visibleStrategy.title} analytics screenshot`}
                  onClick={() => setEnlargedStrategyAnalytics(visibleStrategy)}
                  className="group relative block w-full cursor-zoom-in overflow-hidden rounded-[14px] border border-[#dce8f8] bg-white p-2 shadow-sm transition-colors hover:border-[#9ec4f6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1372cf]"
                >
                  <Image
                    src={visibleStrategy.analyticsImage}
                    alt={visibleStrategy.analyticsAlt ?? `${visibleStrategy.title} Shopify analytics`}
                    width={visibleStrategy.analyticsWidth ?? 1600}
                    height={visibleStrategy.analyticsHeight ?? 1000}
                    unoptimized
                    className="block h-auto max-h-[38vh] w-full rounded-[10px] object-contain"
                  />
                  <span className="absolute bottom-3.5 right-3.5 inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-[#d7e6f9] bg-white/95 px-3 py-1.5 text-[12px] font-semibold text-[#061f45] shadow-sm transition-transform duration-200 group-hover:scale-105 group-hover:text-[#0755ff]">
                    <ZoomIn className="h-3.5 w-3.5" strokeWidth={2} />
                    <span>Enlarge Screenshot</span>
                  </span>
                </button>
              </div>
            ) : null}
          </div>
        </div>
      ) : null}

      {/* Performance Marketing Analytics Fullscreen Lightbox */}
      {visibleStrategyLightbox && visibleStrategyLightbox.analyticsImage ? (
        <div
          data-gf-keep-open="true"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setEnlargedStrategyAnalytics(null)
            }
          }}
          className="fixed inset-0 z-[60] grid place-items-center bg-[#031a36]/80 p-3 backdrop-blur-md sm:p-6"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${visibleStrategyLightbox.title} enlarged analytics screenshot`}
            className="relative flex max-h-[94dvh] w-full max-w-[1160px] flex-col overflow-hidden rounded-[22px] border border-white/90 bg-white p-3 shadow-[0_28px_72px_rgba(3,26,54,0.45)] sm:p-5"
          >
            <div className="mb-3 flex items-center justify-between gap-3 px-1">
              <div className="min-w-0 text-left">
                <p className="truncate text-[11px] font-semibold uppercase tracking-[0.1em] text-[#165ea3]">
                  {visibleStrategyLightbox.analyticsCaption ?? visibleStrategyLightbox.category}
                </p>
                <p className="truncate text-[16px] font-bold text-[#061f45] sm:text-[18px]">
                  {visibleStrategyLightbox.title} — Performance Analytics
                </p>
              </div>
              <button
                type="button"
                aria-label="Close enlarged analytics screenshot"
                onClick={() => setEnlargedStrategyAnalytics(null)}
                className="grid h-11 w-11 shrink-0 cursor-pointer place-items-center rounded-full border border-[#d6e6fa] bg-[#f5f9ff] text-[#061f45] transition-colors hover:bg-[#e7f2ff]"
              >
                <X className="h-5 w-5" strokeWidth={1.8} />
              </button>
            </div>
            <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-[14px] border border-[#e3effd] bg-[#f8fbff] p-2">
              <Image
                src={visibleStrategyLightbox.analyticsImage}
                alt={visibleStrategyLightbox.analyticsAlt ?? `${visibleStrategyLightbox.title} analytics`}
                width={visibleStrategyLightbox.analyticsWidth ?? 1600}
                height={visibleStrategyLightbox.analyticsHeight ?? 1000}
                unoptimized
                className="max-h-[78dvh] w-auto max-w-full rounded-[10px] object-contain"
              />
            </div>
          </div>
        </div>
      ) : null}

      {/* SEO, GEO & AEO Project Detail Modal */}
      {visibleSeo ? (
        <div
          data-gf-keep-open="true"
          onClick={(event) => {
            if (event.target === event.currentTarget) closeSeoModal()
          }}
          className="fixed inset-0 z-50 grid place-items-center bg-[#08234F]/55 p-3 backdrop-blur-[8px] sm:p-5"
        >
          <div
            ref={modalDialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="seo-detail-title"
            className="relative max-h-[92dvh] w-full max-w-[min(900px,95vw)] overflow-y-auto rounded-[24px] border border-white/95 bg-[#f5f9ff] text-[#08234F] shadow-[0_24px_60px_rgba(8,35,79,0.22)] sm:rounded-[28px]"
          >
            <button
              ref={modalCloseButtonRef}
              type="button"
              aria-label="Close SEO project details"
              onClick={closeSeoModal}
              className="absolute right-4 top-4 z-10 grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-[#d6e6fa] bg-white text-[#08234F] shadow-sm transition-colors hover:bg-[#e7f2ff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0878F9]"
            >
              <X className="h-5 w-5" strokeWidth={1.8} />
            </button>

            <div className="p-5 pt-16 sm:p-8 sm:pt-14">
              <div className="overflow-hidden rounded-[18px] border border-[#dceafa] bg-[#eff6ff] p-2 shadow-sm">
                <button
                  type="button"
                  aria-label={`Enlarge ${visibleSeo.title} showcase artwork`}
                  onClick={() => setEnlargedSeoImage(visibleSeo)}
                  className="block aspect-[3/2] w-full cursor-zoom-in overflow-hidden rounded-[12px] bg-[#eff6ff]"
                >
                  <Image
                    src={visibleSeo.image}
                    alt={visibleSeo.alt}
                    width={visibleSeo.imageWidth}
                    height={visibleSeo.imageHeight}
                    unoptimized
                    className="h-full w-full object-contain object-center"
                  />
                </button>
              </div>

              <div className="mt-6 text-left">
                <span className="inline-flex items-center rounded-full border border-[#c7e4ff] bg-[#e7f2ff] px-3 py-1 text-[12px] font-semibold tracking-[0.02em] text-[#075BE5]">
                  {visibleSeo.category}
                </span>

                <h2
                  id="seo-detail-title"
                  className="mt-3 text-[24px] font-bold leading-[1.15] tracking-[-0.03em] text-[#08234F] sm:text-[30px]"
                >
                  {visibleSeo.title}
                </h2>
                <p className="mt-1 text-[15px] font-semibold text-[#0878F9]">
                  {visibleSeo.subtitle}
                </p>

                <p className="mt-3 max-w-[74ch] text-[15.5px] leading-[1.6] text-[#65748B]">
                  {visibleSeo.description}
                </p>

                <div className="mt-6">
                  <p className="text-[11.5px] font-semibold uppercase tracking-[0.1em] text-[#415776]">
                    Key Features
                  </p>
                  <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                    {visibleSeo.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-2 rounded-[12px] border border-[#dceafa] bg-white px-3.5 py-2.5 text-[13.5px] font-medium text-[#08234F]"
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0878F9]" strokeWidth={2} />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6">
                  <p className="text-[11.5px] font-semibold uppercase tracking-[0.1em] text-[#415776]">
                    Capabilities &amp; Tags
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {visibleSeo.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center rounded-full border border-[#d4e5f9] bg-white px-3 py-1 text-[12.5px] font-medium text-[#08234F] shadow-[0_2px_8px_-4px_rgba(8,35,79,0.1)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-end border-t border-[#e1ebf8] pt-5">
                  <button
                    type="button"
                    onClick={closeSeoModal}
                    className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-[12px] bg-[#0878F9] px-5 py-2.5 text-[13.5px] font-semibold text-white transition-colors hover:bg-[#075BE5]"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {/* SEO, GEO & AEO Fullscreen Lightbox */}
      {visibleSeoLightbox ? (
        <div
          data-gf-keep-open="true"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setEnlargedSeoImage(null)
            }
          }}
          className="fixed inset-0 z-[60] grid place-items-center bg-[#08234F]/80 p-3 backdrop-blur-md sm:p-6"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${visibleSeoLightbox.title} enlarged artwork`}
            className="relative flex max-h-[94dvh] w-full max-w-[1120px] flex-col overflow-hidden rounded-[22px] border border-white/90 bg-white p-3 shadow-[0_28px_72px_rgba(8,35,79,0.4)] sm:p-5"
          >
            <div className="mb-3 flex items-center justify-between gap-3 px-1">
              <div className="min-w-0 text-left">
                <p className="truncate text-[11px] font-semibold uppercase tracking-[0.1em] text-[#075BE5]">
                  {visibleSeoLightbox.category}
                </p>
                <p className="truncate text-[16px] font-bold text-[#08234F] sm:text-[18px]">
                  {visibleSeoLightbox.title} — {visibleSeoLightbox.subtitle}
                </p>
              </div>
              <button
                type="button"
                aria-label="Close enlarged SEO image"
                onClick={() => setEnlargedSeoImage(null)}
                className="grid h-11 w-11 shrink-0 cursor-pointer place-items-center rounded-full border border-[#d6e6fa] bg-[#f5f9ff] text-[#08234F] transition-colors hover:bg-[#e7f2ff]"
              >
                <X className="h-5 w-5" strokeWidth={1.8} />
              </button>
            </div>
            <div className="relative aspect-[3/2] w-full overflow-hidden rounded-[14px] border border-[#e3effd] bg-[#eff6ff]">
              <Image
                src={visibleSeoLightbox.image}
                alt={visibleSeoLightbox.alt}
                width={visibleSeoLightbox.imageWidth}
                height={visibleSeoLightbox.imageHeight}
                unoptimized
                className="h-full w-full object-contain object-center"
              />
            </div>
          </div>
        </div>
      ) : null}

      {/* Automation & Tools Detailed Project Modal */}
      {visibleAutomation ? (
        <div
          data-gf-keep-open="true"
          onClick={(event) => {
            if (event.target === event.currentTarget) closeAutomationModal()
          }}
          className="fixed inset-0 z-50 grid place-items-center bg-[#020D24]/65 p-3 backdrop-blur-[8px] sm:p-5"
        >
          <div
            ref={modalDialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="automation-detail-title"
            className="relative max-h-[92dvh] w-full max-w-[min(920px,95vw)] overflow-y-auto rounded-[24px] border border-white/90 bg-[#f8fbff] text-[#020D24] shadow-[0_24px_60px_rgba(2,13,36,0.28)] sm:rounded-[28px]"
          >
            <button
              ref={modalCloseButtonRef}
              type="button"
              aria-label="Close project details"
              onClick={closeAutomationModal}
              className="absolute right-4 top-4 z-10 grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-[#0d2b53]/15 bg-white text-[#071D42] shadow-sm transition-colors hover:bg-[#e5f1ff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1048A8]"
            >
              <X className="h-5 w-5" strokeWidth={1.8} />
            </button>

            <div className="p-5 pt-16 sm:p-8 sm:pt-14">
              <div className="overflow-hidden rounded-[18px] border border-[#dce8f8] bg-white p-2 shadow-sm">
                <button
                  type="button"
                  aria-label={`Enlarge ${visibleAutomation.title} workflow diagram`}
                  onClick={() => setEnlargedAutomationImage(visibleAutomation)}
                  className="group relative block aspect-video w-full cursor-zoom-in overflow-hidden rounded-[12px] bg-white"
                >
                  <Image
                    src={visibleAutomation.image}
                    alt={visibleAutomation.alt}
                    width={visibleAutomation.imageWidth}
                    height={visibleAutomation.imageHeight}
                    unoptimized
                    className="h-full w-full object-contain"
                  />
                  <span className="absolute bottom-3 right-3 inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#d7e6f9] bg-white/95 px-3 py-1.5 text-[12px] font-semibold text-[#071D42] shadow-sm transition-transform duration-200 group-hover:scale-105 group-hover:text-[#0755ff]">
                    <ZoomIn className="h-3.5 w-3.5" strokeWidth={2} />
                    <span>Enlarge Diagram</span>
                  </span>
                </button>
              </div>

              <div className="mt-6">
                <span className="inline-flex items-center rounded-full border border-[#cce0ff] bg-[#edf5ff] px-3 py-1 text-[12px] font-semibold tracking-[0.02em] text-[#1048A8]">
                  {visibleAutomation.category}
                </span>

                <h2
                  id="automation-detail-title"
                  className="mt-3 text-[24px] font-bold leading-[1.15] tracking-[-0.03em] text-[#020D24] sm:text-[30px]"
                >
                  {visibleAutomation.title}
                </h2>

                <p className="mt-3 max-w-[74ch] text-[15.5px] leading-[1.6] text-[#394e68]">
                  {visibleAutomation.description}
                </p>

                <div className="mt-5">
                  <p className="text-[11.5px] font-semibold uppercase tracking-[0.1em] text-[#415776]">
                    Technology Stack
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {visibleAutomation.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center rounded-full border border-[#d4e3f7] bg-white px-3 py-1 text-[12.5px] font-medium text-[#071D42] shadow-[0_2px_8px_-4px_rgba(7,29,66,0.12)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-[#e1ebf8] pt-5">
                  <button
                    type="button"
                    onClick={closeAutomationModal}
                    className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-[12px] bg-[#071D42] px-5 py-2.5 text-[13.5px] font-semibold text-white transition-colors hover:bg-[#1048A8]"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {/* Fullscreen Workflow Image Lightbox */}
      {visibleAutomationLightbox ? (
        <div
          data-gf-keep-open="true"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setEnlargedAutomationImage(null)
            }
          }}
          className="fixed inset-0 z-[60] grid place-items-center bg-[#020D24]/82 p-3 backdrop-blur-md sm:p-6"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${visibleAutomationLightbox.title} full workflow diagram`}
            className="relative flex max-h-[94dvh] w-full max-w-[1160px] flex-col overflow-hidden rounded-[22px] border border-white/80 bg-white p-3 shadow-[0_28px_72px_rgba(2,13,36,0.45)] sm:p-5"
          >
            <div className="mb-3 flex items-center justify-between gap-3 px-1">
              <div className="min-w-0">
                <p className="truncate text-[11px] font-semibold uppercase tracking-[0.1em] text-[#1048A8]">
                  {visibleAutomationLightbox.category}
                </p>
                <p className="truncate text-[16px] font-bold text-[#020D24] sm:text-[18px]">
                  {visibleAutomationLightbox.title}
                </p>
              </div>
              <button
                type="button"
                aria-label="Close enlarged workflow image"
                onClick={() => setEnlargedAutomationImage(null)}
                className="grid h-11 w-11 shrink-0 cursor-pointer place-items-center rounded-full border border-[#d6e4f5] bg-[#f4f8ff] text-[#071D42] transition-colors hover:bg-[#e5f0ff]"
              >
                <X className="h-5 w-5" strokeWidth={1.8} />
              </button>
            </div>
            <div className="relative aspect-video w-full overflow-hidden rounded-[14px] border border-[#e3edf8] bg-white">
              <Image
                src={visibleAutomationLightbox.image}
                alt={visibleAutomationLightbox.alt}
                width={visibleAutomationLightbox.imageWidth}
                height={visibleAutomationLightbox.imageHeight}
                unoptimized
                className="h-full w-full object-contain"
              />
            </div>
          </div>
        </div>
      ) : null}

      {/* Brand Systems Scrollable Screenshots Modal */}
      {visibleBrand ? (
        <div
          data-gf-keep-open="true"
          onClick={(event) => {
            if (event.target === event.currentTarget) closeBrandModal()
          }}
          className="fixed inset-0 z-50 grid place-items-center bg-[#071C42]/60 p-3 backdrop-blur-[8px] sm:p-5"
        >
          <div
            ref={modalDialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="brand-detail-title"
            className="relative flex max-h-[92dvh] w-full max-w-[min(780px,95vw)] flex-col overflow-hidden rounded-[24px] border border-white/95 bg-[#f0f7ff] text-[#071C42] shadow-[0_24px_60px_rgba(7,28,66,0.24)] sm:rounded-[28px]"
          >
            <div className="flex shrink-0 items-start justify-between gap-3 border-b border-[#d4e5fb] px-5 pb-4 pt-5 sm:px-7 sm:pt-6">
              <div className="min-w-0 text-left">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center rounded-full border border-[#c7e4ff] bg-[#e7f2ff] px-2.5 py-0.5 text-[11px] font-semibold tracking-[0.02em] text-[#0755ff]">
                    {visibleBrand.category}
                  </span>
                  <span className="inline-flex items-center rounded-full border border-[#d8e6f8] bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#526781]">
                    {visibleBrand.screenshots.length}{" "}
                    {visibleBrand.screenshots.length === 1 ? "Page" : "Pages"}
                  </span>
                </div>
                <h2
                  id="brand-detail-title"
                  className="mt-2 text-[20px] font-bold leading-[1.2] tracking-[-0.025em] text-[#071C42] sm:text-[26px]"
                >
                  {visibleBrand.title}
                </h2>
              </div>
              <button
                ref={modalCloseButtonRef}
                type="button"
                aria-label="Close project screenshots viewer"
                onClick={closeBrandModal}
                className="grid h-11 w-11 shrink-0 cursor-pointer place-items-center rounded-full border border-[#d4e5fb] bg-white text-[#071C42] shadow-sm transition-colors hover:bg-[#e5f1ff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0755ff]"
              >
                <X className="h-5 w-5" strokeWidth={1.8} />
              </button>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-3.5 sm:p-6">
              <div className="flex flex-col gap-3.5 sm:gap-4">
                {visibleBrand.screenshots.map((page, index) => (
                  <div
                    key={page.src}
                    className="overflow-hidden rounded-[16px] border border-[#dceafa] bg-white shadow-[0_8px_24px_-14px_rgba(7,28,66,0.16)]"
                  >
                    <Image
                      src={page.src}
                      alt={page.alt}
                      width={page.width}
                      height={page.height}
                      unoptimized
                      loading={index === 0 ? "eager" : "lazy"}
                      className="block h-auto w-full object-contain"
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="flex shrink-0 flex-col justify-between gap-3 border-t border-[#d4e5fb] bg-[#eaf3ff]/75 px-5 py-3.5 sm:flex-row sm:items-center sm:px-7 sm:py-4">
              <p className="max-w-[54ch] text-left text-[13.5px] leading-[1.5] text-[#526781]">
                {visibleBrand.description}
              </p>
              <button
                type="button"
                onClick={closeBrandModal}
                className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center justify-center rounded-[12px] border border-[#cde0f8] bg-white px-5 py-2.5 text-[13.5px] font-semibold text-[#071C42] transition-colors hover:bg-[#e5f1ff]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      ) : null}

      <style>{`
        .gf-root.teconz-folder--seo-geo-aeo .gf-back {
          background:
            radial-gradient(ellipse 85% 60% at 75% 15%, #EFF7FF 0%, rgba(231, 242, 255, 0) 68%),
            linear-gradient(170deg, #D5EAFF 0%, #B8DBFF 52%, #C7E4FF 100%);
        }
        .gf-root.teconz-folder--seo-geo-aeo .gf-back::before {
          content: "";
          position: absolute;
          left: 16px;
          top: 39px;
          width: 116px;
          height: 31px;
          background: url('/portfolio/seo-geo-aeo/cover-search-bar.svg') center / contain no-repeat;
          pointer-events: none;
        }
        .gf-root.teconz-folder--seo-geo-aeo .gf-back::after {
          content: "";
          position: absolute;
          right: 17px;
          top: 4px;
          width: 112px;
          height: 112px;
          background:
            url('/portfolio/seo-geo-aeo/cover-magnifier.webp') center / contain no-repeat,
            radial-gradient(ellipse 75% 32% at 50% 88%, rgba(7, 91, 229, 0.22) 0%, rgba(7, 91, 229, 0) 72%);
          filter: drop-shadow(0 8px 14px rgba(7, 91, 229, 0.16));
          pointer-events: none;
        }
        .gf-root.teconz-folder--seo-geo-aeo .gf-back-sheen {
          display: none;
        }
        .gf-root.teconz-folder--seo-geo-aeo .gf-back-rim path {
          stroke: rgba(255, 255, 255, 0.9);
          stroke-width: 1.4;
        }
        .gf-root.teconz-folder--seo-geo-aeo .gf-front-rim path {
          stroke: rgba(255, 255, 255, 0.96);
          stroke-width: 2.2;
        }
        .gf-root.teconz-folder--seo-geo-aeo .gf-label {
          left: 29px;
          bottom: 32px;
          max-width: 224px;
          align-items: center;
          gap: 5px;
        }
        .gf-root.teconz-folder--seo-geo-aeo .gf-title {
          color: #08234F;
          font-weight: 700;
          letter-spacing: -0.025em;
          white-space: nowrap;
          overflow: visible;
          text-overflow: clip;
        }
        .gf-root.teconz-folder--seo-geo-aeo .gf-meta {
          color: #65748B;
          font-weight: 600;
          text-align: center;
        }
        .gf-root.teconz-folder--seo-geo-aeo .gf-sheet--art {
          background: #eaf3ff;
        }
        .gf-root.teconz-folder--seo-geo-aeo .gf-sheet-art {
          object-fit: contain;
          object-position: center bottom;
          background: #eaf3ff;
          padding-top: 26px;
        }
        .gf-root.teconz-folder--seo-geo-aeo .gf-sheet--art::after {
          background: linear-gradient(180deg, rgba(245, 249, 255, 0.94) 0%, rgba(245, 249, 255, 0) 28%);
          box-shadow: inset 0 0 0 1px rgba(199, 228, 255, 0.85);
        }
        .gf-root.teconz-folder--seo-geo-aeo .gf-sheet--art .gf-sheet-name {
          color: #08234F;
        }
        .gf-root.teconz-folder--seo-geo-aeo .gf-sheet--art .gf-sheet-meta {
          color: #075BE5;
        }
        .gf-root[data-tone].teconz-folder--seo-geo-aeo .gf-key--more {
          color: #08234F;
          background: linear-gradient(145deg, #FFFFFF 8%, #F5F9FF 48%, #E1ECF8 96%);
          box-shadow:
            inset 0 1.8px 2.4px rgba(255, 255, 255, 1),
            inset 0 -1.5px 2.4px rgba(101, 116, 139, 0.14),
            0 8px 18px -4px rgba(45, 88, 150, 0.22),
            0 0 0 1px rgba(255, 255, 255, 0.92);
        }
        .gf-root.teconz-folder--seo-geo-aeo .gf-shadow {
          background: rgba(45, 88, 150, 0.2);
        }
        .teconz-folder--web-commerce .gf-back {
          background-color: #cbe5ff;
          background-image: url('/portfolio/web-commerce/cover.webp');
          background-size: 100% 40%;
          background-position: center top;
          background-repeat: no-repeat;
        }
        .teconz-folder--web-commerce .gf-tint {
          background: linear-gradient(155deg, rgba(178, 217, 255, 0.88) 0%, rgba(214, 235, 255, 0.9) 42%, rgba(246, 250, 255, 0.96) 100%);
        }
        .teconz-folder--marketing-creative .gf-back {
          background: #c7e6ff;
        }
        .teconz-folder--marketing-creative .gf-back::before {
          content: "";
          position: absolute;
          inset: 0 0 auto 0;
          width: 100%;
          height: 40%;
          background: #c7e6ff url('/portfolio/performance-marketing/cover.webp') center top / 100% 100% no-repeat;
          pointer-events: none;
        }
        .teconz-folder--marketing-creative .gf-back-sheen {
          display: none;
        }
        .teconz-folder--marketing-creative .gf-tint {
          background:
            radial-gradient(ellipse 78% 53% at 5% 33%, #b6ccff, transparent 85%),
            radial-gradient(ellipse 65% 57% at 98% 44%, #c6eeff, transparent 93%),
            linear-gradient(156deg, #dceaff 28%, #eef6ff 55%, #ffffff 93%);
        }
        .teconz-folder--marketing-creative .gf-front-rim path {
          stroke: #ffffff;
        }
        .teconz-folder--marketing-creative .gf-label {
          left: 28px;
          top: auto;
          right: auto;
          bottom: 32px;
          max-width: 222px;
          align-items: center;
          gap: 5px;
        }
        .teconz-folder--marketing-creative .gf-title {
          color: #061f45;
          font-size: 16.5px;
          font-weight: 700;
          letter-spacing: -0.025em;
          white-space: nowrap;
          overflow: visible;
          text-overflow: clip;
        }
        .teconz-folder--marketing-creative .gf-meta {
          color: #405b7d;
          font-weight: 600;
          text-align: center;
        }
        .teconz-folder--marketing-creative .gf-key--more {
          color: #ffffff;
          background: linear-gradient(145deg, #325a8c, #0c2751 55%, #04162e);
          box-shadow:
            inset 0 1.6px 2.1px rgba(255, 255, 255, 0.38),
            0 6.1px 14.6px rgba(16, 57, 108, 0.27),
            0 1px 1.7px rgba(0, 37, 91, 0.15);
        }
        .teconz-folder--marketing-creative .gf-shadow {
          background: rgba(25, 58, 108, 0.22);
        }
        .teconz-folder--cloud-automation .gf-back {
          background: #020D24;
        }
        .teconz-folder--cloud-automation .gf-back::before {
          content: "";
          position: absolute;
          inset: 0 0 auto 0;
          width: 100%;
          height: 40%;
          background: #020D24 url('/portfolio/automation-tools/cover.webp') center top / 100% 100% no-repeat;
          pointer-events: none;
        }
        .teconz-folder--cloud-automation .gf-back-sheen {
          display: none;
        }
        .teconz-folder--cloud-automation .gf-back-rim path {
          stroke: rgba(0, 217, 255, 0.34);
        }
        .teconz-folder--cloud-automation .gf-tint {
          background:
            radial-gradient(ellipse 68% 44% at 18% 8%, rgba(0, 217, 255, 0.22), transparent 72%),
            radial-gradient(ellipse 62% 46% at 86% 14%, rgba(16, 72, 168, 0.44), transparent 76%),
            linear-gradient(180deg, rgba(16, 72, 168, 0.32) 0%, rgba(7, 29, 66, 0.8) 46%, rgba(2, 13, 36, 0.96) 100%);
        }
        .teconz-folder--cloud-automation .gf-spec {
          mix-blend-mode: screen;
          opacity: 0.28;
          background: radial-gradient(240px 180px at calc(50% + var(--gf-px) * 46%) calc(26% + var(--gf-py) * 38%), rgba(0, 217, 255, 0.42), rgba(0, 217, 255, 0) 70%);
        }
        .teconz-folder--cloud-automation .gf-front-rim {
          opacity: 0.82;
        }
        .teconz-folder--cloud-automation .gf-front-rim path {
          stroke: rgba(0, 217, 255, 0.62);
        }
        .teconz-folder--cloud-automation .gf-label {
          left: 29px;
          bottom: 32px;
          max-width: 224px;
        }
        .teconz-folder--cloud-automation .gf-title {
          color: #FFFFFF;
          font-weight: 700;
          letter-spacing: -0.022em;
          white-space: nowrap;
          overflow: visible;
          text-overflow: clip;
        }
        .teconz-folder--cloud-automation .gf-meta {
          color: rgba(212, 243, 255, 0.82);
          font-weight: 600;
        }
        .teconz-folder--cloud-automation .gf-sheet--art {
          background: #ffffff;
        }
        .teconz-folder--cloud-automation .gf-sheet-art {
          object-fit: contain;
          object-position: center bottom;
          background: #ffffff;
          padding-top: 26px;
        }
        .teconz-folder--cloud-automation .gf-sheet--art::after {
          background: linear-gradient(180deg, rgba(255, 255, 255, 0.92) 0%, rgba(255, 255, 255, 0) 28%);
          box-shadow: inset 0 0 0 1px rgba(0, 217, 255, 0.25);
        }
        .teconz-folder--cloud-automation .gf-sheet--art .gf-sheet-name {
          color: #020D24;
        }
        .teconz-folder--cloud-automation .gf-sheet--art .gf-sheet-meta {
          color: #1048A8;
        }
        .teconz-folder--cloud-automation .gf-key--more {
          color: #071D42;
          background: linear-gradient(145deg, rgba(255, 255, 255, 0.96) 6%, rgba(226, 238, 250, 0.9) 52%, rgba(190, 212, 238, 0.86) 100%);
          box-shadow:
            inset 0 1.6px 2.2px rgba(255, 255, 255, 0.98),
            inset 0 -1.4px 2.4px rgba(16, 72, 168, 0.16),
            0 8px 18px -4px rgba(2, 13, 36, 0.45),
            0 0 0 1px rgba(255, 255, 255, 0.65);
        }
        .teconz-folder--cloud-automation .gf-shadow {
          background: rgba(2, 13, 36, 0.34);
        }
        .gf-root.teconz-folder--brand-growth .gf-back {
          background: #c7e1ff;
        }
        .gf-root.teconz-folder--brand-growth .gf-back::before {
          content: "";
          position: absolute;
          inset: 0 0 auto 0;
          width: 100%;
          height: 41.5%;
          background: #c7e1ff url('/portfolio/brand-systems/cover.webp') center top / 100% 100% no-repeat;
          pointer-events: none;
        }
        .gf-root.teconz-folder--brand-growth .gf-back-sheen {
          display: none;
        }
        .gf-root.teconz-folder--brand-growth .gf-front-rim path {
          stroke: rgba(255, 255, 255, 0.85);
        }
        .gf-root.teconz-folder--brand-growth .gf-title {
          font-weight: 700;
          letter-spacing: -0.025em;
          white-space: nowrap;
          overflow: visible;
          text-overflow: clip;
        }
        .gf-root.teconz-folder--brand-growth .gf-meta {
          font-weight: 600;
        }
        .gf-root[data-tone].teconz-folder--brand-growth .gf-key--more {
          color: #071C42;
          background: linear-gradient(145deg, #FFFFFF 8%, #F0F7FF 48%, #DCEAFF 96%);
          box-shadow:
            inset 0 1.8px 2.4px rgba(255, 255, 255, 1),
            inset 0 -1.5px 2.4px rgba(82, 103, 129, 0.14),
            0 8px 18px -4px rgba(16, 56, 142, 0.2),
            0 0 0 1px rgba(255, 255, 255, 0.9);
        }
      `}</style>
      <TeconzFooter />
    </div>
  )
}
