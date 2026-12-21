import type { Metadata } from "next"
import { TeconzAbout } from "@/components/about/TeconzAbout/TeconzAbout"
import { LEADERS } from "@/data/team/leaders"
import {
  absoluteUrl,
  buildMetadata,
  buildOrganizationNode,
  buildWebsiteNode,
  ORG_ID,
  safeJsonLd,
  SITE_ORIGIN,
  WEBSITE_ID,
} from "@/lib/seo"

const ABOUT_TITLE = "TECONZ Founders & CEO | About the Team"
const ABOUT_DESCRIPTION =
  "Meet Rayan Qazalbash, founder of TECONZ, Asad Aziz, co-founder, and Danish Ali, CEO. Learn about the team behind our web, marketing and AI work."

export const metadata: Metadata = buildMetadata({
  title: ABOUT_TITLE,
  description: ABOUT_DESCRIPTION,
  path: "/about",
  ogImageAlt: "TECONZ Founders & CEO — Rayan Qazalbash, Asad Aziz, Danish Ali",
})

export default function AboutPage() {
  const aboutUrl = absoluteUrl("/about")

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      buildOrganizationNode({
        includeFounders: true,
        description: ABOUT_DESCRIPTION,
      }),
      buildWebsiteNode(),
      ...LEADERS.map((leader) => ({
        "@type": "Person",
        "@id": `${SITE_ORIGIN}/team/${leader.slug}#person`,
        name: leader.name,
        url: `${SITE_ORIGIN}/team/${leader.slug}`,
        jobTitle: leader.schemaJobTitle,
        worksFor: { "@id": ORG_ID },
      })),
      {
        "@type": "AboutPage",
        "@id": `${aboutUrl}#webpage`,
        url: aboutUrl,
        name: ABOUT_TITLE,
        description: ABOUT_DESCRIPTION,
        isPartOf: { "@id": WEBSITE_ID },
        mainEntity: { "@id": ORG_ID },
        mentions: LEADERS.map((leader) => ({
          "@id": `${SITE_ORIGIN}/team/${leader.slug}#person`,
        })),
      },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }}
      />
      <TeconzAbout />
    </>
  )
}
