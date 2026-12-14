"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowRight, ExternalLink, Sparkles, X } from "lucide-react"
import GlassFolder, {
  type ArtRecipe,
  type FolderFile,
} from "@/components/ui/glass-folder-cards"
import { TeconzFooter } from "@/components/teconz-footer"

type WorkCategory = "All" | "Web & Commerce" | "Marketing & Creative" | "Software & AI"

type LiveProjectCard = {
  id: string
  name: string
  category: string
  description: string
  url: string
  desktopImage: string
  mobileImage: string
  accentColor: string
  badgeBg: string
  badgeText: string
}

type WorkProject = {
  id: string
  category: Exclude<WorkCategory, "All">
  label: string
  meta?: string
  tone: "light" | "dark"
  art: "aurora" | "glacier" | ArtRecipe
  seed: number
  image?: string
  imagePosition?: string
  backStyle?: React.CSSProperties
  frontTint?: string
  inkColor?: string
  inkSoftColor?: string
  action: "add" | "more"
  labelPlacement: "bottom-left" | "top-left" | "top-right"
  files: FolderFile[]
  liveProjects?: LiveProjectCard[]
  summary: string
}

const TECONZ_COBALT_STREAK: ArtRecipe = {
  style: "streak",
  colors: ["#f4f8ff", "#cfe1ff", "#5c95ff", "#0755ff", "#0b2466", "#dbeafe"],
  scale: 0.68,
  warp: 1.5,
  angle: -0.52,
  gloss: 0.28,
  veins: 0,
}

const TECONZ_NEURAL_MARBLE: ArtRecipe = {
  style: "marble",
  colors: ["#030a1c", "#0c2259", "#1d4ed8", "#0755ff", "#60a5fa", "#dbeafe"],
  scale: 0.64,
  warp: 3.1,
  angle: -0.45,
  gloss: 0.55,
  veins: 0.45,
}

const TECONZ_ICE_MARBLE: ArtRecipe = {
  style: "marble",
  colors: ["#061126", "#153264", "#2563eb", "#60a5fa", "#c7ddff", "#f3f8ff"],
  scale: 0.72,
  warp: 3.3,
  angle: 0.75,
  gloss: 0.48,
  veins: 0.35,
}

const TECONZ_SKY_STREAK: ArtRecipe = {
  style: "streak",
  colors: ["#eef5ff", "#d4e4ff", "#7eb0ff", "#1e5eff", "#0b2056", "#f8fbff"],
  scale: 0.72,
  warp: 1.45,
  angle: 0.4,
  gloss: 0.24,
  veins: 0,
}

const WORK_PROJECTS: WorkProject[] = [
  {
    id: "web-commerce",
    category: "Web & Commerce",
    label: "Web & Commerce",
    tone: "light",
    art: TECONZ_COBALT_STREAK,
    seed: 7,
    backStyle: {
      backgroundColor: "#cbe5ff",
      backgroundImage: "url('/folders/web-commerce-tab.webp')",
      backgroundSize: "100% 40%",
      backgroundPosition: "center top",
      backgroundRepeat: "no-repeat",
    },
    frontTint:
      "linear-gradient(155deg, rgba(178, 217, 255, 0.88) 0%, rgba(214, 235, 255, 0.9) 42%, rgba(246, 250, 255, 0.96) 100%)",
    inkColor: "#0a1d42",
    inkSoftColor: "rgba(10, 29, 66, 0.64)",
    action: "more",
    labelPlacement: "bottom-left",
    summary: "High-converting storefronts, modular design systems, and sub-second Next.js commerce builds.",
    files: [
      { name: "LiftAXO", meta: "Fitness E-commerce", image: "/projects/liftaxo-desktop.webp", href: "https://liftaxo.com/" },
      { name: "Present Panic", meta: "Gifting E-commerce", image: "/projects/present-panic-desktop.webp", href: "https://www.presentpanic.com/" },
      { name: "VoltaBeam", meta: "Product E-commerce", image: "/projects/voltabeam-desktop.webp", href: "https://www.voltabeam.com/" },
    ],
    liveProjects: [
      {
        id: "liftaxo",
        name: "LiftAXO",
        category: "Fitness E-commerce",
        description: "A modern e-commerce storefront for innovative fitness accessories.",
        url: "https://liftaxo.com/",
        desktopImage: "/projects/liftaxo-desktop.webp",
        mobileImage: "/projects/liftaxo-mobile.webp",
        accentColor: "#e8410a",
        badgeBg: "rgba(232, 65, 10, 0.1)",
        badgeText: "#c83304",
      },
      {
        id: "present-panic",
        name: "Present Panic",
        category: "Gifting E-commerce",
        description: "A curated gifting platform designed to simplify gift discovery.",
        url: "https://www.presentpanic.com/",
        desktopImage: "/projects/present-panic-desktop.webp",
        mobileImage: "/projects/present-panic-mobile.webp",
        accentColor: "#0b2d19",
        badgeBg: "rgba(11, 45, 25, 0.1)",
        badgeText: "#0b2d19",
      },
      {
        id: "voltabeam",
        name: "VoltaBeam",
        category: "Product E-commerce",
        description: "A product-focused e-commerce experience for magnetic work lights.",
        url: "https://www.voltabeam.com/",
        desktopImage: "/projects/voltabeam-desktop.webp",
        mobileImage: "/projects/voltabeam-mobile.webp",
        accentColor: "#171511",
        badgeBg: "rgba(204, 255, 0, 0.38)",
        badgeText: "#171511",
      },
    ],
  },
  {
    id: "software-ai",
    category: "Software & AI",
    label: "Software & AI",
    tone: "dark",
    art: TECONZ_NEURAL_MARBLE,
    seed: 14,
    backStyle: {
      backgroundColor: "#030916",
      backgroundImage: "url('/folders/software-ai-tab.webp')",
      backgroundSize: "100% 40%",
      backgroundPosition: "center top",
      backgroundRepeat: "no-repeat",
    },
    frontTint:
      "linear-gradient(180deg, rgba(12, 34, 86, 0.28) 0%, rgba(10, 26, 72, 0.66) 46%, rgba(6, 16, 48, 0.92) 100%)",
    inkColor: "#ffffff",
    inkSoftColor: "rgba(219, 234, 254, 0.78)",
    action: "more",
    labelPlacement: "top-right",
    summary: "Production LLM workflows, retrieval pipelines, and autonomous internal ops tooling.",
    files: [
      { name: "AI Scholar Hunt", meta: "AI & Education", image: "/projects/ai-scholar-hunt-desktop.webp", href: "https://asad-aziz-ai-scholar-hunt.hf.space/" },
      { name: "Personalized Learning Through Emotions", meta: "Artificial Intelligence", image: "/projects/emotion-learning-desktop.webp", href: "https://asad-aziz-personalized-learning-through-emotions.hf.space/" },
      { name: "Brain Tumor Detection", meta: "Medical AI Research", image: "/projects/brain-tumor-detection-desktop.webp", href: "https://asad-aziz-brain-tumor-detection.hf.space/" },
    ],
    liveProjects: [
      {
        id: "ai-scholar-hunt",
        name: "AI Scholar Hunt",
        category: "AI & Education",
        description: "An AI-powered scholarship discovery and application assistance platform.",
        url: "https://asad-aziz-ai-scholar-hunt.hf.space/",
        desktopImage: "/projects/ai-scholar-hunt-desktop.webp",
        mobileImage: "/projects/ai-scholar-hunt-mobile.webp",
        accentColor: "#0066cc",
        badgeBg: "rgba(0, 102, 204, 0.1)",
        badgeText: "#0052a3",
      },
      {
        id: "emotion-learning",
        name: "Personalized Learning Through Emotions",
        category: "Artificial Intelligence",
        description: "A personalized learning project based on emotion recognition.",
        url: "https://asad-aziz-personalized-learning-through-emotions.hf.space/",
        desktopImage: "/projects/emotion-learning-desktop.webp",
        mobileImage: "/projects/emotion-learning-mobile.webp",
        accentColor: "#1e40af",
        badgeBg: "rgba(30, 64, 175, 0.1)",
        badgeText: "#1e40af",
      },
      {
        id: "brain-tumor-detection",
        name: "Brain Tumor Detection",
        category: "Medical AI Research",
        description: "An AI-based research project exploring brain tumor detection through medical imaging.",
        url: "https://asad-aziz-brain-tumor-detection.hf.space/",
        desktopImage: "/projects/brain-tumor-detection-desktop.webp",
        mobileImage: "/projects/brain-tumor-detection-mobile.webp",
        accentColor: "#0095b6",
        badgeBg: "rgba(0, 149, 182, 0.12)",
        badgeText: "#00738d",
      },
    ],
  },
  {
    id: "marketing-creative",
    category: "Marketing & Creative",
    label: "Launch Campaigns",
    tone: "light",
    art: "aurora",
    seed: 5,
    action: "more",
    labelPlacement: "top-left",
    summary: "Full-funnel product launches, interactive motion assets, and conversion-focused brand storytelling.",
    files: [
      { name: "Hero Key Visuals", meta: "4K · 16 renders", art: "aurora" },
      { name: "Paid Social System", meta: "24 variants", art: TECONZ_SKY_STREAK },
      { name: "Go-To-Market Brief.pdf", meta: "PDF · 2.1 MB" },
    ],
  },
  {
    id: "fintech-platform",
    category: "Web & Commerce",
    label: "Fintech Portal",
    tone: "light",
    art: "glacier",
    seed: 19,
    action: "more",
    labelPlacement: "bottom-left",
    summary: "Real-time treasury dashboards, onboarding flows, and multi-currency settlement interfaces.",
    files: [
      { name: "Treasury Workspace", meta: "React · Live grid", art: TECONZ_COBALT_STREAK },
      { name: "KYC Onboarding", meta: "14 flows", art: "glacier" },
      { name: "Security Audit.pdf", meta: "PDF · 880 KB" },
    ],
  },
  {
    id: "cloud-automation",
    category: "Software & AI",
    label: "Cloud & Automation",
    tone: "dark",
    art: TECONZ_ICE_MARBLE,
    seed: 23,
    action: "more",
    labelPlacement: "top-right",
    summary: "Zero-downtime platform engineering, telemetry pipelines, and AI-assisted support triage.",
    files: [
      { name: "Telemetry Engine", meta: "120k events/s", art: TECONZ_NEURAL_MARBLE },
      { name: "Triage Classifier", meta: "98.1% precision", art: TECONZ_SKY_STREAK },
      { name: "Runbook.md", meta: "Docs · 24 KB" },
    ],
  },
  {
    id: "brand-growth",
    category: "Marketing & Creative",
    label: "Brand Systems",
    tone: "light",
    art: TECONZ_SKY_STREAK,
    seed: 31,
    action: "more",
    labelPlacement: "top-left",
    summary: "Cohesive identity guidelines, 3D glass iconography, and scalable web typography.",
    files: [
      { name: "3D Glass Monogram", meta: "SVG · Vector pack", art: TECONZ_COBALT_STREAK },
      { name: "Editorial Motion", meta: "12 presets", art: "aurora" },
      { name: "Brand Guidelines.pdf", meta: "PDF · 5.6 MB" },
    ],
  },
]

const CATEGORIES: WorkCategory[] = [
  "All",
  "Web & Commerce",
  "Marketing & Creative",
  "Software & AI",
]

export function TeconzWork() {
  const router = useRouter()
  const [activeCategory, setActiveCategory] = React.useState<WorkCategory>("All")
  const [expandedFolderId, setExpandedFolderId] = React.useState<string | null>(null)
  const [folderWidth, setFolderWidth] = React.useState(320)
  const expandedPanelRef = React.useRef<HTMLElement>(null)
  const selectedBannerRef = React.useRef<HTMLDivElement>(null)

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

  const expandedProject = filteredProjects.find(
    (project) => project.id === expandedFolderId && project.liveProjects?.length,
  )

  React.useEffect(() => {
    if (!selectedFile) return
    const t = window.setTimeout(() => {
      selectedBannerRef.current?.scrollIntoView({ behavior: "smooth", block: "center" })
    }, 80)
    return () => window.clearTimeout(t)
  }, [selectedFile])

  React.useEffect(() => {
    if (!expandedProject) return
    const t = window.setTimeout(() => {
      expandedPanelRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" })
    }, 120)
    return () => window.clearTimeout(t)
  }, [expandedProject])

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
      <main className="relative z-10 mx-auto w-full max-w-[1320px] flex-1 px-4 pb-16 pt-28 sm:px-8 sm:pb-20 sm:pt-32 lg:px-12 lg:pt-36">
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
                  onClick={() => setActiveCategory(category)}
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
                files={project.files}
                open={project.liveProjects ? expandedFolderId === project.id : undefined}
                onOpenChange={(isOpen) => {
                  if (project.liveProjects) {
                    setExpandedFolderId(isOpen ? project.id : null)
                  }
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
                onFileSelect={(file) =>
                  setSelectedFile({
                    folder: project.label,
                    summary: project.summary,
                    file,
                  })
                }
              />
              <p className="mt-4 max-w-[300px] text-[13.5px] leading-[1.45] text-[#414c60]">
                {project.summary}
              </p>
            </div>
          ))}
        </section>

        {/* Expanded Live Project Cards */}
        {expandedProject?.liveProjects ? (
          <section
            ref={expandedPanelRef}
            data-gf-keep-open="true"
            aria-label={`${expandedProject.label} live projects`}
            className="mt-10 rounded-[24px] border border-white/85 bg-white/45 p-4 shadow-[inset_0_1px_1px_rgba(255,255,255,0.95),0_24px_56px_-22px_rgba(16,56,142,0.2)] backdrop-blur-2xl sm:mt-12 sm:rounded-[28px] sm:p-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/75 pb-4 sm:pb-5">
              <div>
                <p className="text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#0755ff]">
                  {expandedProject.label} · {expandedProject.liveProjects.length} Live Projects
                </p>
                <h2 className="mt-1 text-[22px] font-bold tracking-[-0.03em] text-[#020c20] sm:text-[28px]">
                  Featured Case Previews
                </h2>
              </div>
              <button
                type="button"
                aria-label={`Close ${expandedProject.label} projects`}
                onClick={() => setExpandedFolderId(null)}
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/90 bg-white/80 text-[#414c60] shadow-sm transition-colors hover:bg-white hover:text-[#020c20] sm:h-10 sm:w-10"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {expandedProject.liveProjects.map((item) => (
                <article
                  key={item.id}
                  className="group relative flex flex-col overflow-hidden rounded-[24px] border border-white/90 bg-white/70 shadow-[inset_0_1px_1px_rgba(255,255,255,0.95),0_18px_40px_-18px_rgba(16,56,142,0.2)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[inset_0_1px_1px_rgba(255,255,255,1),0_26px_52px_-18px_rgba(7,85,255,0.24)]"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent via-white to-transparent"
                  />

                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${item.name} live website`}
                    className="relative block aspect-[16/10] w-full overflow-hidden border-b border-white/80 bg-[#eaf1fc]"
                  >
                    <Image
                      src={item.desktopImage}
                      alt={`${item.name} live website preview`}
                      width={1280}
                      height={800}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-white/0 via-white/10 to-white/25 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    />
                    <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/85 bg-white/85 text-[#020c20] shadow-sm backdrop-blur-md transition-transform duration-300 group-hover:scale-105">
                      <ExternalLink className="h-3.5 w-3.5" strokeWidth={2} />
                    </span>
                  </a>

                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-semibold tracking-[0.02em]"
                        style={{
                          backgroundColor: item.badgeBg,
                          color: item.badgeText,
                        }}
                      >
                        {item.category}
                      </span>
                    </div>

                    <h3 className="mt-3 text-[18px] font-semibold leading-snug tracking-[-0.02em] text-[#020c20]">
                      {item.name}
                    </h3>

                    <p
                      title={item.description}
                      className="mt-1.5 truncate text-[13.5px] leading-[1.45] text-[#414c60]"
                    >
                      {item.description}
                    </p>

                    <div className="mt-auto pt-4">
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[12px] px-4 py-2.5 text-[13.5px] font-semibold text-white shadow-sm transition-all duration-200 hover:opacity-95 active:scale-[0.99]"
                        style={{ backgroundColor: item.accentColor }}
                      >
                        <span>Visit Live Project</span>
                        <ExternalLink className="h-3.5 w-3.5" strokeWidth={2} />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ) : null}

        {/* Interactive Hint */}
        <p className="mt-12 text-center font-mono text-[11px] uppercase tracking-[0.18em] text-[#414c60]/80">
          Hover to lean · Click to open · + to add · ··· for options
        </p>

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
      </main>
      <style>{`
        .teconz-folder--web-commerce .gf-back {
          background-color: #cbe5ff;
          background-image: url('/folders/web-commerce-tab.webp');
          background-size: 100% 40%;
          background-position: center top;
          background-repeat: no-repeat;
        }
        .teconz-folder--web-commerce .gf-tint {
          background: linear-gradient(155deg, rgba(178, 217, 255, 0.88) 0%, rgba(214, 235, 255, 0.9) 42%, rgba(246, 250, 255, 0.96) 100%);
        }
      `}</style>
      <TeconzFooter />
    </div>
  )
}
