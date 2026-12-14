"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ArrowRight, Briefcase, Home, Info, Layers, Mail, Menu, X } from "lucide-react"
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
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false)
  const menuButtonRef = React.useRef<HTMLButtonElement>(null)
  const mobileDrawerRef = React.useRef<HTMLDivElement>(null)

  if (prevPath !== pathname) {
    setPrevPath(pathname)
    setSelectedIndex(null)
    setMobileMenuOpen(false)
  }

  const activeIndex = selectedIndex ?? routeIndex

  // Prevent background scrolling while mobile menu is open & close on resize to desktop
  React.useEffect(() => {
    if (!mobileMenuOpen) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }
    const onResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileMenuOpen(false)
      }
    }

    window.addEventListener("keydown", onKeyDown)
    window.addEventListener("resize", onResize)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener("keydown", onKeyDown)
      window.removeEventListener("resize", onResize)
    }
  }, [mobileMenuOpen])

  // Focus first link when mobile menu opens via keyboard
  React.useEffect(() => {
    if (!mobileMenuOpen) return
    const firstLink = mobileDrawerRef.current?.querySelector<HTMLAnchorElement>("a")
    firstLink?.focus({ preventScroll: true })
  }, [mobileMenuOpen])

  return (
    <>
      {/* Mobile menu backdrop */}
      {mobileMenuOpen ? (
        <div
          aria-hidden="true"
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-0 z-40 bg-[#081736]/20 backdrop-blur-[3px] transition-opacity duration-200 lg:hidden"
        />
      ) : null}

      <header
        className={[
          "z-50 w-full px-4 pt-3.5 sm:px-8 sm:pt-5 lg:z-30 lg:px-12 lg:pt-6",
          isHome
            ? "relative lg:absolute lg:inset-x-0 lg:top-0"
            : "absolute inset-x-0 top-0",
        ].join(" ")}
      >
        <div className="relative mx-auto max-w-[1320px]">
          {/* Full-width floating Liquid Glass bar */}
          <div
            className="flex items-center justify-between gap-3 rounded-full border border-white/85 px-4 py-2.5 backdrop-blur-2xl backdrop-saturate-150 sm:px-6 sm:py-3 lg:gap-4 lg:px-7 lg:py-3.5"
            style={{
              background:
                "linear-gradient(135deg, rgba(226, 238, 255, 0.62) 0%, rgba(255, 255, 255, 0.52) 50%, rgba(213, 230, 255, 0.6) 100%)",
              boxShadow:
                "inset 0 1.5px 1.5px rgba(255, 255, 255, 0.96), inset 0 -2px 8px rgba(59, 130, 246, 0.12), 0 22px 48px -16px rgba(16, 56, 142, 0.2), 0 4px 14px rgba(16, 56, 142, 0.06)",
            }}
          >
            <TeconzLogo />

            {/* Desktop LiquidNavbar (preserved 100% on lg+) */}
            <div className="hidden lg:flex lg:w-auto lg:justify-center">
              <LiquidNavbar
                items={NAV_ITEMS}
                active={activeIndex}
                onChange={(index) => setSelectedIndex(index)}
                tone="light"
                sound={false}
                className="teconz-liquid-nav"
              />
            </div>

            {/* Right controls: Let's Talk CTA + Mobile Hamburger Toggle */}
            <div className="flex items-center gap-2 sm:gap-2.5">
              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="group hidden min-[390px]:inline-flex items-center gap-2 rounded-full border border-white/90 px-4 py-2.5 text-[13.5px] font-semibold text-[#104BE3] transition-all duration-200 hover:-translate-y-[1px] active:scale-[0.98] sm:px-5 sm:text-[14.5px] lg:gap-2.5 lg:px-6 lg:py-3 lg:text-[15px]"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(240, 246, 255, 0.92) 0%, rgba(206, 224, 255, 0.85) 100%)",
                  boxShadow:
                    "inset 0 1.5px 1px rgba(255, 255, 255, 1), inset 0 -2px 6px rgba(37, 99, 235, 0.14), 0 10px 24px -8px rgba(21, 82, 232, 0.3)",
                }}
              >
                <span>Let&apos;s Talk</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 lg:h-4 lg:w-4"
                  strokeWidth={2}
                />
              </Link>

              <button
                ref={menuButtonRef}
                type="button"
                aria-expanded={mobileMenuOpen}
                aria-controls="teconz-mobile-menu"
                aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/90 text-[#091429] transition-all duration-200 hover:bg-white/80 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0755ff] lg:hidden"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(255, 255, 255, 0.88) 0%, rgba(226, 238, 255, 0.75) 100%)",
                  boxShadow:
                    "inset 0 1px 1px rgba(255, 255, 255, 1), 0 8px 18px -8px rgba(16, 56, 142, 0.25)",
                }}
              >
                {mobileMenuOpen ? (
                  <X className="h-5 w-5 text-[#0755ff]" strokeWidth={2.1} />
                ) : (
                  <Menu className="h-5 w-5" strokeWidth={2.1} />
                )}
              </button>
            </div>
          </div>

          {/* Mobile & Tablet Liquid Glass Dropdown Drawer */}
          <div
            ref={mobileDrawerRef}
            id="teconz-mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            hidden={!mobileMenuOpen}
            className={[
              "absolute inset-x-0 top-[calc(100%+10px)] z-50 origin-top rounded-[26px] border border-white/90 p-3 backdrop-blur-2xl backdrop-saturate-150 transition-all duration-200 lg:hidden",
              mobileMenuOpen
                ? "pointer-events-auto translate-y-0 scale-100 opacity-100"
                : "pointer-events-none -translate-y-2 scale-[0.98] opacity-0",
            ].join(" ")}
            style={{
              background:
                "linear-gradient(145deg, rgba(242, 248, 255, 0.94) 0%, rgba(226, 238, 255, 0.9) 100%)",
              boxShadow:
                "inset 0 1.5px 2px rgba(255, 255, 255, 1), 0 28px 60px -18px rgba(12, 42, 112, 0.32), 0 6px 18px rgba(12, 42, 112, 0.1)",
            }}
          >
            <nav aria-label="Primary mobile" className="flex flex-col gap-1">
              {NAV_ITEMS.map((item, index) => {
                const isActive = activeIndex === index
                return (
                  <Link
                    key={item.href}
                    href={item.href ?? "/"}
                    onClick={() => {
                      setSelectedIndex(index)
                      setMobileMenuOpen(false)
                    }}
                    aria-current={isActive ? "page" : undefined}
                    className={[
                      "flex min-h-[48px] items-center justify-between rounded-[18px] px-4 py-3 text-[15.5px] font-semibold transition-all duration-150",
                      isActive
                        ? "border border-white/95 bg-white/90 text-[#0755ff] shadow-[0_8px_20px_-8px_rgba(7,85,255,0.28),inset_0_1px_0_rgba(255,255,255,1)]"
                        : "text-[#091429] hover:bg-white/60 active:bg-white/80",
                    ].join(" ")}
                  >
                    <span className="flex items-center gap-3">
                      <span
                        className={
                          isActive
                            ? "text-[#0755ff]"
                            : "text-[#414c60]"
                        }
                      >
                        {item.icon}
                      </span>
                      <span>{item.label}</span>
                    </span>
                    {isActive ? (
                      <span className="h-2 w-2 rounded-full bg-[#0755ff]" aria-hidden="true" />
                    ) : null}
                  </Link>
                )
              })}
            </nav>

            <div className="mt-2.5 border-t border-[#c7daf7]/70 pt-2.5">
              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-[18px] bg-[#0755ff] px-5 py-3 text-[15px] font-semibold text-white shadow-[0_12px_24px_-8px_rgba(7,85,255,0.45)] transition-colors hover:bg-[#0047ed] active:scale-[0.99]"
              >
                <span>Start a Project</span>
                <ArrowRight className="h-4 w-4" strokeWidth={2} />
              </Link>
            </div>
          </div>
        </div>
      </header>
    </>
  )
}
