import * as React from "react"
import Link from "next/link"
import { TC_C_PATH, TC_T_PATH } from "@/components/shared/Logo/TeconzLogo"

export function TeconzFooter({ prefetchHome }: { prefetchHome?: boolean } = {}) {
  const gradId = `teconzFooterLogoGrad-${React.useId().replace(/:/g, "")}`

  return (
    <footer
      className="relative z-10 w-full bg-[#07182f] py-9 text-[#f0f6ff] antialiased"
      style={{
        fontFamily: '"Teconz Inter", var(--font-sans), Inter, Arial, sans-serif',
      }}
    >
      <div className="mx-auto flex w-[calc(100%-40px)] max-w-[1464px] flex-wrap items-center justify-between gap-6 min-[701px]:w-[88%] min-[1001px]:w-[76.2%]">
        <Link
          href="/"
          prefetch={prefetchHome}
          aria-label="TECONZ Home"
          className="group inline-flex items-center gap-2.5 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a6c6ff]"
        >
          <svg
            viewBox="0 0 38 26"
            className="h-[24px] w-[36px] shrink-0 transition-transform duration-300 group-hover:scale-[1.03]"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient
                id={gradId}
                x1="0"
                y1="0"
                x2="38"
                y2="26"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#4D94FF" />
                <stop offset="100%" stopColor="#1D6BFF" />
              </linearGradient>
            </defs>
            <path d={TC_T_PATH} fill={`url(#${gradId})`} />
            <path d={TC_C_PATH} fill={`url(#${gradId})`} />
          </svg>
          <span className="text-[20px] font-extrabold tracking-[-0.04em] text-[#f0f6ff]">
            TECONZ
          </span>
        </Link>

        <small className="pt-1 text-[13.6px] text-[#b8c8e1] min-[701px]:pt-0">
          © 2026 Teconz
        </small>
      </div>
    </footer>
  )
}
