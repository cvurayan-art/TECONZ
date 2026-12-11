"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowRight, Code2, Layers, Megaphone, Sparkles, X } from "lucide-react"
import GlassFolder, {
  type ArtRecipe,
  type FolderFile,
} from "@/components/ui/glass-folder-cards"

type WorkCategory = "All" | "Web & Commerce" | "Marketing & Creative" | "Software & AI"

type WorkProject = {
  id: string
  category: Exclude<WorkCategory, "All">
  label: string
  meta?: string
  tone: "light" | "dark"
  art: "aurora" | "glacier" | ArtRecipe
  seed: number
  action: "add" | "more"
  labelPlacement: "bottom-left" | "top-left" | "top-right"
  files: FolderFile[]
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
    action: "add",
    labelPlacement: "bottom-left",
    summary: "High-converting storefronts, modular design systems, and sub-second Next.js commerce builds.",
    files: [
      { name: "Storefront Architecture", meta: "Next.js · 99 Lighthouse", art: TECONZ_SKY_STREAK },
      { name: "Checkout Flow v3", meta: "Figma · 28 screens", art: "glacier" },
      { name: "Design Tokens.json", meta: "JSON · 42 KB" },
      { name: "Edge Cache Spec.pdf", meta: "PDF · 1.4 MB" },
    ],
  },
  {
    id: "software-ai",
    category: "Software & AI",
    label: "AI Copilot Suite",
    tone: "dark",
    art: TECONZ_NEURAL_MARBLE,
    seed: 14,
    action: "more",
    labelPlacement: "top-right",
    summary: "Production LLM workflows, retrieval pipelines, and autonomous internal ops tooling.",
    files: [
      { name: "Agent Orchestrator", meta: "TypeScript · v2.4", art: TECONZ_ICE_MARBLE },
      { name: "Vector Retrieval Lab", meta: "Eval · 96.4% recall", art: TECONZ_COBALT_STREAK },
      { name: "Latency Benchmarks.csv", meta: "CSV · 310 KB" },
      { name: "API Contract.md", meta: "Spec · 18 KB" },
    ],
  },
  {
    id: "marketing-creative",
    category: "Marketing & Creative",
    label: "Launch Campaigns",
    tone: "light",
    art: "aurora",
    seed: 5,
    action: "add",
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
    action: "add",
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
  const [selectedFile, setSelectedFile] = React.useState<{
    folder: string
    summary: string
    file: FolderFile
  } | null>(null)

  const filteredProjects =
    activeCategory === "All"
      ? WORK_PROJECTS
      : WORK_PROJECTS.filter((project) => project.category === activeCategory)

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
      <main className="relative z-10 mx-auto w-full max-w-[1320px] flex-1 px-5 pb-20 pt-48 sm:px-8 md:pt-36 lg:px-12">
        {/* Page Hero Intro */}
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-[680px]">
            <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#0049e1]">
              Selected Work &amp; Case Archives
            </p>
            <h1 className="mt-4 text-[42px] font-bold leading-[1.02] tracking-[-0.045em] text-[#020c20] sm:text-[56px] lg:text-[64px]">
              Crafted systems.
              <br />
              <span className="text-[#0755ff]">Built by Teconz.</span>
            </h1>
            <p className="mt-5 max-w-[540px] text-[17px] leading-[1.52] tracking-[-0.02em] text-[#414c60] sm:text-[18px]">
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
                    "cursor-pointer rounded-full px-4 py-2 text-[13.5px] font-medium transition-all duration-200",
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
          className="mt-12 grid grid-cols-1 items-end justify-items-center gap-x-10 gap-y-12 md:grid-cols-2 xl:grid-cols-3"
        >
          {filteredProjects.map((project, index) => (
            <div
              key={project.id}
              className="flex flex-col items-center text-center"
            >
              <GlassFolder
                label={project.label}
                meta={project.meta}
                tone={project.tone}
                art={project.art}
                seed={project.seed}
                action={project.action}
                labelPlacement={project.labelPlacement}
                width={320}
                appearDelay={index * 110}
                files={project.files}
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

        {/* Interactive Hint */}
        <p className="mt-12 text-center font-mono text-[11px] uppercase tracking-[0.18em] text-[#414c60]/80">
          Hover to lean · Click to open · + to add · ··· for options
        </p>

        {/* Selected Deliverable Preview Banner */}
        {selectedFile ? (
          <div className="mx-auto mt-8 flex max-w-[780px] flex-col items-start justify-between gap-4 rounded-[22px] border border-white/90 bg-white/75 p-5 shadow-[0_18px_40px_-16px_rgba(16,56,142,0.22),inset_0_1px_1px_rgba(255,255,255,0.95)] backdrop-blur-xl sm:flex-row sm:items-center sm:px-6">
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
            <div className="flex shrink-0 items-center gap-2 self-end sm:self-center">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-[11px] bg-[#0755ff] px-4 py-2.5 text-[13.5px] font-medium text-white shadow-[0_10px_18px_-6px_rgba(7,85,255,0.45)] transition-colors hover:bg-[#0047ed]"
              >
                <span>Start a Project</span>
                <ArrowRight className="h-4 w-4" strokeWidth={2} />
              </Link>
              <button
                type="button"
                aria-label="Close deliverable preview"
                onClick={() => setSelectedFile(null)}
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#dce5f5] bg-white/80 text-[#414c60] transition-colors hover:text-[#020c20]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        ) : null}
      </main>

      {/* Bottom 3-Column Strip matching Home page */}
      <nav
        aria-label="Core capabilities"
        className="relative z-10 grid w-full grid-cols-1 border-t border-white/85 bg-white/90 px-6 backdrop-blur-xl sm:grid-cols-3 sm:px-[6.4%]"
      >
        <Link
          href="/services#web-commerce"
          className="flex items-center justify-center gap-3 py-5 text-[15px] font-medium tracking-[-0.02em] text-[#020c20] transition-colors hover:text-[#0755ff] sm:py-6"
        >
          <Layers className="h-5 w-5 text-[#0755ff]" strokeWidth={1.7} />
          <span>Web &amp; Commerce</span>
        </Link>
        <Link
          href="/services#marketing-creative"
          className="flex items-center justify-center gap-3 border-t border-[#dfe5ec] py-5 text-[15px] font-medium tracking-[-0.02em] text-[#020c20] transition-colors hover:text-[#0755ff] sm:border-l sm:border-t-0 sm:py-6"
        >
          <Megaphone className="h-5 w-5 text-[#0755ff]" strokeWidth={1.7} />
          <span>Marketing &amp; Creative</span>
        </Link>
        <Link
          href="/services#software-ai"
          className="flex items-center justify-center gap-3 border-t border-[#dfe5ec] py-5 text-[15px] font-medium tracking-[-0.02em] text-[#020c20] transition-colors hover:text-[#0755ff] sm:border-l sm:border-t-0 sm:py-6"
        >
          <Code2 className="h-5 w-5 text-[#0755ff]" strokeWidth={1.7} />
          <span>Software &amp; AI</span>
        </Link>
      </nav>
    </div>
  )
}
