import type { MetadataRoute } from "next"
import { CASE_STUDIES } from "@/data/portfolio/caseStudies"
import { SERVICE_DETAILS } from "@/data/services/serviceDetails"
import { LEADERS } from "@/data/team/leaders"
import { absoluteUrl } from "@/lib/seo"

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

  return allRoutes.map((route) => ({
    url: absoluteUrl(route),
  }))
}
