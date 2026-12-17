import type { WorkProject } from "@/types/portfolio"

export const SEO_GEO_AEO_FOLDER: WorkProject = {
  id: "seo-geo-aeo",
  category: "Marketing & Creative",
  label: "SEO, GEO & AEO",
  tone: "light",
  art: "none",
  seed: 19,
  frontTint:
    "linear-gradient(145deg, rgba(216, 230, 247, 0.96) 0%, rgba(239, 246, 255, 0.96) 45%, rgba(250, 252, 255, 0.98) 100%)",
  inkColor: "#08234F",
  inkSoftColor: "#65748B",
  action: "more",
  labelPlacement: "bottom-left",
  summary:
    "Search engine optimisation, AI search visibility and answer engine optimisation for modern digital discovery.",
  files: [
    {
      name: "OpenSEO",
      meta: "Search Engine Optimisation",
      image: "/portfolio/seo-geo-aeo/projects/openseo-project.webp",
    },
    {
      name: "GEO-SEO",
      meta: "Generative Engine Optimisation",
      image: "/portfolio/seo-geo-aeo/projects/geo-seo-project.webp",
    },
    {
      name: "SEO + AEO",
      meta: "Answer Engine Optimisation",
      image: "/portfolio/seo-geo-aeo/projects/seo-aeo-project.webp",
    },
  ],
  seoProjects: [
    {
      id: "openseo",
      title: "OpenSEO",
      subtitle: "Open-Source SEO Toolkit",
      category: "Search Engine Optimisation",
      image: "/portfolio/seo-geo-aeo/projects/openseo-project.webp",
      imageWidth: 1024,
      imageHeight: 682,
      alt: "OpenSEO open-source SEO toolkit graphic featuring a 3D blue magnifying glass, search interface, MCP agent badge, and six capability icons.",
      description:
        "An open-source SEO toolkit combining keyword research, rank tracking, competitor analysis and website auditing with AI agent accessibility.",
      features: [
        "Keyword research",
        "Rank tracking",
        "Competitor insights",
        "Backlink analysis",
        "Website audits",
        "AI visibility monitoring",
      ],
      tags: ["OpenSEO", "MCP", "Technical SEO", "Keyword Research", "AI Agents"],
    },
    {
      id: "geo-seo",
      title: "GEO-SEO",
      subtitle: "AI Search Visibility Audit",
      category: "Generative Engine Optimisation",
      image: "/portfolio/seo-geo-aeo/projects/geo-seo-project.webp",
      imageWidth: 1024,
      imageHeight: 682,
      alt: "GEO-SEO AI search visibility audit graphic featuring a 3D blue quotation bubble, audit reports, Claude Code Skill badge, and six audit icons.",
      description:
        "An AI search visibility auditing tool designed to evaluate brand discoverability across generative search platforms and identify technical optimisation opportunities.",
      features: [
        "AI citation analysis",
        "Crawler accessibility",
        "Brand mention monitoring",
        "Structured data analysis",
        "Technical SEO auditing",
        "PDF reporting",
      ],
      tags: ["Claude Code", "GEO", "Technical SEO", "Schema Markup", "AI Search"],
    },
    {
      id: "seo-aeo",
      title: "SEO + AEO",
      subtitle: "AI Search Dashboard",
      category: "Answer Engine Optimisation",
      image: "/portfolio/seo-geo-aeo/projects/seo-aeo-project.webp",
      imageWidth: 1024,
      imageHeight: 682,
      alt: "SEO + AEO AI Search Dashboard graphic featuring ascending 3D blue analytics bars, Graphed MCP label, and six search tracking metrics.",
      description:
        "An analytics dashboard that brings organic search performance and AI-referred traffic together to provide insights into digital visibility and user engagement.",
      features: [
        "AI session tracking",
        "Traffic share analysis",
        "Engagement monitoring",
        "Ad spend analysis",
        "Organic traffic monitoring",
        "Top-performing pages",
      ],
      tags: ["Graphed MCP", "AEO", "SEO Analytics", "AI Traffic", "Data Visualisation"],
    },
  ],
}
