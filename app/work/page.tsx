import type { Metadata } from "next"
import { TeconzWork } from "@/components/work/Portfolio/TeconzWork"
import {
  absoluteUrl,
  buildMetadata,
  buildOrganizationNode,
  buildWebsiteNode,
  ORG_ID,
  safeJsonLd,
  WEBSITE_ID,
} from "@/lib/seo"

const WORK_TITLE = "Projects & Case Studies | TECONZ"
const WORK_DESCRIPTION =
  "Explore interactive TECONZ project folders and case studies across Web & Commerce, Marketing & Creative, and Software & AI."

export const metadata: Metadata = buildMetadata({
  title: WORK_TITLE,
  description: WORK_DESCRIPTION,
  path: "/work",
  ogImageAlt: "TECONZ — Projects & Case Studies",
})

export default function WorkPage() {
  const workUrl = absoluteUrl("/work")

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      buildOrganizationNode({ includeFounders: true }),
      buildWebsiteNode(),
      {
        "@type": "CollectionPage",
        "@id": `${workUrl}#webpage`,
        url: workUrl,
        name: WORK_TITLE,
        description: WORK_DESCRIPTION,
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
      <TeconzWork />
    </>
  )
}
