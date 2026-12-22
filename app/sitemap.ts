import type { MetadataRoute } from "next"
import { CASE_STUDIES } from "@/data/portfolio/caseStudies"
import { SERVICE_DETAILS } from "@/data/services/serviceDetails"
import { LEADERS } from "@/data/team/leaders"
import { absoluteUrl } from "@/lib/seo"

const WORK_GALLERY_IMAGES = [
  "/portfolio/brand-systems/present-panic/02-about-brand.webp",
  "/portfolio/brand-systems/present-panic/05-campaign-celebration.webp",
  "/portfolio/brand-systems/present-panic/06-campaign-discovery.webp",
  "/portfolio/brand-systems/present-panic/07-campaign-lifestyle.webp",
  "/portfolio/brand-systems/social-media-creatives/01-fitness-hero.webp",
  "/portfolio/brand-systems/social-media-creatives/03-minimal-product-posts-1.webp",
  "/portfolio/brand-systems/social-media-creatives/04-minimal-product-posts-2.webp",
  "/portfolio/brand-systems/social-media-creatives/06-campaign-outdoor-creatives.webp",
] as const

export default function sitemap(): MetadataRoute.Sitemap {
  const coreRoutes = ["/", "/services", "/work", "/about", "/contact"]
  const teamRoutes = LEADERS.map((leader) => `/team/${leader.slug}`)
  const serviceRoutes = SERVICE_DETAILS.map(
    (service) => `/services/${service.slug}`
  )
  const workRoutes = CASE_STUDIES.map((study) => `/work/${study.slug}`)

  const allRoutes = [
    ...coreRoutes,
    ...teamRoutes,
    ...serviceRoutes,
    ...workRoutes,
  ]

  const workImages = Array.from(new Set(WORK_GALLERY_IMAGES.map(absoluteUrl)))

  return allRoutes.map((route) => ({
    url: absoluteUrl(route),
    ...(route === "/work" ? { images: workImages } : {}),
  }))
}
