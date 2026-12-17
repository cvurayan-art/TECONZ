import type { WorkProject } from "@/types/portfolio"

export const AUTOMATION_TOOLS_FOLDER: WorkProject = {
  id: "cloud-automation",
  category: "Software & AI",
  label: "Automation & Tools",
  tone: "dark",
  art: "none",
  seed: 23,
  action: "more",
  labelPlacement: "bottom-left",
  summary:
    "Intelligent workflows, AI-powered tools and business automation that simplify everyday operations.",
  files: [
    {
      name: "WhatsApp Order Automation",
      meta: "Business Automation",
      image: "/portfolio/automation-tools/projects/whatsapp-order-automation.webp",
    },
    {
      name: "AI Email Auto-Reply Agent",
      meta: "AI-Powered Automation",
      image: "/portfolio/automation-tools/projects/ai-email-auto-reply-agent.webp",
    },
    {
      name: "Dropshipping Automation System",
      meta: "E-Commerce Automation",
      image: "/portfolio/automation-tools/projects/dropshipping-automation-system.webp",
    },
  ],
  automationProjects: [
    {
      id: "whatsapp-order-automation",
      title: "WhatsApp Order Automation",
      category: "Business Automation",
      image: "/portfolio/automation-tools/projects/whatsapp-order-automation.webp",
      imageWidth: 1024,
      imageHeight: 576,
      alt: "WhatsApp Order Automation workflow diagram showing interactive WhatsApp menu chat messages alongside n8n webhook, router, order confirmation, SQLite save, and tracking steps.",
      description:
        "Automated WhatsApp ordering system that manages product menus, customer orders, confirmations and real-time status updates.",
      tags: ["n8n", "WhatsApp Business API", "Node.js", "SQLite"],
    },
    {
      id: "ai-email-auto-reply-agent",
      title: "AI Email Auto-Reply Agent",
      category: "AI-Powered Automation",
      image: "/portfolio/automation-tools/projects/ai-email-auto-reply-agent.webp",
      imageWidth: 1024,
      imageHeight: 576,
      alt: "AI Email Auto-Reply Agent workflow diagram showing Gmail draft approval alongside fetch, classify, retrieve, draft, review, verify, send, and audit stages.",
      description:
        "An intelligent email assistant that classifies incoming messages, retrieves relevant information and generates contextual replies with human approval before sending.",
      tags: ["n8n", "OpenAI", "FastAPI", "Gmail API", "RAG", "SQLite"],
    },
    {
      id: "dropshipping-automation-system",
      title: "Dropshipping Automation System",
      category: "E-Commerce Automation",
      image: "/portfolio/automation-tools/projects/dropshipping-automation-system.webp",
      imageWidth: 1024,
      imageHeight: 576,
      alt: "Dropshipping Automation System workflow diagram showing Shopify, WooCommerce, and Amazon integration from order import and stock check to supplier confirmation and tracking sync.",
      description:
        "An automated e-commerce workflow that manages order processing, inventory synchronisation, supplier coordination and shipment tracking.",
      tags: [
        "Shopify",
        "WooCommerce",
        "Amazon",
        "Inventory Sync",
        "Workflow Automation",
      ],
    },
  ],
}
