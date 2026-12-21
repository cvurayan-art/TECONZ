import type { ServiceSlug } from "./services"

export type ServiceFaq = {
  question: string
  answer: string
}

export type ServiceDetail = {
  slug: string
  title: string
  description: string
  h1: string
  shortLabel: string
  pillarId: ServiceSlug
  pillarLabel: string
  serviceType: string
  buyerAnswer: string
  deliverables: readonly string[]
  workedExample: {
    title: string
    summary: string
    workSlug: string
    workLabel: string
  }
  process: readonly { step: string; detail: string }[]
  inputsRequired: readonly string[]
  limitations: string
  faqs: readonly ServiceFaq[]
  contactHref: `/contact?service=${ServiceSlug}`
  contactLabel: string
}

export const SERVICE_DETAILS: readonly ServiceDetail[] = [
  {
    slug: "web-development",
    title: "Web Development | Business Websites, React & Next.js | TECONZ",
    description:
      "Custom business websites, landing pages, and React/Next.js builds designed for clear navigation, fast loading, and conversion.",
    h1: "Business Websites & Next.js Web Development",
    shortLabel: "Business websites, landing pages, React and Next.js",
    pillarId: "web-commerce",
    pillarLabel: "Web & Commerce",
    serviceType: "Web Development",
    buyerAnswer:
      "We build custom business websites and landing pages in React and Next.js so visitors understand what you offer immediately and can take the next step without friction.",
    deliverables: [
      "Information architecture and page-by-page copy layout",
      "Responsive React and Next.js frontend with accessible navigation",
      "Clean technical SEO foundations (canonicals, metadata, structured data)",
      "Pre-launch cross-device and browser testing",
    ],
    workedExample: {
      title: "Present Panic",
      summary:
        "A curated gifting platform structured around clear gift discovery and streamlined product browsing across desktop and mobile.",
      workSlug: "present-panic",
      workLabel: "View Present Panic case study",
    },
    process: [
      {
        step: "Scope & Structure",
        detail: "Map user journeys, page hierarchy, and required integrations before writing code.",
      },
      {
        step: "Prototype & Review",
        detail: "Review working Next.js routes on desktop and mobile while layout and copy are easy to refine.",
      },
      {
        step: "Launch & Handover",
        detail: "Verify metadata, forms, redirects, and analytics before going live.",
      },
    ],
    inputsRequired: [
      "Overview of your offer, target customers, and primary action (enquiry, booking, or purchase)",
      "Existing brand assets, logo files, or product photography",
      "Access to your domain registrar or hosting environment for deployment",
    ],
    limitations:
      "We do not use bloated multipurpose templates or promise overnight search rankings; organic visibility depends on ongoing content and authority alongside clean engineering.",
    faqs: [
      {
        question: "Why build with Next.js instead of a standard template?",
        answer:
          "Next.js gives you server-rendered HTML for search engines, fast page transitions, and full control over layout and performance without unnecessary plugin overhead.",
      },
      {
        question: "Can we update text and pages after launch?",
        answer:
          "Yes. We structure content cleanly in typed data or a headless CMS depending on how frequently your team publishes updates.",
      },
      {
        question: "Do you handle mobile responsiveness?",
        answer:
          "Every build is tested across common mobile, tablet, and desktop viewports before launch.",
      },
    ],
    contactHref: "/contact?service=web-commerce",
    contactLabel: "Plan my website",
  },
  {
    slug: "shopify-development",
    title: "Shopify Development | Stores, Themes & Cart Flows | TECONZ",
    description:
      "Shopify storefronts, custom product pages, and mobile-first cart flows built to make browsing and checkout straightforward.",
    h1: "Shopify Stores, Themes & Product Pages",
    shortLabel: "Shopify stores, themes, product pages and cart flows",
    pillarId: "web-commerce",
    pillarLabel: "Web & Commerce",
    serviceType: "Shopify E-Commerce Development",
    buyerAnswer:
      "We design and configure Shopify storefronts, product pages, and cart drawers so shoppers can evaluate products clearly and complete checkout smoothly on mobile.",
    deliverables: [
      "Shopify theme setup and brand-matched section customization",
      "Conversion-focused product detail pages with clear variants and FAQs",
      "Mobile-friendly navigation, collection filters, and cart drawer flows",
      "Essential tracking and storefront QA before launch",
    ],
    workedExample: {
      title: "LiftAXO",
      summary:
        "A mobile-first fitness accessories storefront built to take visitors directly from hero messaging to product collections.",
      workSlug: "liftaxo",
      workLabel: "View LiftAXO case study",
    },
    process: [
      {
        step: "Catalog & Store Audit",
        detail: "Review your product catalog, collections, shipping rules, and checkout needs.",
      },
      {
        step: "Theme & PDP Build",
        detail: "Configure collections, product templates, and cart behavior with mobile-first spacing.",
      },
      {
        step: "Checkout & Launch QA",
        detail: "Test cart updates, mobile viewports, payment gateways, and order notifications.",
      },
    ],
    inputsRequired: [
      "Shopify store access or collaborator invite",
      "Product titles, pricing, variants, descriptions, and high-resolution images",
      "Shipping, tax, and payment gateway preferences",
    ],
    limitations:
      "Checkout UI modifications beyond standard Shopify settings require Shopify Plus; for standard plans we work within Shopify’s native checkout capabilities.",
    faqs: [
      {
        question: "Do you work with existing Shopify stores or only new builds?",
        answer:
          "Both. We can launch a new store from scratch or restructure product pages, navigation, and themes on an existing Shopify store.",
      },
      {
        question: "Will adding custom sections slow down our store?",
        answer:
          "We keep theme code lean, size images appropriately, and avoid stacking redundant third-party apps that slow down mobile loading.",
      },
      {
        question: "Can you connect Meta Pixel or analytics during setup?",
        answer:
          "Yes, we configure standard storefront tracking and verify events before launch.",
      },
    ],
    contactHref: "/contact?service=web-commerce",
    contactLabel: "Plan my Shopify store",
  },
  {
    slug: "website-performance",
    title: "Website Performance | Mobile Speed & UX Testing | TECONZ",
    description:
      "Mobile speed audits, Core Web Vitals improvements, asset optimization, and real-device usability testing for existing websites.",
    h1: "Mobile Speed, UX & Performance Testing",
    shortLabel: "Mobile speed, user experience and performance testing",
    pillarId: "web-commerce",
    pillarLabel: "Web & Commerce",
    serviceType: "Website Performance Optimization",
    buyerAnswer:
      "We diagnose what slows down your pages on mobile connections—heavy scripts, unoptimized media, and layout shifts—and fix the bottlenecks without breaking your design.",
    deliverables: [
      "Technical speed audit covering Core Web Vitals (LCP, CLS, INP)",
      "Image, font, and third-party script optimization",
      "Mobile layout, tap-target, and scroll-smoothness fixes",
      "Before-and-after verification report on production builds",
    ],
    workedExample: {
      title: "VoltaBeam",
      summary:
        "A product-focused e-commerce experience tuned for clear visual hierarchy and fast mobile browsing.",
      workSlug: "voltabeam",
      workLabel: "View VoltaBeam case study",
    },
    process: [
      {
        step: "Baseline Measurement",
        detail: "Profile actual page loads, asset sizes, and render-blocking scripts across mobile and desktop.",
      },
      {
        step: "Targeted Remediation",
        detail: "Compress media, defer non-critical scripts, stabilize layout dimensions, and clean up heavy CSS.",
      },
      {
        step: "Regression Testing",
        detail: "Verify interactive controls, forms, and visual fidelity across viewports after changes.",
      },
    ],
    inputsRequired: [
      "URLs of the priority landing pages or store templates",
      "Repository or theme access to apply code and asset fixes",
      "List of third-party scripts or apps that must remain active",
    ],
    limitations:
      "Third-party chat widgets, ad pixels, and external embeds introduce network overhead that cannot be completely eliminated if those tools are required.",
    faqs: [
      {
        question: "Will performance work change how our site looks?",
        answer:
          "No. We preserve your visual design and animations while optimizing how assets load and render.",
      },
      {
        question: "Do you guarantee a 100/100 Lighthouse score?",
        answer:
          "No honest team can guarantee a fixed score when third-party marketing scripts are required, but we measurably reduce load bottlenecks and layout shifts.",
      },
    ],
    contactHref: "/contact?service=web-commerce",
    contactLabel: "Audit my site speed",
  },
  {
    slug: "meta-ads",
    title: "Meta Ads | Paid Social Strategy & Creative Testing | TECONZ",
    description:
      "Structured Meta Ads campaigns, creative testing frameworks, and landing page alignment for e-commerce and service brands.",
    h1: "Meta Ads Strategy, Creative & Testing",
    shortLabel: "Paid social strategy, campaign setup, testing and measurement",
    pillarId: "marketing-creative",
    pillarLabel: "Marketing & Creative",
    serviceType: "Paid Social Advertising",
    buyerAnswer:
      "We structure Meta Ads around testable creative angles—matching the hook in the feed to the product page—so you learn which messages actually drive purchases.",
    deliverables: [
      "Campaign structure and audience setup in Meta Ads Manager",
      "Creative test matrix comparing distinct product angles and formats",
      "Ad copy, static/video creative direction, and UTM tagging",
      "Measurement review connecting ad engagement to store outcomes",
    ],
    workedExample: {
      title: "VoltaBeam",
      summary:
        "A structured Meta Ads creative test plan comparing routine driveway maintenance against roadside repair use cases.",
      workSlug: "voltabeam",
      workLabel: "View VoltaBeam case study",
    },
    process: [
      {
        step: "Offer & Angle Mapping",
        detail: "Identify the core product benefits, objections, and use cases worth testing first.",
      },
      {
        step: "Creative & Campaign Setup",
        detail: "Build clean test campaigns with consistent budgets, audiences, and UTM parameters.",
      },
      {
        step: "Readout & Iteration",
        detail: "Evaluate click-through and cost-per-action data to decide what to scale or retire.",
      },
    ],
    inputsRequired: [
      "Access to Meta Business Manager, Ad Account, and Pixel",
      "Product photos, raw video clips, or willingness to produce new creatives",
      "Target regions, monthly ad budget, and margin constraints",
    ],
    limitations:
      "Ad performance depends on product-market fit, pricing, website conversion rate, and ad spend; we never promise fixed ROAS numbers before testing.",
    faqs: [
      {
        question: "Do we need new creatives before launching?",
        answer:
          "We can start by auditing your existing assets and producing focused static or short-form variations tailored to your product.",
      },
      {
        question: "How do you avoid misleading ad metrics?",
        answer:
          "We separate platform-reported ad metrics from store-wide analytics and isolate variables during creative tests.",
      },
    ],
    contactHref: "/contact?service=marketing-creative",
    contactLabel: "Plan my campaign",
  },
  {
    slug: "branding-and-creative",
    title: "Branding & Creative | Visual Identity & Ad Assets | TECONZ",
    description:
      "Visual identity systems, packaging collateral, social media design, and ad creatives built for consistent digital presence.",
    h1: "Visual Identity, Social Design & Ad Creatives",
    shortLabel: "Visual identity, social design, video and ad creatives",
    pillarId: "marketing-creative",
    pillarLabel: "Marketing & Creative",
    serviceType: "Branding and Creative Design",
    buyerAnswer:
      "We build cohesive visual identities, social templates, and ad creatives so your brand looks recognizable across your website, packaging, and paid social feeds.",
    deliverables: [
      "Logo, typography, and color system guidelines",
      "Social media creative sets and campaign templates",
      "Packaging and collateral mockups where needed",
      "Production-ready static and motion ad assets",
    ],
    workedExample: {
      title: "Present Panic",
      summary:
        "Complete visual brand identity, monogram, packaging collateral, and gifting campaign creatives.",
      workSlug: "present-panic",
      workLabel: "View Present Panic case study",
    },
    process: [
      {
        step: "Brand Discovery",
        detail: "Align on positioning, audience tone, and visual references.",
      },
      {
        step: "Identity & System Design",
        detail: "Develop core marks, typography rules, and reusable campaign layouts.",
      },
      {
        step: "Asset Delivery",
        detail: "Export organized web, print, and social formats ready for your team.",
      },
    ],
    inputsRequired: [
      "Brand background, audience description, and product details",
      "Any existing logos, fonts, or photography that must be kept",
      "Priority channels (website, Instagram, Meta Ads, packaging)",
    ],
    limitations:
      "Trademark registration and physical print production are handled by your legal counsel and print vendors; we deliver print-ready and digital design files.",
    faqs: [
      {
        question: "Can you refresh an existing brand without starting from zero?",
        answer:
          "Yes. We can refine your existing palette, typography, and social templates while keeping your core brand recognition intact.",
      },
      {
        question: "What file formats do we receive?",
        answer:
          "You receive vector source files (SVG/PDF) alongside web-optimized PNG and WebP assets.",
      },
    ],
    contactHref: "/contact?service=marketing-creative",
    contactLabel: "Discuss brand creative",
  },
  {
    slug: "seo-aeo-geo",
    title: "SEO, AEO & GEO | Technical SEO & AI Search Visibility | TECONZ",
    description:
      "Technical SEO, structured data, Answer Engine Optimisation (AEO), and Generative Engine Optimisation (GEO) for clear search and AI discovery.",
    h1: "Technical SEO, AEO & AI Search Visibility (GEO)",
    shortLabel: "Technical SEO, content, answer optimisation and AI search visibility",
    pillarId: "marketing-creative",
    pillarLabel: "Marketing & Creative",
    serviceType: "Search Engine Optimization",
    buyerAnswer:
      "We fix technical crawlability, structure clear answers for Answer Engine Optimisation (AEO), and format verifiable facts and schema so AI search tools (GEO) can accurately cite your business.",
    deliverables: [
      "Technical SEO audit (canonicals, sitemaps, robots, status codes, internal links)",
      "JSON-LD structured data aligned with visible page content",
      "AEO-ready page structure with direct, plain-English answers to buyer questions",
      "GEO readiness checks for crawler access and entity clarity",
    ],
    workedExample: {
      title: "OpenSEO",
      summary:
        "Search tooling combining keyword research, technical site auditing, and AI visibility workflows.",
      workSlug: "openseo",
      workLabel: "View OpenSEO case study",
    },
    process: [
      {
        step: "Crawl & Entity Audit",
        detail: "Inspect raw HTML, canonicals, sitemaps, structured data, and how your brand is currently described.",
      },
      {
        step: "Technical & Content Fixes",
        detail: "Implement clean URLs, server-rendered metadata, schema graphs, and clear answer blocks.",
      },
      {
        step: "Verification & Monitoring",
        detail: "Validate HTML and JSON-LD locally and set up Search Console inspection checks.",
      },
    ],
    inputsRequired: [
      "Website repository or CMS access",
      "Google Search Console access (for post-launch verification)",
      "Approved factual company, leadership, and service information",
    ],
    limitations:
      "Search rankings, crawl timing, and AI citations are controlled by external search engines and AI platforms; we build accurate, crawlable foundations without guaranteeing rankings.",
    faqs: [
      {
        question: "What is AEO (Answer Engine Optimisation) in plain English?",
        answer:
          "AEO means structuring your pages with clear headings and direct, factual answers so search engines and voice or answer boxes can extract the right answer immediately.",
      },
      {
        question: "What is GEO (Generative Engine Optimisation)?",
        answer:
          "GEO focuses on making sure AI search assistants can crawl your site, verify who runs your company, and cite accurate facts from your pages instead of guessing.",
      },
      {
        question: "Do we need a separate site for AI search?",
        answer:
          "No. Clean HTML, truthful JSON-LD structured data, and well-organized pages on your main site serve both traditional search and AI search.",
      },
    ],
    contactHref: "/contact?service=marketing-creative",
    contactLabel: "Improve my search visibility",
  },
  {
    slug: "workflow-automation",
    title: "Workflow Automation | n8n, WhatsApp, CRM & Order Flows | TECONZ",
    description:
      "Automated business workflows connecting WhatsApp, email, CRM, and e-commerce orders using n8n and reliable APIs.",
    h1: "n8n, WhatsApp, CRM & Order Workflows",
    shortLabel: "n8n, WhatsApp, CRM, email and order workflows",
    pillarId: "software-ai",
    pillarLabel: "Software & AI",
    serviceType: "Business Workflow Automation",
    buyerAnswer:
      "We connect the tools your team already uses—WhatsApp, email, Shopify, and CRMs—so orders, lead routing, and status updates happen automatically with clear error handling.",
    deliverables: [
      "Process mapping for triggers, routing rules, and exception handling",
      "n8n or API-based workflow implementation with structured logging",
      "Integration with WhatsApp Business API, Gmail, Shopify, or CRM webhooks",
      "Handover documentation and failure-alert setup",
    ],
    workedExample: {
      title: "WhatsApp Order Automation",
      summary:
        "An automated WhatsApp ordering workflow connecting customer messages to n8n routing, order confirmation, and status tracking.",
      workSlug: "whatsapp-order-automation",
      workLabel: "View WhatsApp Order Automation",
    },
    process: [
      {
        step: "Workflow Mapping",
        detail: "Document every manual step, edge case, and approval checkpoint in your current process.",
      },
      {
        step: "Build & Sandbox Test",
        detail: "Implement the workflow with test payloads, retry logic, and fallback notifications.",
      },
      {
        step: "Production Cutover",
        detail: "Deploy with live credentials and walk your team through monitoring and exception handling.",
      },
    ],
    inputsRequired: [
      "Step-by-step description of the manual process you want to automate",
      "API keys or account access for the connected tools (e.g., WhatsApp Business, Shopify, CRM)",
      "Self-hosted n8n or cloud environment details",
    ],
    limitations:
      "Automations depend on the uptime and rate limits of third-party APIs; critical customer-facing steps should retain human review or fallback alerts.",
    faqs: [
      {
        question: "What happens if an API or webhook fails mid-workflow?",
        answer:
          "We build validation checks, error branches, and alert notifications so failed items are logged and never silently lost.",
      },
      {
        question: "Can we host the workflows on our own server?",
        answer:
          "Yes. n8n and custom Node.js/Python workers can be deployed on your own infrastructure.",
      },
    ],
    contactHref: "/contact?service=software-ai",
    contactLabel: "Map my workflow",
  },
  {
    slug: "ai-assistants",
    title: "AI Assistants | Human-in-the-Loop AI Workflows | TECONZ",
    description:
      "Practical AI assistants for email drafting, document retrieval, and internal triage with human review before action.",
    h1: "AI Assistants & Human-Reviewed Workflows",
    shortLabel: "AI assistants, human review and custom AI workflows",
    pillarId: "software-ai",
    pillarLabel: "Software & AI",
    serviceType: "AI Assistant Development",
    buyerAnswer:
      "We build focused AI assistants that classify requests, retrieve approved company information, and draft responses—with human approval checkpoints where accuracy matters.",
    deliverables: [
      "Task-specific prompt and retrieval (RAG) architecture using your approved docs",
      "Human-in-the-loop review and approval interface (e.g., draft queues)",
      "Audit logging of inputs, retrieved context, and final outputs",
      "Guardrails for out-of-scope or low-confidence queries",
    ],
    workedExample: {
      title: "AI Email Auto-Reply Agent",
      summary:
        "An email assistant that classifies incoming messages, retrieves relevant context, and prepares Gmail drafts for human approval.",
      workSlug: "ai-email-auto-reply-agent",
      workLabel: "View AI Email Auto-Reply Agent",
    },
    process: [
      {
        step: "Use-Case Scoping",
        detail: "Define what the assistant should draft, what sources it may read, and where a human must approve.",
      },
      {
        step: "Retrieval & Guardrails",
        detail: "Connect approved knowledge bases and test edge cases for accuracy and tone.",
      },
      {
        step: "Pilot & Refinement",
        detail: "Run alongside your team in draft-only mode before expanding automation.",
      },
    ],
    inputsRequired: [
      "Sample real inquiries or documents the assistant will process",
      "Approved knowledge base or policy documents",
      "Preferred LLM provider or API credentials",
    ],
    limitations:
      "AI models can still make mistakes on ambiguous inputs; we design workflows with human review rather than unsupervised autonomous sending for sensitive communications.",
    faqs: [
      {
        question: "Will the AI send replies to customers automatically without review?",
        answer:
          "By default we recommend draft-and-approve workflows so your team reviews replies before sending, especially for billing or support edge cases.",
      },
      {
        question: "How does it stay grounded in our company information?",
        answer:
          "We use retrieval-augmented generation (RAG) over your approved documents rather than relying on generic model memory.",
      },
    ],
    contactHref: "/contact?service=software-ai",
    contactLabel: "Discuss an AI assistant",
  },
  {
    slug: "custom-software",
    title: "Custom Software | Web Apps, Portals & APIs | TECONZ",
    description:
      "Custom web applications, SaaS products, client portals, internal dashboards, and API integrations built for reliability.",
    h1: "Web Apps, Portals, Dashboards & APIs",
    shortLabel: "Web apps, SaaS, portals, dashboards and API integrations",
    pillarId: "software-ai",
    pillarLabel: "Software & AI",
    serviceType: "Custom Software Development",
    buyerAnswer:
      "We engineer custom web applications, client portals, and internal dashboards when off-the-shelf tools no longer fit your workflow.",
    deliverables: [
      "System architecture, data models, and API contracts",
      "Full-stack Next.js / TypeScript / Python application development",
      "Role-based access, clean UI states, and third-party API integrations",
      "Automated checks and deployment handover",
    ],
    workedExample: {
      title: "AI Scholar Hunt",
      summary:
        "An interactive software application built for structured discovery and guided assistance.",
      workSlug: "ai-scholar-hunt",
      workLabel: "View AI Scholar Hunt case study",
    },
    process: [
      {
        step: "Technical Specification",
        detail: "Define user roles, data schemas, and integration boundaries.",
      },
      {
        step: "Iterative Build",
        detail: "Ship working vertical slices so your team can test real flows early.",
      },
      {
        step: "Testing & Handover",
        detail: "Verify edge cases, security basics, and repository documentation.",
      },
    ],
    inputsRequired: [
      "Core user workflows and problem statement",
      "Any existing databases, APIs, or authentication providers to integrate",
      "Target launch scope for version one",
    ],
    limitations:
      "Large multi-system enterprise migrations are scoped in phases; we focus on well-defined, deliverable milestones.",
    faqs: [
      {
        question: "Do we own the source code?",
        answer:
          "Yes. All custom code is delivered in your repository with clean documentation.",
      },
      {
        question: "Can you integrate with our existing tools?",
        answer:
          "Yes, provided the tool exposes a documented REST, GraphQL, or webhook API.",
      },
    ],
    contactHref: "/contact?service=software-ai",
    contactLabel: "Scope my software build",
  },
] as const

export function getServiceDetailBySlug(slug: string): ServiceDetail | undefined {
  return SERVICE_DETAILS.find((service) => service.slug === slug)
}

export function getServicesByPillar(pillarId: ServiceSlug): readonly ServiceDetail[] {
  return SERVICE_DETAILS.filter((service) => service.pillarId === pillarId)
}
