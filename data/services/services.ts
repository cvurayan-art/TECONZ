import { WEB_COMMERCE_FOLDER } from "@/data/portfolio/web-commerce"

export type ServiceSlug = "web-commerce" | "marketing-creative" | "software-ai"
export type ServiceIconKey = "globe" | "trendingUp" | "workflow"
export type ProcessIconKey = "compass" | "layers" | "rocket"

export type ServiceShowcase = {
  name: string
  caption: string
  image: string
  imageWidth: number
  imageHeight: number
  imageAlt: string
  actionLabel: string
  href?: string
  browserUrl?: string
  presentation: "browser" | "creative" | "diagram"
  modalSummary: string
}

export type ServicePillarData = {
  id: ServiceSlug
  desktopLabel: string
  mobileLabel: string
  badge: string
  headline: string
  description: string
  iconKey: ServiceIconKey
  deliverables: readonly [string, string, string]
  ctaLabel: string
  showcase: ServiceShowcase
}

export type ServiceProcessStep = {
  step: string
  title: string
  detail: string
  iconKey: ProcessIconKey
}

const LIFTAXO_URL =
  WEB_COMMERCE_FOLDER.liveProjects?.find((p) => p.id === "liftaxo")?.url ??
  "https://liftaxo.com/"

export const SERVICE_PILLARS: readonly ServicePillarData[] = [
  {
    id: "web-commerce",
    desktopLabel: "Launch a website",
    mobileLabel: "Build a site",
    badge: "01 / WEB & COMMERCE",
    headline: "Make it easy to buy from your store.",
    description:
      "We design websites and online stores around the steps your customers take, from discovery to checkout.",
    iconKey: "globe",
    deliverables: [
      "Business websites and landing pages",
      "Shopify stores and checkout flows",
      "Technical SEO and speed checks",
    ],
    ctaLabel: "Plan my website",
    showcase: {
      name: "LiftAXO",
      caption: "Fitness store",
      image: "/portfolio/web-commerce/projects/liftaxo-desktop.webp",
      imageWidth: 1280,
      imageHeight: 800,
      imageAlt:
        "Desktop storefront screenshot of LiftAXO showing hero messaging, product imagery, and navigation.",
      actionLabel: "View store",
      href: LIFTAXO_URL,
      browserUrl: "liftaxo.com",
      presentation: "browser",
      modalSummary:
        "Modern e-commerce storefront designed for LiftAXO fitness gear with direct navigation from hero to product collection.",
    },
  },
  {
    id: "marketing-creative",
    desktopLabel: "Grow my sales",
    mobileLabel: "Grow sales",
    badge: "02 / MARKETING & CREATIVE",
    headline: "Show customers why your product matters.",
    description:
      "We turn a product benefit into an ad, then carry that message through to the landing page.",
    iconKey: "trendingUp",
    deliverables: [
      "Paid social campaigns and creative tests",
      "Brand identity and launch assets",
      "SEO, GEO and AEO",
    ],
    ctaLabel: "Plan my campaign",
    showcase: {
      name: "VoltaBeam",
      caption: "Meta ad creative",
      image: "/portfolio/performance-marketing/projects/voltabeam.webp",
      imageWidth: 1020,
      imageHeight: 1020,
      imageAlt:
        "VoltaBeam ad creative showing a magnetic work light illuminating a car engine bay with key product feature callouts.",
      actionLabel: "View project",
      presentation: "creative",
      modalSummary:
        "Paid social ad creative for VoltaBeam highlighting hands-free magnetic mounting and lighting in real-world automotive repair.",
    },
  },
  {
    id: "software-ai",
    desktopLabel: "Automate work",
    mobileLabel: "Automate",
    badge: "03 / SOFTWARE & AI",
    headline: "Give your team fewer manual tasks.",
    description:
      "We connect your tools so orders, replies and status updates move between them automatically.",
    iconKey: "workflow",
    deliverables: [
      "WhatsApp and CRM workflows",
      "AI assistants with human review",
      "Custom dashboards and client portals",
    ],
    ctaLabel: "Map my workflow",
    showcase: {
      name: "WhatsApp orders",
      caption: "n8n workflow",
      image: "/portfolio/automation-tools/projects/whatsapp-order-automation.webp",
      imageWidth: 1024,
      imageHeight: 576,
      imageAlt:
        "Static workflow architecture example showing a WhatsApp ordering flow connected to n8n webhook, router, confirmation, and SQLite steps.",
      actionLabel: "View project",
      presentation: "diagram",
      modalSummary:
        "Example n8n workflow linking incoming WhatsApp order messages to structured confirmation, storage, and status-update steps.",
    },
  },
] as const

export const PROCESS_STEPS: readonly ServiceProcessStep[] = [
  {
    step: "01",
    title: "Scope",
    detail:
      "We agree on one clear outcome, map the key user path, and put deliverables in writing.",
    iconKey: "compass",
  },
  {
    step: "02",
    title: "Review",
    detail:
      "You inspect working pages and flows early while layout, copy, and edge cases are easy to adjust.",
    iconKey: "layers",
  },
  {
    step: "03",
    title: "Launch",
    detail:
      "We verify responsive layouts, tracking, and handoff so your team can run the system smoothly.",
    iconKey: "rocket",
  },
] as const

export const SERVICE_LABELS: Record<ServiceSlug, string> = {
  "web-commerce": "Web & Commerce",
  "marketing-creative": "Marketing & Creative",
  "software-ai": "Software & AI",
}

export function parseServiceSlug(value: string | null | undefined): ServiceSlug | "" {
  if (
    value === "web-commerce" ||
    value === "marketing-creative" ||
    value === "software-ai"
  ) {
    return value
  }
  return ""
}
