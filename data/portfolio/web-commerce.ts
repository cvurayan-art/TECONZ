import type { ArtRecipe } from "@/components/work/FolderCards/GlassFolderCards"
import type { WorkProject } from "@/types/portfolio"

const TECONZ_COBALT_STREAK: ArtRecipe = {
  style: "streak",
  colors: ["#f4f8ff", "#cfe1ff", "#5c95ff", "#0755ff", "#0b2466", "#dbeafe"],
  scale: 0.68,
  warp: 1.5,
  angle: -0.52,
  gloss: 0.28,
  veins: 0,
}

export const WEB_COMMERCE_FOLDER: WorkProject = {
  id: "web-commerce",
  category: "Web & Commerce",
  label: "Web & Commerce",
  tone: "light",
  art: TECONZ_COBALT_STREAK,
  seed: 7,
  backStyle: {
    backgroundColor: "#cbe5ff",
    backgroundImage: "url('/portfolio/web-commerce/cover.webp')",
    backgroundSize: "100% 40%",
    backgroundPosition: "center top",
    backgroundRepeat: "no-repeat",
  },
  frontTint:
    "linear-gradient(155deg, rgba(178, 217, 255, 0.88) 0%, rgba(214, 235, 255, 0.9) 42%, rgba(246, 250, 255, 0.96) 100%)",
  inkColor: "#0a1d42",
  inkSoftColor: "rgba(10, 29, 66, 0.64)",
  action: "more",
  labelPlacement: "bottom-left",
  summary: "High-converting storefronts, modular design systems, and sub-second Next.js commerce builds.",
  files: [
    {
      name: "LiftAXO",
      meta: "Fitness E-commerce",
      image: "/portfolio/web-commerce/projects/liftaxo-desktop.webp",
      href: "https://liftaxo.com/",
    },
    {
      name: "Present Panic",
      meta: "Gifting E-commerce",
      image: "/portfolio/web-commerce/projects/present-panic-desktop.webp",
      href: "https://www.presentpanic.com/",
    },
    {
      name: "VoltaBeam",
      meta: "Product E-commerce",
      image: "/portfolio/web-commerce/projects/voltabeam-desktop.webp",
      href: "https://www.voltabeam.com/",
    },
  ],
  liveProjects: [
    {
      id: "liftaxo",
      name: "LiftAXO",
      category: "Fitness E-commerce",
      description: "A modern e-commerce storefront for innovative fitness accessories.",
      url: "https://liftaxo.com/",
      desktopImage: "/portfolio/web-commerce/projects/liftaxo-desktop.webp",
      mobileImage: "/portfolio/web-commerce/projects/liftaxo-mobile.webp",
      accentColor: "#e8410a",
      badgeBg: "rgba(232, 65, 10, 0.1)",
      badgeText: "#c83304",
    },
    {
      id: "present-panic",
      name: "Present Panic",
      category: "Gifting E-commerce",
      description: "A curated gifting platform designed to simplify gift discovery.",
      url: "https://www.presentpanic.com/",
      desktopImage: "/portfolio/web-commerce/projects/present-panic-desktop.webp",
      mobileImage: "/portfolio/web-commerce/projects/present-panic-mobile.webp",
      accentColor: "#0b2d19",
      badgeBg: "rgba(11, 45, 25, 0.1)",
      badgeText: "#0b2d19",
    },
    {
      id: "voltabeam",
      name: "VoltaBeam",
      category: "Product E-commerce",
      description: "A product-focused e-commerce experience for magnetic work lights.",
      url: "https://www.voltabeam.com/",
      desktopImage: "/portfolio/web-commerce/projects/voltabeam-desktop.webp",
      mobileImage: "/portfolio/web-commerce/projects/voltabeam-mobile.webp",
      accentColor: "#171511",
      badgeBg: "rgba(204, 255, 0, 0.38)",
      badgeText: "#171511",
    },
  ],
}
