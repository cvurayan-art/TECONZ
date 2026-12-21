import type { Metadata } from "next"
import { TeconzServices } from "@/components/services/TeconzServices/TeconzServices"
import {
  absoluteUrl,
  buildMetadata,
  buildOrganizationNode,
  buildWebsiteNode,
  ORG_ID,
  safeJsonLd,
  WEBSITE_ID,
} from "@/lib/seo"

const SERVICES_TITLE = "Web, Marketing & AI Services | TECONZ"
const SERVICES_DESCRIPTION =
  "Web & Commerce, Marketing & Creative, and Software & AI systems engineered by TECONZ—from Next.js websites and Shopify stores to Meta Ads, SEO/AEO/GEO, and n8n automation."

export const metadata: Metadata = buildMetadata({
  title: SERVICES_TITLE,
  description: SERVICES_DESCRIPTION,
  path: "/services",
  ogImageAlt: "TECONZ — Web, Marketing & AI Services",
})

export default function ServicesPage() {
  const servicesUrl = absoluteUrl("/services")

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      buildOrganizationNode({ includeFounders: true }),
      buildWebsiteNode(),
      {
        "@type": "CollectionPage",
        "@id": `${servicesUrl}#webpage`,
        url: servicesUrl,
        name: SERVICES_TITLE,
        description: SERVICES_DESCRIPTION,
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": ORG_ID },
      },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }}
      />
      <TeconzServices />
    </>
  )
}
