import Link from "next/link"
import { ArrowLeft, ArrowRight, ChevronRight } from "lucide-react"
import { TeconzFooter } from "@/components/layout/Footer/Footer"
import { LEADERS, type LeaderProfile } from "@/data/team/leaders"

export function LeaderProfileView({ leader }: { leader: LeaderProfile }) {
  const otherLeaders = LEADERS.filter((item) => item.slug !== leader.slug)

  return (
    <div
      className="relative flex w-full flex-1 flex-col overflow-x-hidden bg-[#dce9fa] text-[#020c20] antialiased"
      style={{
        fontFamily: '"Teconz Inter", var(--font-sans), Inter, Arial, sans-serif',
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 72% 50% at 74% 14%, rgba(164, 202, 255, 0.52) 0%, rgba(220, 233, 250, 0.16) 52%, rgba(220, 233, 250, 0) 78%)",
        }}
      />

      <main className="relative z-10 mx-auto w-full max-w-[1040px] flex-1 px-4 pb-16 pt-24 sm:px-8 sm:pb-20 sm:pt-28 lg:px-12 lg:pt-36">
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex flex-wrap items-center gap-1.5 text-[13.5px] font-medium text-[#414c60]">
            <li>
              <Link href="/" className="transition-colors hover:text-[#0755ff]">
                Home
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-3.5 w-3.5 text-[#7a8ba6]" />
            </li>
            <li>
              <Link href="/about" className="transition-colors hover:text-[#0755ff]">
                About
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-3.5 w-3.5 text-[#7a8ba6]" />
            </li>
            <li aria-current="page" className="font-semibold text-[#020c20]">
              {leader.name}
            </li>
          </ol>
        </nav>

        <article
          className="rounded-[28px] border border-white/95 p-6 shadow-[0_24px_54px_-24px_rgba(16,56,142,0.24),inset_0_1.5px_1.5px_rgba(255,255,255,0.96)] sm:rounded-[32px] sm:p-10"
          style={{
            background:
              "linear-gradient(148deg, rgba(255,255,255,0.78) 0%, rgba(222,236,255,0.68) 100%)",
          }}
        >
          <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.12em] text-[#0049e1]">
            {leader.visibleRole}
          </p>
          <h1 className="mt-3 text-[34px] font-bold leading-[1.05] tracking-[-0.04em] text-[#020c20] sm:text-[48px]">
            {leader.name}
          </h1>

          <p className="mt-5 max-w-[62ch] text-[17px] leading-[1.6] text-[#2c3b52] sm:text-[18.5px]">
            {leader.opening}
          </p>

          <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-[20px] border border-white/90 bg-white/80 p-5 shadow-sm">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#0755ff]">
                Primary Focus
              </p>
              <p className="mt-1.5 text-[16px] font-bold text-[#020c20]">
                {leader.focus}
              </p>
            </div>
            <div className="rounded-[20px] border border-white/90 bg-white/80 p-5 shadow-sm">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#0755ff]">
                Role at TECONZ
              </p>
              <p className="mt-1.5 text-[15px] leading-[1.55] text-[#35445c]">
                {leader.bioNote}
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/contact"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#0755ff] px-6 py-3 text-[14.5px] font-semibold text-white shadow-[0_10px_22px_-8px_rgba(7,85,255,0.45)] transition-colors hover:bg-[#0047ed]"
            >
              <span>Contact TECONZ</span>
              <ArrowRight className="h-4 w-4" strokeWidth={2} />
            </Link>
            <Link
              href="/about#leadership"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/95 bg-white/85 px-5 py-2.5 text-[14px] font-semibold text-[#020c20] shadow-sm transition-colors hover:text-[#0755ff]"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={2} />
              <span>Back to Leadership Overview</span>
            </Link>
          </div>
        </article>

        <section
          aria-labelledby="other-leaders-heading"
          className="mt-10 rounded-[26px] border border-white/90 bg-white/65 p-6 backdrop-blur-xl sm:p-8"
        >
          <h2
            id="other-leaders-heading"
            className="text-[18px] font-bold tracking-[-0.02em] text-[#020c20] sm:text-[20px]"
          >
            TECONZ Leadership Team
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {otherLeaders.map((other) => (
              <Link
                key={other.slug}
                href={`/team/${other.slug}`}
                className="group flex items-center justify-between rounded-[18px] border border-white/90 bg-white/85 p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#0755ff]/35"
              >
                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#0755ff]">
                    {other.visibleRole}
                  </p>
                  <p className="mt-1 text-[16.5px] font-bold text-[#020c20] group-hover:text-[#0755ff]">
                    {other.name}
                  </p>
                </div>
                <ArrowRight
                  className="h-4 w-4 text-[#7a8ba6] transition-transform group-hover:translate-x-0.5 group-hover:text-[#0755ff]"
                  strokeWidth={2}
                />
              </Link>
            ))}
          </div>
        </section>
      </main>

      <TeconzFooter />
    </div>
  )
}
