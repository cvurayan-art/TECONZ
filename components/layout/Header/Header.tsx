"use client"

import * as React from "react"
import { usePathname } from "next/navigation"
import { Briefcase, Home, Info, Layers, Mail } from "lucide-react"
import { LiquidNavbar, type LiquidNavItem } from "@/components/layout/Navbar/LiquidGlassNavbar"
import { TeconzLogo } from "@/components/shared/Logo/TeconzLogo"
import { PRIMARY_NAV_ITEMS, type NavIconKey } from "@/data/navigation/navigation"

const NAV_ICON_MAP: Record<NavIconKey, React.ReactNode> = {
  home: <Home className="h-[18px] w-[18px]" strokeWidth={1.9} />,
  services: <Layers className="h-[18px] w-[18px]" strokeWidth={1.9} />,
  work: <Briefcase className="h-[18px] w-[18px]" strokeWidth={1.9} />,
  about: <Info className="h-[18px] w-[18px]" strokeWidth={1.9} />,
  contact: <Mail className="h-[18px] w-[18px]" strokeWidth={1.9} />,
}

const NAV_ITEMS: LiquidNavItem[] = PRIMARY_NAV_ITEMS.map((item) => ({
  label: item.label,
  href: item.href,
  icon: NAV_ICON_MAP[item.iconKey],
  fx: item.fx,
}))

export function TeconzHeader() {
  const pathname = usePathname()
  const isHome = pathname === "/"
  const isServices = pathname.startsWith("/services")
  const isStickySubpage = isServices || pathname.startsWith("/about")
  const routeIndex = pathname.startsWith("/services")
    ? 1
    : pathname.startsWith("/work")
      ? 2
      : pathname.startsWith("/about")
        ? 3
        : pathname.startsWith("/contact")
          ? 4
          : 0
  const [prevPath, setPrevPath] = React.useState(pathname)
  const [selectedIndex, setSelectedIndex] = React.useState<number | null>(null)

  if (prevPath !== pathname) {
    setPrevPath(pathname)
    setSelectedIndex(null)
  }

  React.useEffect(() => {
    if (selectedIndex === null) return
    const timer = window.setTimeout(() => setSelectedIndex(null), 5000)
    return () => window.clearTimeout(timer)
  }, [selectedIndex, pathname])

  const activeIndex = selectedIndex ?? routeIndex

  return (
    <header
      className={[
        "pointer-events-none z-40 w-full px-2.5 pt-3 sm:px-6 sm:pt-5 lg:px-12 lg:pt-6",
        isStickySubpage
          ? "fixed inset-x-0 top-0"
          : isHome
            ? "sticky top-0 min-[761px]:fixed min-[761px]:inset-x-0 min-[761px]:top-0"
            : "absolute inset-x-0 top-0",
      ].join(" ")}
    >
      {/* Compact centered Liquid Glass header capsule across all screen sizes */}
      <div
        className="teconz-header-bar pointer-events-auto mx-auto flex w-full max-w-[1320px] flex-nowrap items-center justify-between gap-2 rounded-full border border-white/85 py-1.5 pl-3 pr-1.5 backdrop-blur-2xl backdrop-saturate-150 sm:gap-3 sm:px-5 sm:py-2.5 md:w-fit md:max-w-full md:justify-center md:gap-5 md:py-2 md:pl-6 md:pr-2.5 lg:gap-7 lg:py-2.5 lg:pl-7 lg:pr-3"
        style={{
          background:
            "linear-gradient(135deg, rgba(226, 238, 255, 0.62) 0%, rgba(255, 255, 255, 0.52) 50%, rgba(213, 230, 255, 0.6) 100%)",
          boxShadow:
            "inset 0 1.5px 1.5px rgba(255, 255, 255, 0.96), inset 0 -2px 8px rgba(59, 130, 246, 0.12), 0 22px 48px -16px rgba(16, 56, 142, 0.2), 0 4px 14px rgba(16, 56, 142, 0.06)",
        }}
      >
        <TeconzLogo className="teconz-header-logo shrink-0" />

        <div className="flex min-w-0 items-center justify-end">
          <LiquidNavbar
            items={NAV_ITEMS}
            active={activeIndex}
            onChange={(index) => setSelectedIndex(index)}
            tone="light"
            sound={false}
            className="teconz-liquid-nav"
          />
        </div>
      </div>
    </header>
  )
}
