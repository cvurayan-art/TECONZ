"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ArrowRight, Briefcase, Home, Info, Layers, Mail } from "lucide-react"
import { LiquidNavbar, type LiquidNavItem } from "@/components/ui/liquid-glass-navbar"
import { TeconzLogo } from "@/components/teconz-logo"

const NAV_ITEMS: LiquidNavItem[] = [
  {
    label: "Home",
    href: "/",
    icon: <Home className="h-[18px] w-[18px]" strokeWidth={1.9} />,
    fx: "pop",
  },
  {
    label: "Services",
    href: "/services",
    icon: <Layers className="h-[18px] w-[18px]" strokeWidth={1.9} />,
    fx: "glow",
  },
  {
    label: "Work",
    href: "/work",
    icon: <Briefcase className="h-[18px] w-[18px]" strokeWidth={1.9} />,
    fx: "spin",
  },
  {
    label: "About",
    href: "/about",
    icon: <Info className="h-[18px] w-[18px]" strokeWidth={1.9} />,
    fx: "wave",
  },
  {
    label: "Contact",
    href: "/contact",
    icon: <Mail className="h-[18px] w-[18px]" strokeWidth={1.9} />,
    fx: "plane",
  },
]

export function TeconzHeader() {
  const pathname = usePathname()
  const isHome = pathname === "/"
  const isStickySubpage =
    pathname.startsWith("/services") || pathname.startsWith("/about")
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
      {/* Single-line level Liquid Glass capsule across all screen sizes */}
      <div
        className="teconz-header-bar pointer-events-auto mx-auto flex max-w-[1320px] flex-nowrap items-center justify-between gap-2 rounded-full border border-white/85 py-1.5 pl-3 pr-1.5 backdrop-blur-2xl backdrop-saturate-150 sm:gap-3 sm:px-5 sm:py-2.5 lg:gap-4 lg:px-7 lg:py-3.5"
        style={{
          background:
            "linear-gradient(135deg, rgba(226, 238, 255, 0.62) 0%, rgba(255, 255, 255, 0.52) 50%, rgba(213, 230, 255, 0.6) 100%)",
          boxShadow:
            "inset 0 1.5px 1.5px rgba(255, 255, 255, 0.96), inset 0 -2px 8px rgba(59, 130, 246, 0.12), 0 22px 48px -16px rgba(16, 56, 142, 0.2), 0 4px 14px rgba(16, 56, 142, 0.06)",
        }}
      >
        <TeconzLogo className="teconz-header-logo shrink-0" />

        <div className="flex min-w-0 items-center justify-end lg:justify-center">
          <LiquidNavbar
            items={NAV_ITEMS}
            active={activeIndex}
            onChange={(index) => setSelectedIndex(index)}
            tone="light"
            sound={false}
            className="teconz-liquid-nav"
          />
        </div>

        <Link
          href="/contact"
          className="group hidden shrink-0 items-center gap-2.5 rounded-full border border-white/90 px-6 py-3 text-[15px] font-semibold text-[#104BE3] transition-all duration-200 hover:-translate-y-[1px] active:scale-[0.98] lg:inline-flex"
          style={{
            background:
              "linear-gradient(180deg, rgba(240, 246, 255, 0.92) 0%, rgba(206, 224, 255, 0.85) 100%)",
            boxShadow:
              "inset 0 1.5px 1px rgba(255, 255, 255, 1), inset 0 -2px 6px rgba(37, 99, 235, 0.14), 0 10px 24px -8px rgba(21, 82, 232, 0.3)",
          }}
        >
          <span>Let&apos;s Talk</span>
          <ArrowRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
            strokeWidth={2}
          />
        </Link>
      </div>
    </header>
  )
}
