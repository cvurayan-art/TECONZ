import type { Metadata } from "next"

export const SITE_ORIGIN = "https://www.teconz.com"
export const SITE_NAME = "TECONZ"
export const COMPANY_EMAIL = "contact@teconz.com"
export const COMPANY_LOGO_URL = `${SITE_ORIGIN}/apple-icon.png`

export type CompanySocialPlatform = "linkedin" | "instagram" | "facebook" | "x"

export type CompanySocialLink = {
  platform: CompanySocialPlatform
  label: string
  url: string
}

/**
 * Verified official TECONZ company social accounts only.
 * Leave empty until official company URLs are confirmed by the owner.
 * Personal team social URLs must never be added here.
 */
export const COMPANY_SOCIAL_LINKS: readonly CompanySocialLink[] = []

/**
 * Official verified TECONZ X handle (e.g. "@teconz") when confirmed.
 * Undefined when no official X account is verified.
 */
export const OFFICIAL_X_HANDLE: string | undefined = undefined

export function absoluteUrl(path: string): string {
  if (!path || path === "/") return `${SITE_ORIGIN}/`
  const normalized = path.startsWith("/") ? path : `/${path}`
  return `${SITE_ORIGIN}${normalized}`
}

export function safeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c")
}

export type BuildMetadataInput = {
  title: string
  description: string
  path: string
  ogImagePath?: string
  ogImageAlt: string
  ogType?: "website" | "article" | "profile"
}

export function buildMetadata({
  title,
  description,
  path,
  ogImagePath,
  ogImageAlt,
  ogType = "website",
}: BuildMetadataInput): Metadata {
  const canonicalUrl = absoluteUrl(path)
  const imageUrl = absoluteUrl(ogImagePath ?? `/api/og?title=${encodeURIComponent(title)}`)

  return {
    metadataBase: new URL(SITE_ORIGIN),
    title: {
      absolute: title,
    },
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      type: ogType,
      url: canonicalUrl,
      siteName: SITE_NAME,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: ogImageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(OFFICIAL_X_HANDLE ? { site: OFFICIAL_X_HANDLE } : {}),
      images: [
        {
          url: imageUrl,
          alt: ogImageAlt,
        },
      ],
    },
  }
}

export const ORG_ID = `${SITE_ORIGIN}/#organization`
export const WEBSITE_ID = `${SITE_ORIGIN}/#website`

export function buildOrganizationNode(options?: {
  includeFounders?: boolean
  description?: string
}) {
  const sameAs = COMPANY_SOCIAL_LINKS.map((item) => item.url)

  return {
    "@type": "Organization",
    "@id": ORG_ID,
    name: SITE_NAME,
    url: `${SITE_ORIGIN}/`,
    logo: COMPANY_LOGO_URL,
    email: COMPANY_EMAIL,
    ...(options?.description ? { description: options.description } : {}),
    ...(sameAs.length > 0 ? { sameAs } : {}),
    ...(options?.includeFounders
      ? {
          founder: [
            { "@id": `${SITE_ORIGIN}/team/rayan-qazalbash#person` },
            { "@id": `${SITE_ORIGIN}/team/asad-aziz#person` },
          ],
        }
      : {}),
  }
}

export function buildWebsiteNode() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: `${SITE_ORIGIN}/`,
    name: SITE_NAME,
    publisher: { "@id": ORG_ID },
  }
}

export function buildBreadcrumbNode(
  items: ReadonlyArray<{ name: string; path: string }>,
  pageUrl: string
) {
  return {
    "@type": "BreadcrumbList",
    "@id": `${pageUrl}#breadcrumb`,
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  }
}
