export type HomeServiceItem = {
  id: "web" | "marketing" | "software";
  title: string;
  tagline: string;
  description: string;
  points: readonly [string, string, string];
};

export const INITIAL_SERVICE_INDEX = 2;

export const HOME_SERVICES: readonly HomeServiceItem[] = [
  {
    id: "web",
    title: "Web & Commerce",
    tagline: "Sites and stores that sell",
    description:
      "Fast, conversion-minded websites and online stores built to turn visitors into customers.",
    points: ["Business websites", "E-commerce stores", "SEO and performance"],
  },
  {
    id: "marketing",
    title: "Marketing & Creative",
    tagline: "Stories people remember",
    description:
      "Brand identity, content and campaigns that get you noticed and keep you top of mind.",
    points: ["Brand identity", "Social and content", "Paid campaigns"],
  },
  {
    id: "software",
    title: "Software & AI",
    tagline: "Systems that work for you",
    description:
      "Custom apps, automation and AI assistants that remove busywork and open new revenue.",
    points: ["Custom web apps", "Workflow automation", "AI assistants"],
  },
];
