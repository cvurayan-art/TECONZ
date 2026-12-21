import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"
import { CASE_STUDIES } from "@/data/portfolio/caseStudies"
import { SERVICE_DETAILS } from "@/data/services/serviceDetails"
import { LEADERS } from "@/data/team/leaders"

const VALID_TEAM_SLUGS = new Set<string>(LEADERS.map((l) => l.slug))
const VALID_SERVICE_SLUGS = new Set<string>(SERVICE_DETAILS.map((s) => s.slug))
const VALID_WORK_SLUGS = new Set<string>(CASE_STUDIES.map((c) => c.slug))

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  if (pathname.startsWith("/team/")) {
    const slug = pathname.slice("/team/".length)
    if (!slug || slug.includes("/") || !VALID_TEAM_SLUGS.has(slug)) {
      return NextResponse.rewrite(new URL("/__not_found", request.url), {
        status: 404,
      })
    }
  } else if (pathname.startsWith("/services/")) {
    const slug = pathname.slice("/services/".length)
    if (!slug || slug.includes("/") || !VALID_SERVICE_SLUGS.has(slug)) {
      return NextResponse.rewrite(new URL("/__not_found", request.url), {
        status: 404,
      })
    }
  } else if (pathname.startsWith("/work/")) {
    const slug = pathname.slice("/work/".length)
    if (!slug || slug.includes("/") || !VALID_WORK_SLUGS.has(slug)) {
      return NextResponse.rewrite(new URL("/__not_found", request.url), {
        status: 404,
      })
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/team/:path*", "/services/:path*", "/work/:path*"],
}
