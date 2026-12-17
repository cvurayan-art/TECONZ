import type { ArtRecipe } from "@/components/work/FolderCards/GlassFolderCards"
import type { WorkProject } from "@/types/portfolio"

const TECONZ_NEURAL_MARBLE: ArtRecipe = {
  style: "marble",
  colors: ["#030a1c", "#0c2259", "#1d4ed8", "#0755ff", "#60a5fa", "#dbeafe"],
  scale: 0.64,
  warp: 3.1,
  angle: -0.45,
  gloss: 0.55,
  veins: 0.45,
}

export const SOFTWARE_AI_FOLDER: WorkProject = {
  id: "software-ai",
  category: "Software & AI",
  label: "Software & AI",
  tone: "dark",
  art: TECONZ_NEURAL_MARBLE,
  seed: 14,
  backStyle: {
    backgroundColor: "#030916",
    backgroundImage: "url('/portfolio/software-ai/cover.webp')",
    backgroundSize: "100% 40%",
    backgroundPosition: "center top",
    backgroundRepeat: "no-repeat",
  },
  frontTint:
    "linear-gradient(180deg, rgba(12, 34, 86, 0.28) 0%, rgba(10, 26, 72, 0.66) 46%, rgba(6, 16, 48, 0.92) 100%)",
  inkColor: "#ffffff",
  inkSoftColor: "rgba(219, 234, 254, 0.78)",
  action: "more",
  labelPlacement: "bottom-left",
  summary: "Production LLM workflows, retrieval pipelines, and autonomous internal ops tooling.",
  files: [
    {
      name: "AI Scholar Hunt",
      meta: "AI & Education",
      image: "/portfolio/software-ai/projects/ai-scholar-hunt-desktop.webp",
      href: "https://asad-aziz-ai-scholar-hunt.hf.space/",
    },
    {
      name: "Personalized Learning Through Emotions",
      meta: "Artificial Intelligence",
      image: "/portfolio/software-ai/projects/emotion-learning-desktop.webp",
      href: "https://asad-aziz-personalized-learning-through-emotions.hf.space/",
    },
    {
      name: "Brain Tumor Detection",
      meta: "Medical AI Research",
      image: "/portfolio/software-ai/projects/brain-tumor-detection-desktop.webp",
      href: "https://asad-aziz-brain-tumor-detection.hf.space/",
    },
  ],
  liveProjects: [
    {
      id: "ai-scholar-hunt",
      name: "AI Scholar Hunt",
      category: "AI & Education",
      description: "An AI-powered scholarship discovery and application assistance platform.",
      url: "https://asad-aziz-ai-scholar-hunt.hf.space/",
      desktopImage: "/portfolio/software-ai/projects/ai-scholar-hunt-desktop.webp",
      mobileImage: "/portfolio/software-ai/projects/ai-scholar-hunt-mobile.webp",
      accentColor: "#0066cc",
      badgeBg: "rgba(0, 102, 204, 0.1)",
      badgeText: "#0052a3",
    },
    {
      id: "emotion-learning",
      name: "Personalized Learning Through Emotions",
      category: "Artificial Intelligence",
      description: "A personalized learning project based on emotion recognition.",
      url: "https://asad-aziz-personalized-learning-through-emotions.hf.space/",
      desktopImage: "/portfolio/software-ai/projects/emotion-learning-desktop.webp",
      mobileImage: "/portfolio/software-ai/projects/emotion-learning-mobile.webp",
      accentColor: "#1e40af",
      badgeBg: "rgba(30, 64, 175, 0.1)",
      badgeText: "#1e40af",
    },
    {
      id: "brain-tumor-detection",
      name: "Brain Tumor Detection",
      category: "Medical AI Research",
      description: "An AI-based research project exploring brain tumor detection through medical imaging.",
      url: "https://asad-aziz-brain-tumor-detection.hf.space/",
      desktopImage: "/portfolio/software-ai/projects/brain-tumor-detection-desktop.webp",
      mobileImage: "/portfolio/software-ai/projects/brain-tumor-detection-mobile.webp",
      accentColor: "#0095b6",
      badgeBg: "rgba(0, 149, 182, 0.12)",
      badgeText: "#00738d",
    },
  ],
}
