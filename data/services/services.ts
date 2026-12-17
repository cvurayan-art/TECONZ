export type ServiceIconKey = "layers" | "megaphone" | "code2"
export type ProcessIconKey = "sparkles" | "cpu" | "zap"

export type ServicePillarData = {
  id: string
  badge: string
  title: string
  tagline: string
  description: string
  iconKey: ServiceIconKey
  deliverables: string[]
  image: string
  imageAlt: string
}

export type ServiceProcessStep = {
  step: string
  title: string
  detail: string
  iconKey: ProcessIconKey
}

export const SERVICE_PILLARS: ServicePillarData[] = [
  {
    id: "web-commerce",
    badge: "01 · Web & Commerce",
    title: "Fast storefronts & flagship web platforms.",
    tagline: "Sub-second Next.js architecture engineered to convert.",
    description:
      "We architect responsive marketing flagships, headless commerce experiences, and modular component systems where glass-crisp interfaces meet measurable speed.",
    iconKey: "layers",
    deliverables: [
      "Flagship brand & conversion websites",
      "Headless e-commerce & checkout flows",
      "Scalable React / TypeScript design systems",
      "Technical SEO & Core Web Vitals tuning",
    ],
    image: "/images/services/web-commerce-studio.webp",
    imageAlt:
      "Editorial daylight studio photograph of a silver MacBook Pro and iPhone on a concrete desk displaying an e-commerce storefront and shopping cart.",
  },
  {
    id: "marketing-creative",
    badge: "02 · Marketing & Creative",
    title: "Visual identities & launch engines.",
    tagline: "Cohesive storytelling tuned for modern attention.",
    description:
      "From dimensional 3D product visuals and interactive campaign pages to full-funnel launch creative, every touchpoint speaks the same sharp design language.",
    iconKey: "megaphone",
    deliverables: [
      "Brand identity systems & motion direction",
      "3D product renders & interactive hero rigs",
      "Paid social creative & landing experiments",
      "Conversion copywriting & funnel telemetry",
    ],
    image: "/images/services/marketing-creative-studio.webp",
    imageAlt:
      "Bright architectural studio photograph of an aluminum monitor showing light-blue campaign analytics curves alongside printed brand swatches and stationery.",
  },
  {
    id: "software-ai",
    badge: "03 · Software & AI",
    title: "Custom software & practical AI workflows.",
    tagline: "Autonomous tools wired into your real operations.",
    description:
      "We design internal copilots, document retrieval pipelines, and custom full-stack software that take repetitive work off your team cleanly and reliably.",
    iconKey: "code2",
    deliverables: [
      "Custom LLM agents & knowledge retrieval",
      "Workflow automation & CRM integrations",
      "Real-time dashboards & client portals",
      "Evaluation harnesses & production monitoring",
    ],
    image: "/images/services/software-ai-studio.webp",
    imageAlt:
      "Natural daylight studio photograph of a space-grey MacBook Pro running a split-screen code editor and AI node workflow diagram on a clean timber desk.",
  },
]

export const PROCESS_STEPS: readonly ServiceProcessStep[] = [
  {
    step: "01",
    title: "Blueprint & Scope",
    detail:
      "We map your user journey, stack constraints, and measurable KPIs into a crisp build blueprint.",
    iconKey: "sparkles",
  },
  {
    step: "02",
    title: "Layered Build",
    detail:
      "Design systems, animated interfaces, and backend AI workflows ship in tight weekly milestones.",
    iconKey: "cpu",
  },
  {
    step: "03",
    title: "Launch & Velocity",
    detail:
      "Zero-glitch rollout, analytics instrumentation, and continuous iteration after go-live.",
    iconKey: "zap",
  },
] as const
