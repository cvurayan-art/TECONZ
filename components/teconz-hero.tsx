import * as React from "react"
import { ArrowRight, Code2, Layers, Megaphone } from "lucide-react"
import { TeconzHeader } from "@/components/teconz-header"
import { Teconz3DShowcase } from "@/components/teconz-3d-showcase"

const CAPABILITIES = [
  {
    label: "Web & Commerce",
    icon: Layers,
  },
  {
    label: "Marketing & Creative",
    icon: Megaphone,
  },
  {
    label: "Software & AI",
    icon: Code2,
  },
] as const

export function TeconzHero() {
  return (
    <div
      className="relative flex min-h-screen flex-col overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse 68% 74% at 75% 44%, #D9E6FF 0%, #ECF3FF 44%, #F6F9FF 78%, #FAFBFD 100%)",
      }}
    >
      {/* Top atmospheric sky-blue glass refraction wash behind the Liquid Glass header */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 -top-28 h-[280px] w-[min(1150px,95vw)] -translate-x-1/2 rounded-full opacity-75 blur-3xl"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(160, 198, 255, 0.52) 0%, rgba(206, 226, 255, 0.32) 52%, transparent 76%)",
        }}
      />

      {/* Subtle top-left cool wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 -top-24 h-[520px] w-[520px] rounded-full opacity-65 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(214, 229, 255, 0.72) 0%, rgba(244, 248, 255, 0) 70%)",
        }}
      />

      {/* Bigger Floating Liquid Glass Header */}
      <TeconzHeader />

      {/* Main Hero Grid */}
      <main className="relative z-10 flex flex-1 items-center">
        <div className="mx-auto grid w-full max-w-[1320px] grid-cols-1 items-center gap-8 px-5 py-8 sm:px-8 lg:grid-cols-12 lg:gap-6 lg:px-12 lg:py-10">
          {/* Left Copy Column */}
          <div className="flex flex-col items-start lg:col-span-6 lg:pr-4">
            <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#1A58EA] sm:text-[12px]">
              Your Digital Growth Partner
            </span>

            <h1 className="mt-4 text-[46px] font-extrabold leading-[1.04] tracking-[-0.03em] text-[#091429] sm:text-[58px] lg:text-[66px]">
              Your next
              <br />
              big move.
              <br />
              <span className="bg-gradient-to-r from-[#417BF0] via-[#346CE8] to-[#2459DF] bg-clip-text text-transparent">
                Built by Teconz.
              </span>
            </h1>

            <p className="mt-6 max-w-[440px] text-[17px] leading-[1.52] text-[#4C586E] sm:text-[18.5px]">
              Websites, marketing and AI solutions
              <br className="hidden sm:inline" /> built to move your business
              forward.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-7">
              <a
                href="#contact"
                className="group inline-flex items-center gap-2.5 rounded-[11px] bg-gradient-to-b from-[#1A65FF] to-[#0B50EE] px-6 py-3.5 text-[15px] font-medium text-white shadow-[0_12px_26px_-6px_rgba(15,87,255,0.48),inset_0_1px_0_rgba(255,255,255,0.22)] transition-all duration-200 hover:from-[#1259F2] hover:to-[#0744D6] hover:shadow-[0_16px_30px_-6px_rgba(15,87,255,0.56)] active:scale-[0.98]"
              >
                <span>Start a Project</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  strokeWidth={2}
                />
              </a>

              <a
                href="#work"
                className="border-b-[1.5px] border-[#94A3B8]/80 pb-1 text-[15px] font-medium text-[#0B1528] transition-colors duration-200 hover:border-[#1552E8] hover:text-[#1552E8]"
              >
                Explore Our Work
              </a>
            </div>
          </div>

          {/* Right 3D Monument Column */}
          <div className="lg:col-span-6">
            <Teconz3DShowcase />
          </div>
        </div>
      </main>

      {/* Bottom 3-Column Service Strip */}
      <section
        id="services"
        aria-label="Core capabilities"
        className="relative z-10 border-t border-white/85 bg-white/65 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-xl"
      >
        <div className="mx-auto grid max-w-[1320px] grid-cols-1 divide-y divide-[#DCE5F5] px-5 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-8 lg:px-12">
          {CAPABILITIES.map(({ label, icon: Icon }) => (
            <div
              key={label}
              className="flex items-center justify-center gap-3 py-5 sm:py-6"
            >
              <Icon
                className="h-5 w-5 shrink-0 text-[#195AF0]"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span className="text-[15px] font-medium tracking-[-0.01em] text-[#0B1528]">
                {label}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
