import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { CaseStudyView } from "@/components/work/Portfolio/CaseStudyView"
import { CASE_STUDIES, getCaseStudyBySlug } from "@/data/portfolio/caseStudies"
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
  return CASE_STUDIES.map((study) => ({ slug: study.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const study = getCaseStudyBySlug(slug)
  if (!study) return {}

  return buildMetadata({
    title: study.metaTitle,
    description: study.metaDescription,
    path: `/work/${study.slug}`,
    ogImagePath: `/api/og?title=${encodeURIComponent(study.title)}&subtitle=${encodeURIComponent(study.projectType)}`,
    ogImageAlt: `${study.title} — ${study.projectType} | TECONZ`,
  })
}

export default async function WorkCaseStudyPage({ params }: PageProps) {
  const { slug } = await params
  const study = getCaseStudyBySlug(slug)
  if (!study) {
    notFound()
  }

  const pageUrl = absoluteUrl(`/work/${study.slug}`)
  const workId = `${pageUrl}#creativework`

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      buildOrganizationNode({ includeFounders: false }),
      buildWebsiteNode(),
      {
        "@type": "CreativeWork",
        "@id": workId,
        name: study.title,
        headline: study.title,
        description: study.metaDescription,
        url: pageUrl,
        image: absoluteUrl(study.heroImage.src),
        creator: { "@id": ORG_ID },
        keywords: study.tags.join(", "),
      },
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: study.metaTitle,
        description: study.metaDescription,
        isPartOf: { "@id": WEBSITE_ID },
        mainEntity: { "@id": workId },
      },
      buildBreadcrumbNode(
        [
          { name: "Home", path: "/" },
          { name: "Work", path: "/work" },
          { name: study.title, path: `/work/${study.slug}` },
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
      <CaseStudyView study={study} />
    </>
  )
}
