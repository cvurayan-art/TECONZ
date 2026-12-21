import type { Metadata } from "next"
import { TeconzHero } from "@/components/home/Hero/Hero"
import ServicesExplorer from "@/components/home/ServicesExplorer/ServicesExplorer"
import TeconzProcess from "@/components/TeconzProcess"
import WhyTeconz from "@/components/home/WhyTeconz/WhyTeconz"
import StudioSection from "@/components/home/StudioSection/StudioSection"
import ContactSection from "@/components/home/ContactSection/ContactSection"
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

const HOME_TITLE = "Web Development, Digital Marketing & AI Automation | TECONZ"
const HOME_DESCRIPTION =
  "TECONZ builds websites and Shopify stores, runs digital campaigns and automates sales workflows. Explore our work and discuss your project with our team."

export const metadata: Metadata = buildMetadata({
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  path: "/",
  ogImageAlt: "TECONZ — Web Development, Digital Marketing & AI Automation",
})

export default function Home() {
  const homeUrl = absoluteUrl("/")

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      buildOrganizationNode({
        includeFounders: true,
        description: HOME_DESCRIPTION,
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
        "@type": "WebPage",
        "@id": `${homeUrl}#webpage`,
        url: homeUrl,
        name: HOME_TITLE,
        description: HOME_DESCRIPTION,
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
      <TeconzHero />
      <ServicesExplorer />
      <WhyTeconz />
      <section id="process" className="w-full bg-[#f6f9ff]">
        <TeconzProcess />
      </section>
      <StudioSection />
      <ContactSection />
    </>
  )
}
