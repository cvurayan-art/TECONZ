import type { ServiceSlug } from "@/data/services/services"

export type CaseStudyMedia = {
  src: string
  alt: string
  width: number
  height: number
  caption?: string
}

export type CaseStudySection = {
  id: string
  heading: string
  body: string
  bullets?: readonly string[]
  media?: readonly CaseStudyMedia[]
}

export type CaseStudy = {
  slug: string
  title: string
  metaTitle: string
  metaDescription: string
  projectType: string
  engagementContext: string
  categoryLabel: string
  summary: string
  problem: string
  contribution: readonly string[]
  decisions: readonly string[]
  heroImage: CaseStudyMedia
  sections: readonly CaseStudySection[]
  relatedServiceSlugs: readonly string[]
  contactService: ServiceSlug
  externalUrl?: string
  externalLabel?: string
  tags: readonly string[]
}

export const CASE_STUDIES: readonly CaseStudy[] = [
  {
    slug: "liftaxo",
    title: "LiftAXO",
    metaTitle: "LiftAXO | Mobile Storefront & Creative Testing | TECONZ",
    metaDescription:
      "Explore the LiftAXO fitness accessories storefront, mobile browsing flow, and structured paid-social creative testing approach.",
    projectType: "E-Commerce Storefront & Creative Testing",
    engagementContext: "Commercial Storefront & Paid Social Portfolio",
    categoryLabel: "Web & Commerce · Performance Marketing",
    summary:
      "A modern e-commerce storefront for innovative fitness accessories paired with structured static ad concepts and creative testing.",
    problem:
      "Fitness accessory shoppers arriving from mobile social feeds need to understand the product benefit immediately and move from hero messaging to the collection without friction.",
    contribution: [
      "Desktop and mobile storefront layout designed for direct product collection discovery",
      "Static ad creative concept highlighting the magnetic bag on a gym rack",
      "Structured creative testing plan comparing ad hooks under controlled audience and offer conditions",
    ],
    decisions: [
      "Prioritized direct hero-to-collection navigation so mobile visitors reach products in one tap.",
      "Separated creative testing concepts from store-wide analytics snapshots so future split-tests isolate audience, budget, and offer.",
    ],
    heroImage: {
      src: "/portfolio/web-commerce/projects/liftaxo-desktop.webp",
      alt: "Desktop storefront screenshot of LiftAXO showing hero messaging, product imagery, and navigation.",
      width: 1280,
      height: 800,
      caption: "LiftAXO desktop storefront",
    },
    sections: [
      {
        id: "storefront",
        heading: "Mobile & Desktop Storefront",
        body: "The LiftAXO storefront presents fitness accessories with clear hero messaging, product photography, and streamlined navigation across desktop and mobile viewports.",
        media: [
          {
            src: "/portfolio/web-commerce/projects/liftaxo-mobile.webp",
            alt: "Mobile storefront preview of LiftAXO fitness accessories store.",
            width: 600,
            height: 1067,
            caption: "Mobile storefront view",
          },
        ],
      },
      {
        id: "creative-testing",
        heading: "Creative Concept & Testing Plan",
        body: "Alongside the storefront, the portfolio includes a static ad concept showing the magnetic water bottle bag in a gym environment and a store-level Shopify Analytics snapshot. Proposed next steps focus on retesting ad variations with identical audiences, budgets, and offers before shifting spend.",
        media: [
          {
            src: "/portfolio/performance-marketing/projects/liftaxo.webp",
            alt: "LiftAXO static ad concept showing a phone on the gym floor and a magnetic bag on a rack.",
            width: 976,
            height: 1220,
            caption: "Static ad concept",
          },
          {
            src: "/portfolio/performance-marketing/analytics/liftaxo-analytics.webp",
            alt: "LiftAXO Shopify Analytics dashboard snapshot across Magnetic Water Bottle Bag and gym accessories.",
            width: 1604,
            height: 1024,
            caption: "Storefront analytics snapshot",
          },
        ],
      },
    ],
    relatedServiceSlugs: ["shopify-development", "meta-ads", "website-performance"],
    contactService: "web-commerce",
    externalUrl: "https://liftaxo.com/",
    externalLabel: "Visit LiftAXO Storefront",
    tags: ["Shopify", "Mobile Storefront", "Meta Ads", "Creative Testing"],
  },
  {
    slug: "present-panic",
    title: "Present Panic",
    metaTitle: "Present Panic | Gift Discovery Storefront & Brand System | TECONZ",
    metaDescription:
      "How TECONZ unified Present Panic's curated gifting storefront, visual brand identity, packaging collateral, and campaign creatives.",
    projectType: "E-Commerce Storefront & Brand Identity System",
    engagementContext: "Commercial Storefront & Brand System",
    categoryLabel: "Web & Commerce · Brand Systems",
    summary:
      "A curated gifting platform and complete visual identity system built to simplify gift discovery across web, packaging, and social campaigns.",
    problem:
      "Gift shoppers often face choice overload. Present Panic needed both an approachable gift-discovery storefront and a cohesive brand identity spanning packaging and social creatives.",
    contribution: [
      "Curated gifting storefront layout across desktop and mobile",
      "Brand monogram, wordmark, and signature ribbon identity",
      "Packaging collateral design including gift bags, stationery cards, and tags",
      "Gifting campaign creatives for celebration and discovery moments",
    ],
    decisions: [
      "Organized the storefront around gift discovery rather than a generic catalog.",
      "Paired deep forest-green and refined packaging cues consistently across web pages and social campaign visuals.",
    ],
    heroImage: {
      src: "/portfolio/web-commerce/projects/present-panic-desktop.webp",
      alt: "Present Panic desktop storefront showcasing curated gift discovery.",
      width: 1280,
      height: 800,
      caption: "Present Panic desktop storefront",
    },
    sections: [
      {
        id: "storefront",
        heading: "Gift Discovery Storefront",
        body: "The web experience guides visitors through curated gift options with responsive layouts tailored for both desktop and mobile browsing.",
        media: [
          {
            src: "/portfolio/web-commerce/projects/present-panic-mobile.webp",
            alt: "Present Panic mobile storefront preview.",
            width: 600,
            height: 1067,
            caption: "Mobile gift browsing view",
          },
        ],
      },
      {
        id: "brand-system",
        heading: "Brand Identity & Packaging Collateral",
        body: "The brand system unifies the Present Panic monogram, brand story, luxury gift bags, stationery cards, and social campaign visuals.",
        media: [
          {
            src: "/portfolio/brand-systems/present-panic/01-brand-mark.webp",
            alt: "Present Panic brand monogram and wordmark",
            width: 1024,
            height: 1024,
            caption: "Brand monogram and wordmark",
          },
          {
            src: "/portfolio/brand-systems/present-panic/03-packaging-collateral.webp",
            alt: "Present Panic luxury gift bags, stationery cards, gift tags, and packaging",
            width: 1024,
            height: 819,
            caption: "Packaging and collateral",
          },
          {
            src: "/portfolio/brand-systems/present-panic/04-campaign-find-a-gift.webp",
            alt: "Present Panic campaign creative highlighting thoughtful gift moments",
            width: 760,
            height: 1024,
            caption: "Find-a-gift campaign creative",
          },
        ],
      },
    ],
    relatedServiceSlugs: ["web-development", "shopify-development", "branding-and-creative"],
    contactService: "web-commerce",
    externalUrl: "https://www.presentpanic.com/",
    externalLabel: "Visit Present Panic",
    tags: ["E-Commerce", "Brand Identity", "Packaging", "Gift Discovery"],
  },
  {
    slug: "voltabeam",
    title: "VoltaBeam",
    metaTitle: "VoltaBeam | Product Page & Campaign Creative | TECONZ",
    metaDescription:
      "Product-focused e-commerce storefront and automotive ad creative test plan for VoltaBeam magnetic work lights.",
    projectType: "Product Storefront & Campaign Creative",
    engagementContext: "Commercial Storefront & Paid Social Test Plan",
    categoryLabel: "Web & Commerce · Performance Marketing",
    summary:
      "A product-focused e-commerce experience for magnetic work lights paired with an automotive ad creative and controlled split-test plan.",
    problem:
      "Hardware buyers need to see the practical utility of a magnetic work light—hands-free illumination in tight spaces—before clicking through to purchase.",
    contribution: [
      "Product-focused desktop and mobile storefront views",
      "Automotive ad creative demonstrating hands-free under-bonnet engine lighting",
      "Proposed UK split-test comparing driveway maintenance vs. roadside repair angles",
    ],
    decisions: [
      "Centered the ad creative on real-world engine-bay lighting so the hands-free magnetic mount is obvious in a single glance.",
      "Designed the proposed test to hold audience, offer, and product page constant while varying only the usage scenario.",
    ],
    heroImage: {
      src: "/portfolio/web-commerce/projects/voltabeam-desktop.webp",
      alt: "VoltaBeam desktop product storefront for magnetic work lights.",
      width: 1280,
      height: 800,
      caption: "VoltaBeam desktop product page",
    },
    sections: [
      {
        id: "product-storefront",
        heading: "Product-Focused Storefront",
        body: "VoltaBeam's storefront focuses directly on product clarity, feature callouts, and mobile readability.",
        media: [
          {
            src: "/portfolio/web-commerce/projects/voltabeam-mobile.webp",
            alt: "VoltaBeam mobile product storefront preview.",
            width: 600,
            height: 1067,
            caption: "Mobile storefront view",
          },
        ],
      },
      {
        id: "campaign-creative",
        heading: "Automotive Creative & Proposed Split-Test",
        body: "The campaign creative shows the light mounted under a car bonnet so both hands stay free for tools. A proposed UK test compares routine driveway maintenance messaging against a roadside breakdown scenario while keeping the offer and product page identical.",
        media: [
          {
            src: "/portfolio/performance-marketing/projects/voltabeam.webp",
            alt: "VoltaBeam ad showing a magnetic work light illuminating a car engine from under the bonnet.",
            width: 1020,
            height: 1020,
            caption: "Automotive ad creative",
          },
          {
            src: "/portfolio/performance-marketing/analytics/voltabeam-analytics.webp",
            alt: "VoltaBeam Shopify dashboard showing store performance overview.",
            width: 1629,
            height: 979,
            caption: "Store performance overview snapshot",
          },
        ],
      },
    ],
    relatedServiceSlugs: ["shopify-development", "meta-ads", "website-performance"],
    contactService: "marketing-creative",
    externalUrl: "https://www.voltabeam.com/",
    externalLabel: "Visit VoltaBeam",
    tags: ["Product Page", "Meta Ads", "Creative Testing", "E-Commerce"],
  },
  {
    slug: "pawspout",
    title: "PawSpout",
    metaTitle: "PawSpout | Pet E-Commerce & Meta Ads | TECONZ",
    metaDescription:
      "Product-led Meta Ads creative and storefront showcase for PawSpout pet hydration products.",
    projectType: "E-Commerce Creative & Paid Social",
    engagementContext: "Commercial Storefront & Campaign Snapshot",
    categoryLabel: "Marketing & Creative",
    summary:
      "Product-led Meta campaigns and storefront showcase directing pet owners to the stainless-steel Cat Water Fountain offer.",
    problem:
      "Pet owners scrolling social feeds need immediate clarity on hygiene and product benefits before visiting a product page.",
    contribution: [
      "Product-first creative direction pairing running water visuals with stainless-steel hygiene messaging",
      "Proposed split-test comparing hydration benefit hooks against quiet-pump feature demos",
    ],
    decisions: [
      "Focused creative framing on tangible daily pet-care benefits rather than generic lifestyle imagery.",
    ],
    heroImage: {
      src: "/portfolio/performance-marketing/projects/pawspout.webp",
      alt: "PawSpout Happy Pets Happy Homes pet store hero showcasing a smiling dog and shop collection CTA.",
      width: 1899,
      height: 1055,
      caption: "PawSpout storefront showcase",
    },
    sections: [
      {
        id: "campaign-snapshot",
        heading: "Campaign Creative & Store Snapshot",
        body: "The storefront showcase and analytics snapshot highlight how product-first creatives connect directly to the product offer, alongside a proposed hook split-test for ongoing optimization.",
        media: [
          {
            src: "/portfolio/performance-marketing/analytics/pawspout-analytics.webp",
            alt: "PawSpout Shopify Analytics dashboard snapshot for Cat Water Fountain.",
            width: 1614,
            height: 972,
            caption: "Campaign performance snapshot",
          },
        ],
      },
    ],
    relatedServiceSlugs: ["meta-ads", "shopify-development"],
    contactService: "marketing-creative",
    externalUrl: "https://pawspout.com/",
    externalLabel: "Visit PawSpout",
    tags: ["Meta Ads", "Pet E-Commerce", "Creative Strategy"],
  },
  {
    slug: "whatsapp-order-automation",
    title: "WhatsApp Order Automation",
    metaTitle: "WhatsApp Order Automation | n8n Workflow & Routing | TECONZ",
    metaDescription:
      "Automated WhatsApp ordering system managing product menus, order routing, confirmations, and SQLite status tracking via n8n.",
    projectType: "Business Workflow Automation",
    engagementContext: "Automation System Demonstration",
    categoryLabel: "Software & AI",
    summary:
      "Automated WhatsApp ordering system that manages product menus, customer orders, confirmations, and real-time status updates.",
    problem:
      "Manual WhatsApp order handling leads to missed messages, inconsistent order formatting, and slow status updates for customers.",
    contribution: [
      "Interactive WhatsApp menu flow connected to an n8n webhook and message router",
      "Structured order confirmation, SQLite persistence, and tracking status updates",
      "Exception handling path for incomplete or unrecognized customer inputs",
    ],
    decisions: [
      "Used n8n with explicit webhook routing and lightweight SQLite storage so order states remain inspectable and easy to extend.",
    ],
    heroImage: {
      src: "/portfolio/automation-tools/projects/whatsapp-order-automation.webp",
      alt: "WhatsApp Order Automation workflow diagram showing interactive WhatsApp menu chat messages alongside n8n webhook, router, order confirmation, SQLite save, and tracking steps.",
      width: 1024,
      height: 576,
      caption: "WhatsApp Order Automation workflow architecture",
    },
    sections: [
      {
        id: "architecture",
        heading: "Order Routing, Review & Exception Handling",
        body: "Incoming WhatsApp messages hit an n8n webhook, pass through a structured router for menu selection or order lookup, save validated orders to SQLite, and return confirmation and tracking updates to the customer.",
        bullets: [
          "Interactive product menu prompts inside WhatsApp Business API",
          "Automated order confirmation and structured database persistence",
          "Clear fallback routing when inputs require manual review",
        ],
      },
    ],
    relatedServiceSlugs: ["workflow-automation", "custom-software"],
    contactService: "software-ai",
    tags: ["n8n", "WhatsApp Business API", "Node.js", "SQLite"],
  },
  {
    slug: "ai-email-auto-reply-agent",
    title: "AI Email Auto-Reply Agent",
    metaTitle: "AI Email Auto-Reply Agent | Human-Reviewed RAG | TECONZ",
    metaDescription:
      "Intelligent email assistant using n8n, FastAPI, RAG, and Gmail API to classify messages and draft replies for human approval.",
    projectType: "AI-Powered Workflow Automation",
    engagementContext: "Automation System Demonstration",
    categoryLabel: "Software & AI",
    summary:
      "An intelligent email assistant that classifies incoming messages, retrieves relevant information, and generates contextual replies with human approval before sending.",
    problem:
      "Teams handling repetitive inbox enquiries spend hours looking up policy details and writing similar replies, while fully autonomous AI replies risk accuracy mistakes.",
    contribution: [
      "End-to-end pipeline connecting Gmail API, FastAPI, RAG retrieval, and n8n",
      "Classification and verification steps before saving a Gmail draft",
      "Human-in-the-loop approval and audit logging in SQLite",
    ],
    decisions: [
      "Enforced human draft review prior to sending so teams keep full control over tone and factual accuracy.",
    ],
    heroImage: {
      src: "/portfolio/automation-tools/projects/ai-email-auto-reply-agent.webp",
      alt: "AI Email Auto-Reply Agent workflow diagram showing Gmail draft approval alongside fetch, classify, retrieve, draft, review, verify, send, and audit stages.",
      width: 1024,
      height: 576,
      caption: "AI Email Auto-Reply Agent workflow",
    },
    sections: [
      {
        id: "pipeline",
        heading: "Fetch, Classify, Retrieve & Human Review",
        body: "The workflow fetches incoming emails, classifies intent, retrieves relevant approved context via RAG, drafts a contextual reply, and routes it for human verification before sending and logging an audit record.",
      },
    ],
    relatedServiceSlugs: ["ai-assistants", "workflow-automation"],
    contactService: "software-ai",
    tags: ["n8n", "OpenAI", "FastAPI", "Gmail API", "RAG", "SQLite"],
  },
  {
    slug: "dropshipping-automation-system",
    title: "Dropshipping Automation System",
    metaTitle: "Dropshipping Automation System | Multi-Channel Sync | TECONZ",
    metaDescription:
      "Automated e-commerce workflow coordinating Shopify, WooCommerce, and Amazon orders, inventory sync, and shipment tracking.",
    projectType: "E-Commerce Operations Automation",
    engagementContext: "Automation System Demonstration",
    categoryLabel: "Software & AI",
    summary:
      "An automated e-commerce workflow that manages order processing, inventory synchronisation, supplier coordination, and shipment tracking.",
    problem:
      "Multi-channel sellers managing Shopify, WooCommerce, and Amazon manually risk overselling out-of-stock items and delaying supplier dispatch.",
    contribution: [
      "Order import and stock verification across connected storefronts",
      "Automated supplier confirmation and tracking number synchronization",
    ],
    decisions: [
      "Added explicit stock-check gating before supplier order confirmation to prevent fulfillment mismatches.",
    ],
    heroImage: {
      src: "/portfolio/automation-tools/projects/dropshipping-automation-system.webp",
      alt: "Dropshipping Automation System workflow diagram showing Shopify, WooCommerce, and Amazon integration from order import and stock check to supplier confirmation and tracking sync.",
      width: 1024,
      height: 576,
      caption: "Multi-channel dropshipping workflow",
    },
    sections: [
      {
        id: "sync-flow",
        heading: "Order Import, Stock Check & Tracking Sync",
        body: "Orders from Shopify, WooCommerce, and Amazon are validated against current inventory, routed for supplier confirmation, and synced back with shipment tracking details.",
      },
    ],
    relatedServiceSlugs: ["workflow-automation", "shopify-development"],
    contactService: "software-ai",
    tags: ["Shopify", "WooCommerce", "Amazon", "Inventory Sync"],
  },
  {
    slug: "ai-scholar-hunt",
    title: "AI Scholar Hunt",
    metaTitle: "AI Scholar Hunt | Scholarship Discovery Platform | TECONZ",
    metaDescription:
      "AI-powered scholarship discovery and application assistance platform built for guided search and student support.",
    projectType: "AI & Education Software",
    engagementContext: "Published Software & AI Prototype",
    categoryLabel: "Software & AI",
    summary:
      "An AI-powered scholarship discovery and application assistance platform designed to help students find relevant opportunities and navigate application steps.",
    problem:
      "Students searching for scholarships often wade through fragmented eligibility rules and unstructured listings.",
    contribution: [
      "Interactive web interface for desktop and mobile scholarship discovery",
      "AI-assisted filtering and application guidance workflow",
    ],
    decisions: [
      "Designed a responsive web interface accessible directly in the browser without requiring local setup.",
    ],
    heroImage: {
      src: "/portfolio/software-ai/projects/ai-scholar-hunt-desktop.webp",
      alt: "AI Scholar Hunt desktop interface for scholarship discovery and assistance.",
      width: 1280,
      height: 800,
      caption: "AI Scholar Hunt desktop view",
    },
    sections: [
      {
        id: "features",
        heading: "Platform Purpose & Responsive Interface",
        body: "AI Scholar Hunt streamlines scholarship discovery and application assistance across both desktop and mobile viewports.",
        media: [
          {
            src: "/portfolio/software-ai/projects/ai-scholar-hunt-mobile.webp",
            alt: "AI Scholar Hunt mobile interface preview.",
            width: 600,
            height: 1067,
            caption: "Mobile interface view",
          },
        ],
      },
    ],
    relatedServiceSlugs: ["ai-assistants", "custom-software"],
    contactService: "software-ai",
    externalUrl: "https://asad-aziz-ai-scholar-hunt.hf.space/",
    externalLabel: "Open Live App",
    tags: ["AI & Education", "Web App", "Guided Discovery"],
  },
  {
    slug: "emotion-learning",
    title: "Personalized Learning Through Emotions",
    metaTitle: "Personalized Learning Through Emotions | AI Research | TECONZ",
    metaDescription:
      "Adaptive educational software research project exploring personalized learning flows based on emotion recognition.",
    projectType: "Artificial Intelligence Research Project",
    engagementContext: "Research & Interactive Prototype",
    categoryLabel: "Software & AI",
    summary:
      "A personalized learning project based on emotion recognition, adapting educational content delivery to learner engagement.",
    problem:
      "Static digital learning flows cannot adapt when a student is confused, disengaged, or ready to advance.",
    contribution: [
      "Desktop and mobile interface for emotion-aware learning sessions",
      "Integration of emotion recognition signals into learning progression",
    ],
    decisions: [
      "Packaged the research prototype as an interactive web space for direct browser evaluation.",
    ],
    heroImage: {
      src: "/portfolio/software-ai/projects/emotion-learning-desktop.webp",
      alt: "Personalized Learning Through Emotions desktop application interface.",
      width: 1280,
      height: 800,
      caption: "Desktop interface view",
    },
    sections: [
      {
        id: "prototype",
        heading: "Adaptive Learning Interface",
        body: "The prototype explores how emotion recognition can inform pacing and feedback in a browser-based learning environment.",
        media: [
          {
            src: "/portfolio/software-ai/projects/emotion-learning-mobile.webp",
            alt: "Personalized Learning Through Emotions mobile interface.",
            width: 600,
            height: 1067,
            caption: "Mobile interface view",
          },
        ],
      },
    ],
    relatedServiceSlugs: ["custom-software", "ai-assistants"],
    contactService: "software-ai",
    externalUrl:
      "https://asad-aziz-personalized-learning-through-emotions.hf.space/",
    externalLabel: "Open Live Prototype",
    tags: ["Artificial Intelligence", "EdTech Research", "Interactive Prototype"],
  },
  {
    slug: "brain-tumor-detection",
    title: "Brain Tumor Detection",
    metaTitle: "Brain Tumor Detection | Medical AI Research | TECONZ",
    metaDescription:
      "AI-based medical imaging research prototype exploring brain tumor detection workflows.",
    projectType: "Medical AI Research Prototype",
    engagementContext: "Research Demonstration (Non-Diagnostic)",
    categoryLabel: "Software & AI",
    summary:
      "An AI-based research project exploring brain tumor detection through medical imaging.",
    problem:
      "Evaluating computer-vision classification models on medical imaging requires accessible visual inspection interfaces for research teams.",
    contribution: [
      "Web-based desktop and mobile interface for inspecting model predictions on imaging inputs",
    ],
    decisions: [
      "Built as an educational and research demonstration prototype; not intended for clinical diagnosis.",
    ],
    heroImage: {
      src: "/portfolio/software-ai/projects/brain-tumor-detection-desktop.webp",
      alt: "Brain Tumor Detection desktop medical AI research interface.",
      width: 1280,
      height: 800,
      caption: "Desktop research interface",
    },
    sections: [
      {
        id: "research-scope",
        heading: "Research Scope & Interface",
        body: "Provides a clean web interface for uploading sample scans and reviewing model output in a research context.",
        media: [
          {
            src: "/portfolio/software-ai/projects/brain-tumor-detection-mobile.webp",
            alt: "Brain Tumor Detection mobile interface.",
            width: 600,
            height: 1067,
            caption: "Mobile research interface",
          },
        ],
      },
    ],
    relatedServiceSlugs: ["custom-software", "ai-assistants"],
    contactService: "software-ai",
    externalUrl: "https://asad-aziz-brain-tumor-detection.hf.space/",
    externalLabel: "Open Research Demo",
    tags: ["Medical AI Research", "Computer Vision", "Prototype"],
  },
  {
    slug: "openseo",
    title: "OpenSEO",
    metaTitle: "OpenSEO | Search Tooling & AI Agent Capabilities | TECONZ",
    metaDescription:
      "Explore OpenSEO: keyword research, rank tracking, competitor insights, backlink analysis, and website auditing with MCP agent support.",
    projectType: "Search Engine Optimisation Toolkit",
    engagementContext: "Internal / Open-Source Search Tooling",
    categoryLabel: "Marketing & Creative",
    summary:
      "An open-source SEO toolkit combining keyword research, rank tracking, competitor analysis, and website auditing with AI agent accessibility.",
    problem:
      "SEO workflows are often split across disconnected dashboards, making it hard for technical teams and AI agents to run repeatable audits.",
    contribution: [
      "Unified toolkit architecture covering keyword research, rank tracking, competitor insights, backlink analysis, and site audits",
      "MCP agent accessibility and AI visibility monitoring workflows",
    ],
    decisions: [
      "Exposed core search auditing capabilities in an agent-accessible format alongside standard technical SEO checks.",
    ],
    heroImage: {
      src: "/portfolio/seo-geo-aeo/projects/openseo-project.webp",
      alt: "OpenSEO open-source SEO toolkit graphic featuring a 3D blue magnifying glass, search interface, MCP agent badge, and six capability icons.",
      width: 1024,
      height: 682,
      caption: "OpenSEO capabilities overview",
    },
    sections: [
      {
        id: "capabilities",
        heading: "Demonstrated Capabilities",
        body: "OpenSEO brings six core search engineering workflows into one toolkit:",
        bullets: [
          "Keyword research",
          "Rank tracking",
          "Competitor insights",
          "Backlink analysis",
          "Website audits",
          "AI visibility monitoring",
        ],
      },
    ],
    relatedServiceSlugs: ["seo-aeo-geo", "custom-software"],
    contactService: "marketing-creative",
    tags: ["OpenSEO", "MCP", "Technical SEO", "Keyword Research", "AI Agents"],
  },
  {
    slug: "geo-seo",
    title: "GEO-SEO",
    metaTitle: "GEO-SEO | AI Search Visibility Audit | TECONZ",
    metaDescription:
      "AI search visibility auditing tool evaluating crawler accessibility, structured data, and brand discoverability across generative search.",
    projectType: "Generative Engine Optimisation Tooling",
    engagementContext: "Search & AI Visibility Tooling",
    categoryLabel: "Marketing & Creative",
    summary:
      "An AI search visibility auditing tool designed to evaluate brand discoverability across generative search platforms and identify technical optimisation opportunities.",
    problem:
      "Sites that rank in traditional search can still be misread or skipped by AI search tools if crawler access, entity identity, and schema markup are incomplete.",
    contribution: [
      "Structured audit workflow covering AI citation analysis, crawler accessibility, and schema validation",
      "Technical SEO checks and structured PDF reporting",
    ],
    decisions: [
      "Paired generative search checks with foundational technical SEO and structured data verification so fixes benefit both classic and AI search.",
    ],
    heroImage: {
      src: "/portfolio/seo-geo-aeo/projects/geo-seo-project.webp",
      alt: "GEO-SEO AI search visibility audit graphic featuring a 3D blue quotation bubble, audit reports, Claude Code Skill badge, and six audit icons.",
      width: 1024,
      height: 682,
      caption: "GEO-SEO audit framework",
    },
    sections: [
      {
        id: "audit-areas",
        heading: "Audit Capabilities",
        body: "GEO-SEO evaluates six pillars of generative search readiness:",
        bullets: [
          "AI citation analysis",
          "Crawler accessibility",
          "Brand mention monitoring",
          "Structured data analysis",
          "Technical SEO auditing",
          "PDF reporting",
        ],
      },
    ],
    relatedServiceSlugs: ["seo-aeo-geo", "web-development"],
    contactService: "marketing-creative",
    tags: ["Claude Code", "GEO", "Technical SEO", "Schema Markup", "AI Search"],
  },
  {
    slug: "seo-aeo",
    title: "SEO + AEO",
    metaTitle: "SEO + AEO | AI Search Analytics Dashboard | TECONZ",
    metaDescription:
      "Analytics dashboard uniting organic search performance and AI-referred traffic tracking for clearer visibility reporting.",
    projectType: "Answer Engine Optimisation Analytics",
    engagementContext: "Search Analytics Tooling",
    categoryLabel: "Marketing & Creative",
    summary:
      "An analytics dashboard that brings organic search performance and AI-referred traffic together to provide insights into digital visibility and user engagement.",
    problem:
      "Teams tracking only traditional organic sessions miss how AI-referred visitors discover and engage with their pages.",
    contribution: [
      "Unified reporting across organic traffic, AI session tracking, and top-performing pages",
      "Engagement and traffic-share visibility alongside ad spend context",
    ],
    decisions: [
      "Consolidated organic and AI-referred metrics into one view rather than maintaining separate spreadsheets.",
    ],
    heroImage: {
      src: "/portfolio/seo-geo-aeo/projects/seo-aeo-project.webp",
      alt: "SEO + AEO AI Search Dashboard graphic featuring ascending 3D blue analytics bars, Graphed MCP label, and six search tracking metrics.",
      width: 1024,
      height: 682,
      caption: "SEO + AEO analytics overview",
    },
    sections: [
      {
        id: "metrics-tracked",
        heading: "Tracked Search & AI Metrics",
        body: "The dashboard focuses on six core visibility indicators:",
        bullets: [
          "AI session tracking",
          "Traffic share analysis",
          "Engagement monitoring",
          "Ad spend analysis",
          "Organic traffic monitoring",
          "Top-performing pages",
        ],
      },
    ],
    relatedServiceSlugs: ["seo-aeo-geo", "meta-ads"],
    contactService: "marketing-creative",
    tags: ["Graphed MCP", "AEO", "SEO Analytics", "AI Traffic"],
  },
  {
    slug: "social-media-creatives",
    title: "Social Media Creatives",
    metaTitle: "Social Media Creatives | Brand & Product Design | TECONZ",
    metaDescription:
      "Minimal product posts, Instagram carousels, and outdoor campaign creatives designed for clear visual communication.",
    projectType: "Social Media Design System",
    engagementContext: "Brand & Creative Portfolio",
    categoryLabel: "Marketing & Creative",
    summary:
      "Creative social media visuals designed to communicate brand identity, product features, and campaign messaging cleanly.",
    problem:
      "Generic social templates fail to highlight physical product details or maintain visual consistency across carousels and single-image posts.",
    contribution: [
      "Minimal product post templates and feature callout layouts",
      "Multi-slide Instagram carousel series and outdoor campaign visuals",
    ],
    decisions: [
      "Used clean typography and high-contrast product framing so key features stay legible on mobile feeds.",
    ],
    heroImage: {
      src: "/portfolio/brand-systems/projects/social-media-creatives.webp",
      alt: "Social Media Creatives portfolio preview.",
      width: 808,
      height: 632,
      caption: "Social media creative system",
    },
    sections: [
      {
        id: "gallery",
        heading: "Creative Series Gallery",
        body: "Selected layouts spanning minimal product posts, interactive carousels, and feature-focused campaign visuals.",
        media: [
          {
            src: "/portfolio/brand-systems/social-media-creatives/02-minimal-creatives-spread.webp",
            alt: "Minimal product social creatives collection",
            width: 1024,
            height: 563,
          },
          {
            src: "/portfolio/brand-systems/social-media-creatives/05-social-carousel-showcase.webp",
            alt: "Interactive Instagram carousel social media creative series",
            width: 1024,
            height: 563,
          },
          {
            src: "/portfolio/brand-systems/social-media-creatives/07-campaign-feature-creatives.webp",
            alt: "Product feature callout social creatives",
            width: 1024,
            height: 640,
          },
        ],
      },
    ],
    relatedServiceSlugs: ["branding-and-creative", "meta-ads"],
    contactService: "marketing-creative",
    tags: ["Social Media Design", "Carousels", "Product Creatives"],
  },
  {
    slug: "food-restaurant-social-media",
    title: "Food & Restaurant Social Media Design",
    metaTitle: "Food & Restaurant Social Media Design | TECONZ",
    metaDescription:
      "Promotional food and beverage creatives combining product photography, typography, and restaurant branding.",
    projectType: "Food & Restaurant Branding",
    engagementContext: "Brand & Creative Portfolio",
    categoryLabel: "Marketing & Creative",
    summary:
      "Food-focused promotional creatives combining product photography, bold typography, and cohesive restaurant branding.",
    problem:
      "Restaurant promotions need appetizing visual hierarchy that works immediately in fast-scrolling local social feeds.",
    contribution: [
      "Promotional creative direction for beverage and menu hero items",
      "Typography and layout templates tailored for restaurant campaigns",
    ],
    decisions: [
      "Kept copy minimal and paired color palettes directly with each featured menu item.",
    ],
    heroImage: {
      src: "/portfolio/brand-systems/food-restaurant/01-restaurant-cover.webp",
      alt: "Social media designs for restaurants overview creative",
      width: 1024,
      height: 768,
      caption: "Restaurant social media overview",
    },
    sections: [
      {
        id: "menu-creatives",
        heading: "Promotional Menu Creatives",
        body: "Individual campaign visuals highlighting signature drink and burger offerings.",
        media: [
          {
            src: "/portfolio/brand-systems/food-restaurant/02-mint-fresh-drink.webp",
            alt: "Mint fresh drink restaurant promotional creative",
            width: 819,
            height: 1024,
          },
          {
            src: "/portfolio/brand-systems/food-restaurant/03-delicious-burger.webp",
            alt: "Delicious burger restaurant promotional creative",
            width: 819,
            height: 1024,
          },
        ],
      },
    ],
    relatedServiceSlugs: ["branding-and-creative", "meta-ads"],
    contactService: "marketing-creative",
    tags: ["Restaurant Branding", "Social Design", "Food Photography"],
  },
] as const

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((item) => item.slug === slug)
}
