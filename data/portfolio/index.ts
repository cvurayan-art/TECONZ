import type { WorkCategory, WorkProject } from "@/types/portfolio"
import { WEB_COMMERCE_FOLDER } from "./web-commerce"
import { SOFTWARE_AI_FOLDER } from "./software-ai"
import { PERFORMANCE_MARKETING_FOLDER } from "./performance-marketing"
import { SEO_GEO_AEO_FOLDER } from "./seo-geo-aeo"
import { AUTOMATION_TOOLS_FOLDER } from "./automation-tools"
import { BRAND_SYSTEMS_META, BRAND_SYSTEMS_PROJECTS } from "./brand-systems"

export const BRAND_SYSTEMS_FOLDER: WorkProject = {
  id: BRAND_SYSTEMS_META.id,
  category: "Marketing & Creative",
  label: BRAND_SYSTEMS_META.label,
  tone: "light",
  art: "none",
  seed: 31,
  frontTint:
    "radial-gradient(ellipse 85% 65% at 0% 0%, rgba(189, 217, 255, 0.94), transparent 70%), radial-gradient(ellipse 85% 65% at 100% 0%, rgba(214, 234, 255, 0.94), transparent 70%), linear-gradient(155deg, rgba(189, 217, 255, 0.88) 0%, rgba(214, 234, 255, 0.88) 38%, rgba(240, 247, 255, 0.95) 76%, rgba(225, 239, 255, 0.96) 100%)",
  inkColor: "#071C42",
  inkSoftColor: "#526781",
  action: "more",
  labelPlacement: "bottom-left",
  summary: BRAND_SYSTEMS_META.description,
  files: BRAND_SYSTEMS_PROJECTS.map((item) => ({
    name: item.title,
    meta: item.category,
    image: item.thumbnail,
  })),
  brandProjects: BRAND_SYSTEMS_PROJECTS,
}

export const WORK_PROJECTS: WorkProject[] = [
  WEB_COMMERCE_FOLDER,
  SOFTWARE_AI_FOLDER,
  PERFORMANCE_MARKETING_FOLDER,
  SEO_GEO_AEO_FOLDER,
  AUTOMATION_TOOLS_FOLDER,
  BRAND_SYSTEMS_FOLDER,
]

export const WORK_CATEGORIES: WorkCategory[] = [
  "All",
  "Web & Commerce",
  "Marketing & Creative",
  "Software & AI",
]
