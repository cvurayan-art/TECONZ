import type { Metadata } from "next"
import { TeconzContact } from "@/components/contact/TeconzContact/TeconzContact"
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

export const metadata: Metadata = buildMetadata({
  title: CONTACT_TITLE,
  description: CONTACT_DESCRIPTION,
  path: "/contact",
  ogImageAlt: "Contact TECONZ — Discuss Your Project",
})

export default function ContactPage() {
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
      <TeconzContact />
    </>
  )
}
