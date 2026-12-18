import * as React from "react"
import Link from "next/link"

/**
 * Shared geometric path data for the stylized "TC" monogram (38x26 viewBox)
 * used in both the header brand mark and the extruded 3D hero sculpture.
 */
export const TC_T_PATH =
  "M 4.4 2 L 17.8 2 L 13.0 24 L 6.9 24 L 9.8 10.6 C 10.1 9.2 9.4 8.4 8.0 8.4 L 3.1 8.4 C 1.8 8.4 1.1 7.4 1.4 6.1 L 2.0 3.7 C 2.3 2.6 3.2 2 4.4 2 Z"

export const TC_C_PATH =
  "M 22.0 2 L 34.4 2 C 35.8 2 36.6 3.0 36.3 4.3 L 35.8 6.6 C 35.5 7.7 34.6 8.4 33.4 8.4 L 24.4 8.4 C 23.0 8.4 22.2 9.1 21.9 10.4 L 20.6 15.8 C 20.3 17.0 21.0 17.7 22.2 17.7 L 32.0 17.7 C 33.4 17.7 34.1 18.6 33.8 19.9 L 33.2 22.3 C 32.9 23.3 32.0 24 30.8 24 L 16.9 24 C 15.5 24 14.8 23.0 15.1 21.6 L 18.8 4.6 C 19.2 3.0 20.4 2 22.0 2 Z"

export function TeconzLogo({
  className,
  prefetch,
}: {
  className?: string
  prefetch?: boolean
}) {
  const gradId = `teconzMarkGrad-${React.useId().replace(/:/g, "")}`
  return (
    <Link
      href="/"
      prefetch={prefetch}
      className={[
        "inline-flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1755EB] rounded-lg",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      aria-label="TECONZ Home"
    >
      <svg
        viewBox="0 0 38 26"
        className="h-[27px] w-[40px] shrink-0 transition-transform duration-300 group-hover:scale-[1.03] sm:h-[29px] sm:w-[43px]"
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
            <stop offset="0%" stopColor="#1D6BFF" />
            <stop offset="100%" stopColor="#0C4CEB" />
          </linearGradient>
        </defs>
        <path d={TC_T_PATH} fill={`url(#${gradId})`} />
        <path d={TC_C_PATH} fill={`url(#${gradId})`} />
      </svg>
      <span className="text-[21px] font-extrabold tracking-[-0.025em] text-[#091429] sm:text-[23px]">
        TECONZ
      </span>
    </Link>
  )
}
