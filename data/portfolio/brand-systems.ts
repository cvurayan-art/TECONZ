export type BrandScreenshotPage = {
  src: string
  alt: string
  width: number
  height: number
}

export type BrandSystemProject = {
  id: string
  title: string
  category: string
  description: string
  thumbnail: string
  thumbnailWidth: number
  thumbnailHeight: number
  screenshots: BrandScreenshotPage[]
}

export const BRAND_SYSTEMS_META = {
  id: "brand-growth",
  label: "Brand Systems",
  coverImage: "/portfolio/brand-systems/cover.webp",
  description:
    "Distinctive brand identities, social media creatives and consistent visual design across digital platforms.",
} as const

export const BRAND_SYSTEMS_PROJECTS: BrandSystemProject[] = [
  {
    id: "present-panic-social-media",
    title: "Present Panic",
    category: "E-Commerce Branding",
    description:
      "Complete visual brand identity, packaging collateral, and gifting social creatives showcased across scrollable brand pages.",
    thumbnail: "/portfolio/brand-systems/present-panic/01-brand-mark.webp",
    thumbnailWidth: 1024,
    thumbnailHeight: 1024,
    screenshots: [
      {
        src: "/portfolio/brand-systems/present-panic/01-brand-mark.webp",
        alt: "Present Panic brand monogram and wordmark",
        width: 1024,
        height: 1024,
      },
      {
        src: "/portfolio/brand-systems/present-panic/02-about-brand.webp",
        alt: "Present Panic brand story and signature ribbon identity",
        width: 760,
        height: 1024,
      },
      {
        src: "/portfolio/brand-systems/present-panic/03-packaging-collateral.webp",
        alt: "Present Panic luxury gift bags, stationery cards, gift tags, and packaging",
        width: 1024,
        height: 819,
      },
      {
        src: "/portfolio/brand-systems/present-panic/04-campaign-find-a-gift.webp",
        alt: "Present Panic campaign creative highlighting thoughtful gift moments",
        width: 760,
        height: 1024,
      },
      {
        src: "/portfolio/brand-systems/present-panic/05-campaign-celebration.webp",
        alt: "Present Panic celebration gifting creative",
        width: 760,
        height: 1024,
      },
      {
        src: "/portfolio/brand-systems/present-panic/06-campaign-discovery.webp",
        alt: "Present Panic gift discovery campaign visual",
        width: 760,
        height: 1024,
      },
      {
        src: "/portfolio/brand-systems/present-panic/07-campaign-lifestyle.webp",
        alt: "Present Panic lifestyle gifting creative",
        width: 760,
        height: 1024,
      },
    ],
  },
  {
    id: "social-media-creatives",
    title: "Social Media Creatives",
    category: "Social Media Design",
    description:
      "Creative social media visuals designed to communicate brand identity and capture audience attention.",
    thumbnail: "/portfolio/brand-systems/projects/social-media-creatives.webp",
    thumbnailWidth: 808,
    thumbnailHeight: 632,
    screenshots: [
      {
        src: "/portfolio/brand-systems/social-media-creatives/01-fitness-hero.webp",
        alt: "Fitness brand social media design overview",
        width: 955,
        height: 1024,
      },
      {
        src: "/portfolio/brand-systems/social-media-creatives/02-minimal-creatives-spread.webp",
        alt: "Minimal product social creatives collection",
        width: 1024,
        height: 563,
      },
      {
        src: "/portfolio/brand-systems/social-media-creatives/03-minimal-product-posts-1.webp",
        alt: "Grip strength meter and magnetic mount social creatives",
        width: 1024,
        height: 640,
      },
      {
        src: "/portfolio/brand-systems/social-media-creatives/04-minimal-product-posts-2.webp",
        alt: "Multifunctional push-up board and precision dynamometer social posts",
        width: 1024,
        height: 640,
      },
      {
        src: "/portfolio/brand-systems/social-media-creatives/05-social-carousel-showcase.webp",
        alt: "Interactive Instagram carousel social media creative series",
        width: 1024,
        height: 563,
      },
      {
        src: "/portfolio/brand-systems/social-media-creatives/06-campaign-outdoor-creatives.webp",
        alt: "Adventure and training social campaign creatives",
        width: 1024,
        height: 640,
      },
      {
        src: "/portfolio/brand-systems/social-media-creatives/07-campaign-feature-creatives.webp",
        alt: "Product feature callout social creatives",
        width: 1024,
        height: 640,
      },
    ],
  },
  {
    id: "food-restaurant-social-media",
    title: "Food & Restaurant Social Media Design",
    category: "Food & Restaurant Branding",
    description:
      "Food-focused promotional creatives combining product photography, typography and restaurant branding.",
    thumbnail: "/portfolio/brand-systems/food-restaurant/01-restaurant-cover.webp",
    thumbnailWidth: 1024,
    thumbnailHeight: 768,
    screenshots: [
      {
        src: "/portfolio/brand-systems/food-restaurant/01-restaurant-cover.webp",
        alt: "Social media designs for restaurants overview creative",
        width: 1024,
        height: 768,
      },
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
]
