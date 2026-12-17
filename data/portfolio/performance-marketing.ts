import type { WorkProject } from "@/types/portfolio"

export const PERFORMANCE_MARKETING_FOLDER: WorkProject = {
  id: "marketing-creative",
  category: "Marketing & Creative",
  label: "Performance Marketing",
  tone: "light",
  art: "none",
  seed: 5,
  action: "more",
  labelPlacement: "bottom-left",
  summary: "Paid social campaigns, creative testing and seasonal promotions for e-commerce brands.",
  files: [
    {
      name: "LiftAXO",
      meta: "Meta Ads · Creative analysis",
      image: "/portfolio/performance-marketing/projects/liftaxo.webp",
    },
    {
      name: "VoltaBeam",
      meta: "Meta Ads · Creative test plan",
      image: "/portfolio/performance-marketing/projects/voltabeam.webp",
    },
    {
      name: "Present Panic",
      meta: "Meta Ads · Seasonal campaign",
      image: "/portfolio/performance-marketing/projects/present-panic.webp",
    },
  ],
  campaignProjects: [
    {
      id: "pm-liftaxo",
      title: "LiftAXO",
      category: "Meta Ads · Creative analysis",
      image: "/portfolio/performance-marketing/projects/liftaxo.webp",
      imageWidth: 976,
      imageHeight: 1220,
      alt: "LiftAXO static ad concept showing a phone on the gym floor and a magnetic bag on a rack.",
      caption: "Static ad concept",
      summary:
        "The gym demo had a lower click-through rate than a first-person ad, yet earned more per pound spent.",
      detailTitle: "Which ad earned more per pound spent?",
      detail:
        "For 1–31 October 2026, the LiftAXO portfolio reports 4.71× purchase ROAS for the gym demo and 1.25× for the first-person ad (POV 1). These figures apply to those two Meta ads only. The static concept shown here is a separate creative.",
      test: "Retest both ads with the same audience, budget and offer before moving more spend to the gym demo.",
      frameGradient: "linear-gradient(140deg, #e9f5ff, #d6e5f9)",
    },
    {
      id: "pm-voltabeam",
      title: "VoltaBeam",
      category: "Meta Ads · Creative test plan",
      image: "/portfolio/performance-marketing/projects/voltabeam.webp",
      imageWidth: 1020,
      imageHeight: 1020,
      alt: "VoltaBeam ad showing a magnetic work light illuminating a car engine from under the bonnet.",
      caption: "Automotive ad creative",
      summary:
        "A proposed test compares two uses for a hands-free work light, from home maintenance to roadside repairs.",
      detailTitle: "Routine maintenance or a roadside repair?",
      detail:
        "The ad shows the light attached to the car so a driver can see the engine and use both hands for tools. The same benefit could matter during a breakdown.",
      test: "Compare a driveway maintenance ad with a roadside repair ad. Keep the UK audience, offer and product page the same, then compare cost per purchase.",
      frameGradient: "linear-gradient(140deg, #ebf3fa, #d6e1f1)",
    },
    {
      id: "pm-present-panic",
      title: "Present Panic",
      category: "Meta Ads · Seasonal campaign",
      image: "/portfolio/performance-marketing/projects/present-panic.webp",
      imageWidth: 976,
      imageHeight: 1220,
      alt: "Present Panic Christmas creative showing a shopper browsing gifts on a laptop.",
      caption: "Christmas campaign creative",
      summary:
        "A Christmas campaign for UK gift shoppers, with a proposed quiz to narrow the choice to five to ten gifts.",
      detailTitle: "Does a shorter gift list help shoppers choose?",
      detail:
        "The Christmas campaign focused on shoppers who know their budget but need help choosing a present. A Gift Finder could suggest five to ten ideas based on the recipient, their interests and the shopper’s budget.",
      test: "Split traffic from the same ad between the Gift Finder and a standard collection. Keep products and prices consistent. Compare orders per 100 visitors and revenue per visitor.",
      frameGradient: "linear-gradient(140deg, #e8f9ff, #cde7fa)",
    },
  ],
}
