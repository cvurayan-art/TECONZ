export type NavIconKey = "home" | "services" | "work" | "about" | "contact"

export type NavLinkConfig = {
  label: string
  href: string
  iconKey: NavIconKey
  fx: "pop" | "glow" | "spin" | "wave" | "plane"
}

export const PRIMARY_NAV_ITEMS: readonly NavLinkConfig[] = [
  {
    label: "Home",
    href: "/",
    iconKey: "home",
    fx: "pop",
  },
  {
    label: "Services",
    href: "/services",
    iconKey: "services",
    fx: "glow",
  },
  {
    label: "Work",
    href: "/work",
    iconKey: "work",
    fx: "spin",
  },
  {
    label: "About",
    href: "/about",
    iconKey: "about",
    fx: "wave",
  },
  {
    label: "Contact",
    href: "/contact",
    iconKey: "contact",
    fx: "plane",
  },
] as const
