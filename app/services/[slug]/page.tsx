import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { ServiceDetailView } from "@/components/services/ServiceDetailView"
import {
  getServiceDetailBySlug,
  SERVICE_DETAILS,
} from "@/data/services/serviceDetails"
import {
  absoluteUrl,
  buildBreadcrumbNode,
  buildMetadata,
  buildOrganizationNode,
  buildWebsiteNode,
  ORG_ID,
  safeJsonLd,
  WEBSITE_ID,
} from "@/lib/seo"

type PageProps = {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return SERVICE_DETAILS.map((service) => ({ slug: service.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const service = getServiceDetailBySlug(slug)
  if (!service) return {}

  return buildMetadata({
    title: service.title,
    description: service.description,
    path: `/services/${service.slug}`,
    ogImagePath: `/api/og?title=${encodeURIComponent(service.serviceType)}&subtitle=${encodeURIComponent(service.pillarLabel)}`,
    ogImageAlt: `${service.serviceType} — TECONZ`,
  })
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params
  const service = getServiceDetailBySlug(slug)
  if (!service) {
    notFound()
  }

  const pageUrl = absoluteUrl(`/services/${service.slug}`)
  const serviceId = `${pageUrl}#service`

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      buildOrganizationNode({ includeFounders: false }),
      buildWebsiteNode(),
      {
        "@type": "Service",
        "@id": serviceId,
        name: service.serviceType,
        serviceType: service.serviceType,
        description: service.description,
        url: pageUrl,
        provider: { "@id": ORG_ID },
      },
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: service.title,
        description: service.description,
        isPartOf: { "@id": WEBSITE_ID },
        mainEntity: { "@id": serviceId },
      },
      buildBreadcrumbNode(
        [
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: service.serviceType, path: `/services/${service.slug}` },
        ],
        pageUrl
      ),
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }}
      />
      <ServiceDetailView service={service} />
    </>
  )
}
