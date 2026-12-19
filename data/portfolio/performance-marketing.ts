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
      name: "PawSpout",
      meta: "Meta Ads · Pet e-commerce",
      image: "/portfolio/performance-marketing/projects/pawspout.webp",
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
      analyticsImage: "/portfolio/performance-marketing/analytics/liftaxo-analytics.webp",
      analyticsWidth: 1604,
      analyticsHeight: 1024,
      analyticsAlt:
        "LiftAXO Shopify Analytics dashboard showing US$6,324.61 total sales, 203 orders, and US$30.76 average order value across Magnetic Water Bottle Bag and gym accessories.",
      analyticsCaption: "Shopify Analytics · Year to date (1 Jan – 30 Oct)",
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
      analyticsImage: "/portfolio/performance-marketing/analytics/voltabeam-analytics.webp",
      analyticsWidth: 1629,
      analyticsHeight: 979,
      analyticsAlt:
        "VoltaBeam Shopify dashboard showing 363 sessions, $1,911 total sales, 33 orders, and 8.53% conversion rate.",
      analyticsCaption: "Shopify Analytics · Store performance overview",
    },
    {
      id: "pm-pawspout",
      title: "PawSpout",
      category: "Meta Ads · Pet e-commerce",
      url: "https://pawspout.com/",
      image: "/portfolio/performance-marketing/projects/pawspout.webp",
      imageWidth: 1899,
      imageHeight: 1055,
      alt: "PawSpout Happy Pets Happy Homes pet store hero showcasing a smiling dog and shop collection CTA.",
      caption: "PawSpout storefront showcase",
      summary:
        "Product-led Meta campaigns driving high-intent pet owners directly to the stainless-steel Cat Water Fountain offer.",
      detailTitle: "Why product-first creatives lowered acquisition cost",
      detail:
        "Running water visuals paired with stainless-steel hygiene messaging turned casual pet scrollers into buyers, reaching $1,911.94 in total sales across 33 orders with an average order value of $50.06.",
      test: "Split-test a hydration benefit hook against a quiet-pump feature demo across identical pet-owner audiences and compare cost per purchase.",
      frameGradient: "linear-gradient(140deg, #f3ecff, #dcd0ff)",
      analyticsImage: "/portfolio/performance-marketing/analytics/pawspout-analytics.webp",
      analyticsWidth: 1614,
      analyticsHeight: 972,
      analyticsAlt:
        "PawSpout Shopify Analytics dashboard showing $1,911.94 total sales, 33 orders, and $50.06 average order value for Cat Water Fountain.",
      analyticsCaption: "Shopify Analytics · Campaign performance snapshot",
    },
  ],
}
