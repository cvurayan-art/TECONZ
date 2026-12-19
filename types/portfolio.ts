import type * as React from "react"
import type { ArtRecipe, FolderFile } from "@/components/work/FolderCards/GlassFolderCards"
import type { BrandSystemProject } from "@/data/portfolio/brand-systems"

export type WorkCategory = "All" | "Web & Commerce" | "Marketing & Creative" | "Software & AI"

export type LiveProjectCard = {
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

export type CampaignStrategyCard = {
  id: string
  title: string
  category: string
  url?: string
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
  analyticsImage?: string
  analyticsWidth?: number
  analyticsHeight?: number
  analyticsAlt?: string
  analyticsCaption?: string
}

export type SeoProject = {
  id: string
  title: string
  subtitle: string
  category: string
  image: string
  imageWidth: number
  imageHeight: number
  alt: string
  description: string
  features: string[]
  tags: string[]
}

export type AutomationProject = {
  id: string
  title: string
  category: string
  image: string
  imageWidth: number
  imageHeight: number
  alt: string
  description: string
  tags: string[]
}

export type WorkProject = {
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
  seoProjects?: SeoProject[]
  automationProjects?: AutomationProject[]
  brandProjects?: BrandSystemProject[]
  summary: string
}
