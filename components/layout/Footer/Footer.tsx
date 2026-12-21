import * as React from "react"
import Link from "next/link"
import { TC_C_PATH, TC_T_PATH } from "@/components/shared/Logo/TeconzLogo"
import { COMPANY_SOCIAL_LINKS } from "@/lib/seo"

export function TeconzFooter({ prefetchHome }: { prefetchHome?: boolean } = {}) {
  const gradId = `teconzFooterLogoGrad-${React.useId().replace(/:/g, "")}`

  return (
    <footer
      className="relative z-10 w-full bg-[#07182f] py-3.5 text-[#f0f6ff] antialiased sm:py-4"
      style={{
        fontFamily: '"Teconz Inter", var(--font-sans), Inter, Arial, sans-serif',
      }}
    >
      <div className="mx-auto flex w-[calc(100%-36px)] max-w-[1464px] items-center justify-between gap-4 min-[701px]:w-[88%] min-[1001px]:w-[76.2%]">
        <Link
          href="/"
          prefetch={prefetchHome}
          aria-label="TECONZ Home"
          className="group inline-flex items-center gap-2 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a6c6ff]"
        >
          <svg
            viewBox="0 0 38 26"
            className="h-[19px] w-[28px] shrink-0 transition-transform duration-300 group-hover:scale-[1.03] sm:h-[21px] sm:w-[31px]"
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
          <span className="text-[17px] font-extrabold tracking-[-0.04em] text-[#f0f6ff] sm:text-[18.5px]">
            TECONZ
          </span>
        </Link>

        {COMPANY_SOCIAL_LINKS.length > 0 ? (
          <nav aria-label="Follow TECONZ" className="flex items-center gap-3">
            <span className="text-[12px] font-medium text-[#b8c8e1]">
              Follow TECONZ
            </span>
            <ul className="flex items-center gap-2.5">
              {COMPANY_SOCIAL_LINKS.map((item) => (
                <li key={item.platform}>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[12.5px] font-medium text-[#f0f6ff] underline-offset-4 hover:underline"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}

        <small className="shrink-0 text-[12.5px] text-[#b8c8e1] sm:text-[13px]">
          © 2026 Teconz
        </small>
      </div>
    </footer>
  )
}
