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

type CampaignStrategyCard = {
  id: string
  title: string
  category: string
  image: string
  imageWidth: number
  imageHeight: number
  alt: string
  caption: string
  summary: string
  detailTitle: string
  detail: string
  test: string
  frameGradient: string
}

type UiuxScreen = {
  label: string
  image: string
  imageWidth: number
  imageHeight: number
  viewport?: [number, number, number, number]
  alt: string
}

type UiuxProject = {
  id: string
  title: string
  category: string
  summary: string
  detailTitle: string
  detail: string
  notes: string
  disclosure: string
  frameGradient: string
  screens: UiuxScreen[]
}

type WorkProject = {
  id: string
  category: Exclude<WorkCategory, "All">
  label: string
  meta?: string
  tone: "light" | "dark"
  art: "aurora" | "glacier" | "none" | ArtRecipe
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
  campaignProjects?: CampaignStrategyCard[]
  uiuxProjects?: UiuxProject[]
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
    label: "Performance Marketing",
    tone: "light",
    art: "none",
    seed: 5,
    action: "more",
    labelPlacement: "top-left",
    summary: "Paid social campaigns, creative testing and seasonal promotions for e-commerce brands.",
    files: [
      {
        name: "LiftAXO",
        meta: "Meta Ads · Creative analysis",
        image: "/images/portfolio/performance-marketing/liftaxo.webp",
      },
      {
        name: "VoltaBeam",
        meta: "Meta Ads · Creative test plan",
        image: "/images/portfolio/performance-marketing/voltabeam.webp",
      },
      {
        name: "Present Panic",
        meta: "Meta Ads · Seasonal campaign",
        image: "/images/portfolio/performance-marketing/present-panic.webp",
      },
    ],
    campaignProjects: [
      {
        id: "pm-liftaxo",
        title: "LiftAXO",
        category: "Meta Ads · Creative analysis",
        image: "/images/portfolio/performance-marketing/liftaxo.webp",
        imageWidth: 976,
        imageHeight: 1220,
        alt: "LiftAXO static ad concept showing a phone on the gym floor and a magnetic bag on a rack.",
        caption: "Static ad concept",
        summary:
          "The gym demo had a lower click-through rate than a first-person ad, yet earned more per pound spent.",
        detailTitle: "Which ad earned more per pound spent?",
        detail:
          "For 1–31 October 2026, the LiftAXO portfolio reports 4.71× purchase ROAS for the gym demo and 1.25× for the first-person ad (POV 1). These figures apply to those two Meta ads only. The static concept shown here is a separate creative.",
        test: "Retest both ads with the same audience, budget and offer before moving more spend to the gym demo.",
        frameGradient: "linear-gradient(140deg, #e9f5ff, #d6e5f9)",
      },
      {
        id: "pm-voltabeam",
        title: "VoltaBeam",
        category: "Meta Ads · Creative test plan",
        image: "/images/portfolio/performance-marketing/voltabeam.webp",
        imageWidth: 1020,
        imageHeight: 1020,
        alt: "VoltaBeam ad showing a magnetic work light illuminating a car engine from under the bonnet.",
        caption: "Automotive ad creative",
        summary:
          "A proposed test compares two uses for a hands-free work light, from home maintenance to roadside repairs.",
        detailTitle: "Routine maintenance or a roadside repair?",
        detail:
          "The ad shows the light attached to the car so a driver can see the engine and use both hands for tools. The same benefit could matter during a breakdown.",
        test: "Compare a driveway maintenance ad with a roadside repair ad. Keep the UK audience, offer and product page the same, then compare cost per purchase.",
        frameGradient: "linear-gradient(140deg, #ebf3fa, #d6e1f1)",
      },
      {
        id: "pm-present-panic",
        title: "Present Panic",
        category: "Meta Ads · Seasonal campaign",
        image: "/images/portfolio/performance-marketing/present-panic.webp",
        imageWidth: 976,
        imageHeight: 1220,
        alt: "Present Panic Christmas creative showing a shopper browsing gifts on a laptop.",
        caption: "Christmas campaign creative",
        summary:
          "A Christmas campaign for UK gift shoppers, with a proposed quiz to narrow the choice to five to ten gifts.",
        detailTitle: "Does a shorter gift list help shoppers choose?",
        detail:
          "The Christmas campaign focused on shoppers who know their budget but need help choosing a present. A Gift Finder could suggest five to ten ideas based on the recipient, their interests and the shopper’s budget.",
        test: "Split traffic from the same ad between the Gift Finder and a standard collection. Keep products and prices consistent. Compare orders per 100 visitors and revenue per visitor.",
        frameGradient: "linear-gradient(140deg, #e8f9ff, #cde7fa)",
      },
    ],
  },
  {
    id: "fintech-platform",
    category: "Web & Commerce",
    label: "UI/UX & App Design",
    tone: "light",
    art: "none",
    seed: 19,
    action: "more",
    labelPlacement: "bottom-left",
    summary: "Mobile banking and trading concepts, plus an interactive project planner.",
    files: [
      { name: "Wise Business", meta: "Banking · Independent UI concept", image: "/images/portfolio/ui-ux-app-design/wise-calculator-comparison.webp" },
      { name: "Binance", meta: "Trading · Independent UI concept", image: "/images/portfolio/ui-ux-app-design/binance-ui-concept.webp" },
      { name: "TECONZ Project Explorer", meta: "Web design · Interactive planner", image: "/images/portfolio/ui-ux-app-design/teconz-explorer-desktop.webp" },
    ],
    uiuxProjects: [
      {
        id: "uiux-wise-study",
        title: "Wise Business",
        category: "Banking · Independent UI concept",
        summary: "A mobile calculator puts the exchange rate, transfer fee and expected arrival in one view.",
        detailTitle: "What will the recipient get?",
        detail: "The two amount fields sit together so the sender can compare pounds and rand. The fee and delivery estimate appear just above the final action.",
        notes: "Switch between the design and the browser build to compare the chart labels, vertical spacing and bottom navigation.",
        disclosure: "Independent interface study. No affiliation with Wise. All values are illustrative.",
        frameGradient: "linear-gradient(145deg, #eaf0f9, #c6dcf7)",
        screens: [
          {
            label: "Design",
            image: "/images/portfolio/ui-ux-app-design/wise-calculator-comparison.webp",
            imageWidth: 833,
            imageHeight: 806,
            viewport: [490, 44, 315, 684],
            alt: "Wise Business design study showing a GBP to ZAR transfer calculator with a rate chart, fee and arrival estimate.",
          },
          {
            label: "Browser build",
            image: "/images/portfolio/ui-ux-app-design/wise-calculator-comparison.webp",
            imageWidth: 833,
            imageHeight: 806,
            viewport: [52, 49, 351, 749],
            alt: "Local browser implementation of the transfer calculator with a fixed bottom navigation bar.",
          },
        ],
      },
      {
        id: "uiux-binance-study",
        title: "Binance",
        category: "Trading · Independent UI concept",
        summary: "A dark mobile dashboard separates the balance, market activity and shortcuts into distinct sections.",
        detailTitle: "How do you scan a busy dashboard?",
        detail: "The summary takes the top spot. A two-column grid then groups market movement, card features and payment shortcuts so each section has a clear focus.",
        notes: "Yellow marks the selected navigation item and the primary action. Short labels and a small chart keep the market card compact.",
        disclosure: "Independent interface study. No affiliation with Binance. All values are illustrative.",
        frameGradient: "linear-gradient(150deg, #e3edf8, #afc3db)",
        screens: [
          {
            label: "Dashboard",
            image: "/images/portfolio/ui-ux-app-design/binance-ui-concept.webp",
            imageWidth: 442,
            imageHeight: 903,
            alt: "Binance interface study with a dark dashboard, market chart, action tiles and bottom navigation.",
          },
        ],
      },
      {
        id: "uiux-teconz-planner",
        title: "TECONZ Project Explorer",
        category: "Web design · Interactive planner",
        summary: "Visitors choose a goal, explore a three-step plan and download the outline for their team.",
        detailTitle: "Where should a new project start?",
        detail: "The planner starts with three goals. Visitors can choose to build a website, grow sales or automate work. Each choice opens a different outline with expandable steps.",
        notes: "On a phone, the introduction sits above the planner. On desktop, they sit side by side. Both layouts keep the download action next to the steps.",
        disclosure: "TECONZ in-house project. Screens captured from the component running locally.",
        frameGradient: "linear-gradient(140deg, #eafaff, #badbff)",
        screens: [
          {
            label: "Mobile",
            image: "/images/portfolio/ui-ux-app-design/teconz-explorer-planner.webp",
            imageWidth: 780,
            imageHeight: 1776,
            alt: "TECONZ mobile project planner with three goal tabs and an expanded step for mapping the visitor journey.",
          },
          {
            label: "Desktop",
            image: "/images/portfolio/ui-ux-app-design/teconz-explorer-desktop.webp",
            imageWidth: 2880,
            imageHeight: 1614,
            alt: "TECONZ desktop planner with an introduction on the left and the three steps on the right.",
          },
        ],
      },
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

function UxShot({ screen, bare = false }: { screen: UiuxScreen; bare?: boolean }) {
  const [x, y, w, h] = screen.viewport ?? [0, 0, screen.imageWidth, screen.imageHeight]
  const screenEl = (
    <div
      className={`uxs-screen${w > h ? " uxs-screen--land" : ""}`}
      style={{ "--ratio": w / h } as React.CSSProperties}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={screen.image}
        alt={screen.alt}
        loading="lazy"
        decoding="async"
        draggable={false}
        style={{
          width: `${(100 * screen.imageWidth) / w}%`,
          height: `${(100 * screen.imageHeight) / h}%`,
          left: `${(-100 * x) / w}%`,
          top: `${(-100 * y) / h}%`,
        }}
      />
    </div>
  )
  return bare ? screenEl : <div className="uxs-card">{screenEl}</div>
}

export function TeconzWork() {
  const router = useRouter()
  const [activeCategory, setActiveCategory] = React.useState<WorkCategory>("All")
  const [expandedFolderId, setExpandedFolderId] = React.useState<string | null>(null)
  const [activeStrategy, setActiveStrategy] = React.useState<CampaignStrategyCard | null>(null)
  const [folderWidth, setFolderWidth] = React.useState(320)
  const expandedPanelRef = React.useRef<HTMLElement>(null)
  const selectedBannerRef = React.useRef<HTMLDivElement>(null)
  const modalCloseButtonRef = React.useRef<HTMLButtonElement>(null)
  const modalDialogRef = React.useRef<HTMLDivElement>(null)
  const strategyTriggerRef = React.useRef<HTMLElement | null>(null)
  const [activeUx, setActiveUx] = React.useState<UiuxProject | null>(null)
  const [uxView, setUxView] = React.useState(0)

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
    (project) =>
      project.id === expandedFolderId &&
      Boolean(
        project.liveProjects?.length ||
          project.campaignProjects?.length ||
          project.uiuxProjects?.length,
      ),
  )

  const visibleStrategy = expandedProject?.campaignProjects ? activeStrategy : null
  const visibleUx = expandedProject?.uiuxProjects ? activeUx : null

  const closeUxModal = React.useCallback(() => {
    setActiveUx(null)
    const trigger = strategyTriggerRef.current
    if (trigger) {
      window.requestAnimationFrame(() => {
        trigger.focus({ preventScroll: true })
      })
    }
  }, [])

  React.useEffect(() => {
    if (!visibleUx) return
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
        closeUxModal()
      }
    }
    window.addEventListener("keydown", onModalKeyDown, true)
    return () => {
      window.cancelAnimationFrame(focusTimer)
      window.removeEventListener("keydown", onModalKeyDown, true)
      document.body.style.overflow = prevOverflow
    }
  }, [visibleUx, closeUxModal])

  const closeStrategyModal = React.useCallback(() => {
    setActiveStrategy(null)
    const trigger = strategyTriggerRef.current
    if (trigger) {
      window.requestAnimationFrame(() => {
        trigger.focus({ preventScroll: true })
      })
    }
  }, [])

  React.useEffect(() => {
    if (!visibleStrategy) return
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
        closeStrategyModal()
      }
    }
    window.addEventListener("keydown", onModalKeyDown, true)
    return () => {
      window.cancelAnimationFrame(focusTimer)
      window.removeEventListener("keydown", onModalKeyDown, true)
      document.body.style.overflow = prevOverflow
    }
  }, [visibleStrategy, closeStrategyModal])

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
                    setActiveStrategy(null)
                    setActiveUx(null)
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
                open={
                  project.liveProjects || project.campaignProjects || project.uiuxProjects
                    ? expandedFolderId === project.id
                    : undefined
                }
                onOpenChange={(isOpen) => {
                  if (project.liveProjects || project.campaignProjects || project.uiuxProjects) {
                    if (!isOpen) {
                      setActiveStrategy(null)
                      setActiveUx(null)
                    }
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
                onFileSelect={(file, fileIndex) => {
                  if (project.uiuxProjects?.[fileIndex]) {
                    setExpandedFolderId(project.id)
                    setUxView(0)
                    setActiveUx(project.uiuxProjects[fileIndex])
                    return
                  }
                  if (project.campaignProjects?.[fileIndex]) {
                    setExpandedFolderId(project.id)
                    setActiveStrategy(project.campaignProjects[fileIndex])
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

        {/* Expanded Performance Marketing Campaign Cards */}
        {expandedProject?.campaignProjects ? (
          <section
            ref={expandedPanelRef}
            data-gf-keep-open="true"
            aria-labelledby="pm-showcase-heading"
            className="mt-10 rounded-[22px] border border-white p-3.5 shadow-[0_25px_50px_-30px_rgba(9,39,88,0.26),0_4px_12px_rgba(19,72,130,0.045)] backdrop-blur-2xl sm:mt-12 sm:rounded-[32px] sm:p-8"
            style={{
              background:
                "linear-gradient(125deg, rgba(247, 251, 255, 0.92), rgba(251, 253, 255, 0.93) 65%, rgba(240, 247, 255, 0.88))",
            }}
          >
            <div className="flex items-center justify-between gap-3.5 px-1 pb-5 pt-1 sm:px-0.5 sm:pb-6 sm:pt-0">
              <div>
                <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-[0.11em] text-[#165ea3]">
                  TECONZ &nbsp; / &nbsp; PORTFOLIO
                </p>
                <h2
                  id="pm-showcase-heading"
                  className="text-[clamp(22px,3.4vw,39px)] font-bold leading-[1.08] tracking-[-0.046em] text-[#061f45]"
                >
                  {expandedProject.label}
                </h2>
              </div>
              <button
                type="button"
                aria-label={`Close ${expandedProject.label} projects`}
                onClick={() => {
                  setActiveStrategy(null)
                  setExpandedFolderId(null)
                }}
                className="grid h-11 w-11 shrink-0 cursor-pointer place-items-center rounded-full border border-[#0d2b53]/15 bg-white text-[#0d2b53] shadow-[0_2px_4px_rgba(13,43,83,0.04)] transition-colors hover:bg-[#e5f1ff] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1372cf]"
              >
                <X className="h-5 w-5" strokeWidth={1.8} />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-[22px]">
              {expandedProject.campaignProjects.map((item) => (
                <article
                  key={item.id}
                  className="flex min-w-0 flex-col overflow-hidden rounded-[22px] border border-[#dce9f8] bg-white shadow-[0_8px_24px_-16px_rgba(22,55,99,0.18)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_36px_-18px_rgba(16,57,108,0.22)]"
                >
                  <div
                    className="m-[7px] grid h-[clamp(225px,76vw,320px)] grid-cols-[minmax(0,1fr)] grid-rows-[minmax(0,1fr)] place-items-center overflow-hidden rounded-[16px] px-1.5 py-4 md:h-[clamp(220px,24vw,296px)]"
                    style={{ background: item.frameGradient }}
                  >
                    <Image
                      src={item.image}
                      alt={item.alt}
                      width={item.imageWidth}
                      height={item.imageHeight}
                      unoptimized
                      loading="lazy"
                      className="block h-auto max-h-full w-auto max-w-full rounded-[9px] object-contain shadow-[0_8px_18px_-7px_rgba(1,22,45,0.31)]"
                    />
                  </div>

                  <div className="flex flex-1 flex-col items-start px-[21px] pb-[21px] pt-[14px]">
                    <p className="text-[12px] font-semibold leading-[1.4] tracking-[0.015em] text-[#165ea3]">
                      {item.category}
                    </p>
                    <h3 className="mb-2 mt-[5px] text-[24px] font-bold leading-[1.12] tracking-[-0.047em] text-[#061f45] sm:text-[26px]">
                      {item.title}
                    </h3>
                    <p className="flex-1 text-[15px] leading-[1.47] text-[#394e68]">
                      {item.summary}
                    </p>
                    <button
                      type="button"
                      aria-haspopup="dialog"
                      aria-label={`View ${item.title} strategy`}
                      onClick={(event) => {
                        strategyTriggerRef.current = event.currentTarget
                        setActiveStrategy(item)
                      }}
                      className="group/btn mt-5 flex min-h-[44px] w-full cursor-pointer items-center justify-between gap-2 border-t border-[#e2ecf8] pt-3 text-[14px] font-semibold text-[#095cac] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1372cf]"
                    >
                      <span>View strategy</span>
                      <span
                        aria-hidden="true"
                        className="grid h-[30px] w-[30px] place-items-center rounded-full bg-[#e2f1ff] text-[17px] leading-none text-[#095cac] transition-colors duration-200 group-hover/btn:bg-[#095cac] group-hover/btn:text-white"
                      >
                        ↗
                      </span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ) : null}

        {/* Expanded UI/UX & App Design Projects */}
        {expandedProject?.uiuxProjects ? (
          <section
            ref={expandedPanelRef}
            data-gf-keep-open="true"
            aria-labelledby="ux-showcase-heading"
            className="mt-10 rounded-[22px] border border-white p-3.5 shadow-[0_25px_50px_-30px_rgba(9,39,88,0.26),0_4px_12px_rgba(19,72,130,0.045)] backdrop-blur-2xl sm:mt-12 sm:rounded-[32px] sm:p-8"
            style={{
              background:
                "linear-gradient(125deg, rgba(247, 251, 255, 0.92), rgba(251, 253, 255, 0.93) 65%, rgba(240, 247, 255, 0.88))",
            }}
          >
            <div className="flex items-center justify-between gap-3.5 px-1 pb-5 pt-1 sm:px-0.5 sm:pb-6 sm:pt-0">
              <div>
                <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-[0.11em] text-[#165ea3]">
                  TECONZ &nbsp; / &nbsp; PORTFOLIO
                </p>
                <h2
                  id="ux-showcase-heading"
                  className="text-[clamp(22px,3.4vw,39px)] font-bold leading-[1.08] tracking-[-0.046em] text-[#061f45]"
                >
                  {expandedProject.label}
                </h2>
              </div>
              <button
                type="button"
                aria-label={`Close ${expandedProject.label} projects`}
                onClick={() => {
                  setActiveUx(null)
                  setExpandedFolderId(null)
                }}
                className="grid h-11 w-11 shrink-0 cursor-pointer place-items-center rounded-full border border-[#0d2b53]/15 bg-white text-[#0d2b53] shadow-[0_2px_4px_rgba(13,43,83,0.04)] transition-colors hover:bg-[#e5f1ff] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1372cf]"
              >
                <X className="h-5 w-5" strokeWidth={1.8} />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-[22px]">
              {expandedProject.uiuxProjects.map((item) => (
                <article
                  key={item.id}
                  className="flex min-w-0 flex-col overflow-hidden rounded-[22px] border border-[#dce9f8] bg-white shadow-[0_8px_24px_-16px_rgba(22,55,99,0.18)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_36px_-18px_rgba(16,57,108,0.22)]"
                >
                  <div
                    className="relative m-[7px] h-[clamp(330px,92vw,410px)] overflow-hidden rounded-[16px] px-2.5 py-[22px] md:h-[clamp(314px,29vw,380px)]"
                    style={{ background: item.frameGradient }}
                  >
                    <UxShot screen={item.screens[0]} />
                  </div>
                  <div className="flex flex-1 flex-col items-start px-[21px] pb-[21px] pt-[14px]">
                    <p className="text-[12px] font-semibold leading-[1.4] tracking-[0.015em] text-[#165ea3]">
                      {item.category}
                    </p>
                    <h3 className="mb-2 mt-[5px] text-[23px] font-bold leading-[1.1] tracking-[-0.047em] text-[#061f45] md:text-[clamp(19px,1.9vw,25px)]">
                      {item.title}
                    </h3>
                    <p className="flex-1 text-[15px] leading-[1.47] text-[#394e68]">
                      {item.summary}
                    </p>
                    <button
                      type="button"
                      aria-haspopup="dialog"
                      aria-label={`View ${item.title} project`}
                      onClick={(event) => {
                        strategyTriggerRef.current = event.currentTarget
                        setUxView(0)
                        setActiveUx(item)
                      }}
                      className="group/btn mt-5 flex min-h-[44px] w-full cursor-pointer items-center justify-between gap-2 border-t border-[#e2ecf8] pt-3 text-[14px] font-semibold text-[#095cac] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1372cf]"
                    >
                      <span>View project</span>
                      <span
                        aria-hidden="true"
                        className="grid h-[30px] w-[30px] place-items-center rounded-full bg-[#e2f1ff] text-[17px] leading-none text-[#095cac] transition-colors duration-200 group-hover/btn:bg-[#095cac] group-hover/btn:text-white"
                      >
                        ↗
                      </span>
                    </button>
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
                <h2
                  id="pm-strategy-detail-title"
                  className="mb-2 mt-[5px] text-[24px] font-bold leading-[1.12] tracking-[-0.047em] text-[#061f45] min-[821px]:text-[26px]"
                >
                  {visibleStrategy.title}
                </h2>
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
          </div>
        </div>
      ) : null}

      {/* UI/UX & App Design Project Detail Modal */}
      {visibleUx ? (
        <div
          data-gf-keep-open="true"
          onClick={(event) => {
            if (event.target === event.currentTarget) closeUxModal()
          }}
          className="fixed inset-0 z-50 grid place-items-center bg-[#031a36]/58 p-3 backdrop-blur-[7px] sm:p-5"
        >
          <div
            ref={modalDialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="ux-detail-title"
            className="relative max-h-[92dvh] w-full max-w-[min(860px,94vw)] overflow-y-auto rounded-[26px] bg-[#f8fbff] text-[#061f45] shadow-[0_16px_40px_rgba(1,29,65,0.18)] max-[820px]:max-w-[min(92vw,500px)]"
          >
            <button
              ref={modalCloseButtonRef}
              type="button"
              aria-label="Close details"
              onClick={closeUxModal}
              className="absolute right-[15px] top-[15px] z-10 grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-[#0d2b53]/15 bg-white text-[#0d2b53] shadow-[0_2px_4px_rgba(13,43,83,0.04)] transition-colors hover:bg-[#e5f1ff] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1372cf]"
            >
              <X className="h-5 w-5" strokeWidth={1.8} />
            </button>

            {(() => {
              const screen = visibleUx.screens[Math.min(uxView, visibleUx.screens.length - 1)]
              const landscape = screen.viewport
                ? screen.viewport[2] > screen.viewport[3]
                : screen.imageWidth > screen.imageHeight
              return (
                <div
                  className={
                    landscape
                      ? "block px-5 pb-[22px] pt-[62px] min-[821px]:px-8 min-[821px]:pb-8 min-[821px]:pt-[58px]"
                      : "block px-5 pb-[22px] pt-[62px] min-[821px]:grid min-[821px]:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] min-[821px]:gap-[22px] min-[821px]:px-8 min-[821px]:pb-8 min-[821px]:pt-[58px]"
                  }
                >
                  <figure className={`m-0 flex min-w-0 flex-col text-center ${landscape ? "gap-2.5" : "gap-[18px]"}`}>
                    <div
                      key={`${visibleUx.id}-${uxView}`}
                      className={`uxs-area ${landscape ? "uxs-area--land" : ""}`}
                    >
                      <UxShot screen={screen} bare />
                    </div>
                    <div role="group" aria-label="Available views" className="flex justify-center gap-1">
                      {visibleUx.screens.map((s, i) =>
                        visibleUx.screens.length > 1 ? (
                          <button
                            key={s.label}
                            type="button"
                            aria-pressed={i === uxView}
                            onClick={() => {
                              setUxView(i)
                              if (modalDialogRef.current) modalDialogRef.current.scrollTop = 0
                            }}
                            className={`flex min-h-[44px] cursor-pointer items-center rounded-[24px] px-[11px] text-[13px] font-semibold min-[821px]:px-4 ${
                              i === uxView ? "bg-[#0b3974] text-white" : "bg-[#e8eff8] text-[#154475]"
                            }`}
                          >
                            {s.label}
                          </button>
                        ) : (
                          <span
                            key={s.label}
                            className="flex min-h-[44px] items-center rounded-[24px] bg-[#e8eff8] px-4 text-[13px] font-semibold text-[#154475]"
                          >
                            {s.label}
                          </span>
                        ),
                      )}
                    </div>
                  </figure>

                  <div className={landscape ? "mt-4" : "mt-6 min-[821px]:mt-0"}>
                    <p className="text-[12px] font-semibold leading-[1.4] tracking-[0.015em] text-[#165ea3]">
                      {visibleUx.category}
                    </p>
                    <h2
                      id="ux-detail-title"
                      className="mb-2 mt-[5px] text-[24px] font-bold leading-[1.12] tracking-[-0.047em] text-[#061f45] min-[821px]:text-[26px]"
                    >
                      {visibleUx.title}
                    </h2>
                    <h3 className="mb-1.5 mt-4 text-[18px] font-bold leading-[1.3] tracking-[-0.02em]">
                      {visibleUx.detailTitle}
                    </h3>
                    <p className="text-[15px] leading-[1.47] text-[#394e68]">{visibleUx.detail}</p>
                    <h3 className="mb-1.5 mt-4 text-[18px] font-bold leading-[1.3] tracking-[-0.02em]">
                      Design details
                    </h3>
                    <p className="text-[15px] leading-[1.47] text-[#394e68]">{visibleUx.notes}</p>
                    <p className="mt-4 border-t border-[#dce5f3] pt-3 text-[12px] leading-[1.5] text-[#52637d]">
                      {visibleUx.disclosure}
                    </p>
                  </div>
                </div>
              )
            })()}
          </div>
        </div>
      ) : null}

      <style>{`
        .uxs-area {
          display: grid;
          place-items: center;
          width: 100%;
          height: clamp(300px, 52svh, 470px);
          container-type: size;
        }
        .uxs-area--land { height: min(50vw, 245px); }
        @media (min-width: 821px) {
          .uxs-area { height: clamp(312px, 61vh, 560px); }
          .uxs-area--land { height: min(35vh, 318px); }
        }
        .uxs-card { width: 100%; height: 100%; container-type: size; display: grid; place-items: center; }
        .uxs-screen {
          display: block;
          overflow: hidden;
          position: relative;
          width: min(98cqw, calc(99cqh * var(--ratio)));
          aspect-ratio: var(--ratio);
          border-radius: 7.5% / 3.5%;
          background: #151d29;
          box-shadow: 0 0 0 2px #132239, 0 0 0 4px #a4b2c7, 0 0 0 5px #f4f9ff, 0 17px 25px -5px rgba(2, 23, 53, 0.28);
        }
        .uxs-screen--land { border-radius: 10px; box-shadow: 0 3px 15px rgba(9, 41, 85, 0.21); }
        .uxs-screen img { display: block; position: absolute; max-width: none; max-height: none; object-fit: fill; border-radius: 0; box-shadow: none; }
        .teconz-folder--fintech-platform .gf-back {
          background: #d8e8f7;
        }
        .teconz-folder--fintech-platform .gf-back::before {
          content: "";
          position: absolute;
          inset: 0 0 auto 0;
          width: 100%;
          height: 40%;
          background: #d8e8f7 url('/images/portfolio/ui-ux-app-design/04-ui-controls.webp') center top / 100% 100% no-repeat;
          pointer-events: none;
        }
        .teconz-folder--fintech-platform .gf-back-sheen { display: none; }
        .teconz-folder--fintech-platform .gf-tint {
          background:
            radial-gradient(ellipse 74% 49% at 5% 28%, rgba(194, 214, 235, 0.75), transparent 88%),
            radial-gradient(ellipse 59% 47% at 100% 44%, rgba(188, 213, 236, 0.77), transparent 94%),
            linear-gradient(145deg, #d0dae6 19%, #f7fbff 45%, #fff 61%, #edf3fa 89%, #fbfdff);
        }
        .teconz-folder--fintech-platform .gf-front-rim path { stroke: #ffffff; }
        .teconz-folder--fintech-platform .gf-label {
          left: 29px;
          bottom: 32px;
          max-width: 220px;
          align-items: center;
          gap: 6px;
        }
        .teconz-folder--fintech-platform .gf-title {
          color: #0a2345;
          font-weight: 700;
          letter-spacing: -0.025em;
          white-space: nowrap;
          overflow: visible;
          text-overflow: clip;
        }
        .teconz-folder--fintech-platform .gf-meta { color: #455d79; font-weight: 600; text-align: center; }
        .teconz-folder--fintech-platform .gf-key--more {
          color: #112847;
          background: linear-gradient(145deg, #fff 8%, #f5f9ff 44%, #d9e4f0 90%);
          box-shadow:
            inset 0 1.7px 2.4px #fff,
            inset 0 -1.2px 2px rgba(87, 111, 146, 0.1),
            0 6px 14.6px rgba(25, 49, 77, 0.18),
            0 1px 1.7px rgba(25, 44, 67, 0.19);
        }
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
        .teconz-folder--marketing-creative .gf-back {
          background: #c7e6ff;
        }
        .teconz-folder--marketing-creative .gf-back::before {
          content: "";
          position: absolute;
          inset: 0 0 auto 0;
          width: 100%;
          height: 40%;
          background: #c7e6ff url('/images/portfolio/performance-marketing/performance-marketing-blue.webp') center top / 100% 100% no-repeat;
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
          left: 29px;
          top: 45px;
          right: auto;
          bottom: auto;
          max-width: 284px;
          align-items: center;
          gap: 6px;
        }
        .teconz-folder--marketing-creative .gf-title {
          color: #061f45;
          font-size: 17.8px;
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
      `}</style>
      <TeconzFooter />
    </div>
  )
}
