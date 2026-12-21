import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { LeaderProfileView } from "@/components/team/LeaderProfileView"
import { getLeaderBySlug, LEADERS } from "@/data/team/leaders"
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
  return LEADERS.map((leader) => ({ slug: leader.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const leader = getLeaderBySlug(slug)
  if (!leader) return {}

  return buildMetadata({
    title: leader.pageTitle,
    description: leader.metaDescription,
    path: `/team/${leader.slug}`,
    ogImagePath: `/api/og?title=${encodeURIComponent(leader.name)}&subtitle=${encodeURIComponent(leader.ogSubtitle)}`,
    ogImageAlt: `${leader.name} — ${leader.visibleRole}`,
    ogType: "profile",
  })
}

export default async function TeamMemberPage({ params }: PageProps) {
  const { slug } = await params
  const leader = getLeaderBySlug(slug)
  if (!leader) {
    notFound()
  }

  const profileUrl = absoluteUrl(`/team/${leader.slug}`)

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      buildOrganizationNode({ includeFounders: false }),
      buildWebsiteNode(),
      {
        "@type": "ProfilePage",
        "@id": `${profileUrl}#webpage`,
        url: profileUrl,
        name: leader.pageTitle,
        description: leader.metaDescription,
        isPartOf: { "@id": WEBSITE_ID },
        mainEntity: {
          "@type": "Person",
          "@id": `${profileUrl}#person`,
          name: leader.name,
          url: profileUrl,
          jobTitle: leader.schemaJobTitle,
          worksFor: { "@id": ORG_ID },
        },
      },
      buildBreadcrumbNode(
        [
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
          { name: leader.name, path: `/team/${leader.slug}` },
        ],
        profileUrl
      ),
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }}
      />
      <LeaderProfileView leader={leader} />
    </>
  )
}
