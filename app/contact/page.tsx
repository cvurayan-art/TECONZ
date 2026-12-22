import type { Metadata } from "next"
import { TeconzContact } from "@/components/contact/TeconzContact/TeconzContact"
import { parseServiceSlug, type ServiceSlug } from "@/data/services/services"
import {
  absoluteUrl,
  buildMetadata,
  buildOrganizationNode,
  buildWebsiteNode,
  ORG_ID,
  safeJsonLd,
  WEBSITE_ID,
} from "@/lib/seo"

const CONTACT_TITLE = "Contact TECONZ | Discuss Your Project"
const CONTACT_DESCRIPTION =
  "Send a note to TECONZ for websites, Shopify stores, creative growth campaigns, and custom AI solutions."

export const instant = false

export const metadata: Metadata = buildMetadata({
  title: CONTACT_TITLE,
  description: CONTACT_DESCRIPTION,
  path: "/contact",
  ogImageAlt: "Contact TECONZ — Discuss Your Project",
})

function resolveInitialService(
  raw: string | string[] | undefined
): ServiceSlug | "" {
  if (typeof raw !== "string") return ""
  return parseServiceSlug(raw)
}

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string | string[] }>
}) {
  const params = await searchParams
  const initialService = resolveInitialService(params?.service)
  const contactUrl = absoluteUrl("/contact")

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      buildOrganizationNode({ includeFounders: true }),
      buildWebsiteNode(),
      {
        "@type": "ContactPage",
        "@id": `${contactUrl}#webpage`,
        url: contactUrl,
        name: CONTACT_TITLE,
        description: CONTACT_DESCRIPTION,
        isPartOf: { "@id": WEBSITE_ID },
        mainEntity: { "@id": ORG_ID },
      },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }}
      />
      <TeconzContact initialService={initialService} />
    </>
  )
}
