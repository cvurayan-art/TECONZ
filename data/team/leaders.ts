export type LeaderSlug = "rayan-qazalbash" | "asad-aziz" | "danish-ali"

export type LeaderProfile = {
  slug: LeaderSlug
  name: string
  initials: string
  shortRole: "Founder" | "Co-Founder" | "CEO"
  visibleRole: string
  schemaJobTitle: "Founder" | "Co-Founder" | "Chief Executive Officer"
  isFounder: boolean
  pageTitle: string
  metaDescription: string
  opening: string
  focus: string
  bioNote: string
  ogSubtitle: string
}

export const LEADERS: readonly LeaderProfile[] = [
  {
    slug: "rayan-qazalbash",
    name: "Rayan Qazalbash",
    initials: "RQ",
    shortRole: "Founder",
    visibleRole: "Founder of TECONZ",
    schemaJobTitle: "Founder",
    isFounder: true,
    pageTitle: "Rayan Qazalbash | Founder of TECONZ",
    metaDescription:
      "Meet Rayan Qazalbash, founder of TECONZ, and learn how the studio brings website development, marketing and AI automation together.",
    opening:
      "Rayan Qazalbash founded TECONZ with Asad Aziz. The studio brings website development, marketing and AI automation together under one team.",
    focus: "Product Vision & Brand Architecture",
    bioNote:
      "Sets TECONZ's creative direction and system standards—turning early concepts into distinctive, high-converting digital flagships.",
    ogSubtitle: "Founder of TECONZ",
  },
  {
    slug: "asad-aziz",
    name: "Asad Aziz",
    initials: "AA",
    shortRole: "Co-Founder",
    visibleRole: "Co-Founder of TECONZ",
    schemaJobTitle: "Co-Founder",
    isFounder: true,
    pageTitle: "Asad Aziz | Co-Founder of TECONZ",
    metaDescription:
      "Meet Asad Aziz, co-founder of TECONZ, and explore the studio’s work in e-commerce, software development and automation.",
    opening:
      "Asad Aziz co-founded TECONZ with Rayan Qazalbash. The studio builds online stores, develops software and helps businesses automate repetitive work.",
    focus: "Software Engineering & AI Systems",
    bioNote:
      "Architects TECONZ's full-stack web platforms, interactive interfaces, and practical AI pipelines built for speed and scale.",
    ogSubtitle: "Co-Founder of TECONZ",
  },
  {
    slug: "danish-ali",
    name: "Danish Ali",
    initials: "DA",
    shortRole: "CEO",
    visibleRole: "Chief Executive Officer (CEO) of TECONZ",
    schemaJobTitle: "Chief Executive Officer",
    isFounder: false,
    pageTitle: "Danish Ali | CEO of TECONZ",
    metaDescription:
      "Meet Danish Ali, CEO of TECONZ, and learn about the agency’s work in web development, digital marketing and AI automation.",
    opening:
      "Danish Ali is the Chief Executive Officer of TECONZ, the web development, digital marketing and AI automation agency founded by Rayan Qazalbash and Asad Aziz.",
    focus: "Growth Strategy & Studio Operations",
    bioNote:
      "Leads client partnerships, campaign execution, and delivery velocity so every project ships cleanly with measurable outcomes.",
    ogSubtitle: "Chief Executive Officer (CEO) of TECONZ",
  },
] as const

export function getLeaderBySlug(slug: string): LeaderProfile | undefined {
  return LEADERS.find((leader) => leader.slug === slug)
}
