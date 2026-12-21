import Link from "next/link"
import { ArrowLeft, ArrowRight, Check, ChevronRight } from "lucide-react"
import { TeconzFooter } from "@/components/layout/Footer/Footer"
import {
  getServicesByPillar,
  type ServiceDetail,
} from "@/data/services/serviceDetails"

export function ServiceDetailView({ service }: { service: ServiceDetail }) {
  const siblingServices = getServicesByPillar(service.pillarId).filter(
    (item) => item.slug !== service.slug
  )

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

      <main className="relative z-10 mx-auto w-full max-w-[1080px] flex-1 px-4 pb-16 pt-24 sm:px-8 sm:pb-20 sm:pt-28 lg:px-12 lg:pt-36">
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
              <Link
                href={`/services#${service.pillarId}`}
                className="transition-colors hover:text-[#0755ff]"
              >
                Services
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-3.5 w-3.5 text-[#7a8ba6]" />
            </li>
            <li aria-current="page" className="font-semibold text-[#020c20]">
              {service.serviceType}
            </li>
          </ol>
        </nav>

        <article
          className="rounded-[28px] border border-white/95 p-6 shadow-[0_24px_54px_-24px_rgba(16,56,142,0.24),inset_0_1.5px_1.5px_rgba(255,255,255,0.96)] sm:rounded-[32px] sm:p-10"
          style={{
            background:
              "linear-gradient(148deg, rgba(255,255,255,0.82) 0%, rgba(224,238,255,0.72) 100%)",
          }}
        >
          <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.12em] text-[#0049e1]">
            {service.pillarLabel}
          </p>
          <h1 className="mt-3 text-[32px] font-bold leading-[1.06] tracking-[-0.04em] text-[#020c20] sm:text-[46px]">
            {service.h1}
          </h1>
          <p className="mt-4 max-w-[65ch] text-[16.5px] leading-[1.6] text-[#2c3b52] sm:text-[18px]">
            {service.buyerAnswer}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <Link
              href={service.contactHref}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#0755ff] px-6 py-3 text-[14.5px] font-semibold text-white shadow-[0_10px_22px_-8px_rgba(7,85,255,0.45)] transition-colors hover:bg-[#0047ed]"
            >
              <span>{service.contactLabel}</span>
              <ArrowRight className="h-4 w-4" strokeWidth={2} />
            </Link>
            <Link
              href={`/services#${service.pillarId}`}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/95 bg-white/85 px-5 py-2.5 text-[14px] font-semibold text-[#020c20] shadow-sm transition-colors hover:text-[#0755ff]"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={2} />
              <span>All {service.pillarLabel} Services</span>
            </Link>
          </div>
        </article>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          <section className="rounded-[24px] border border-white/90 bg-white/80 p-6 shadow-sm">
            <h2 className="text-[20px] font-bold tracking-[-0.025em] text-[#020c20]">
              What You Get
            </h2>
            <ul className="mt-4 space-y-2.5">
              {service.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-[15px] leading-[1.5] text-[#2c3b52]"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#e6f0ff] text-[#0755ff]">
                    <Check className="h-3 w-3" strokeWidth={2.5} />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-[24px] border border-white/90 bg-white/80 p-6 shadow-sm">
            <h2 className="text-[20px] font-bold tracking-[-0.025em] text-[#020c20]">
              Worked Example
            </h2>
            <p className="mt-3 text-[16px] font-bold text-[#0755ff]">
              {service.workedExample.title}
            </p>
            <p className="mt-2 text-[15px] leading-[1.6] text-[#35445c]">
              {service.workedExample.summary}
            </p>
            <Link
              href={`/work/${service.workedExample.workSlug}`}
              className="mt-4 inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-[#0755ff] underline decoration-[#0755ff]/35 underline-offset-4 hover:text-[#0047ed]"
            >
              <span>{service.workedExample.workLabel}</span>
              <ArrowRight className="h-4 w-4" strokeWidth={2} />
            </Link>
          </section>
        </div>

        <section className="mt-6 rounded-[24px] border border-white/90 bg-white/80 p-6 shadow-sm">
          <h2 className="text-[20px] font-bold tracking-[-0.025em] text-[#020c20]">
            How It Works
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
            {service.process.map((item, idx) => (
              <div
                key={item.step}
                className="rounded-[18px] border border-[#dce8fb] bg-[#f6f9ff] p-4"
              >
                <p className="font-mono text-[11px] font-semibold text-[#0755ff]">
                  0{idx + 1}
                </p>
                <h3 className="mt-1 text-[16px] font-bold text-[#020c20]">
                  {item.step}
                </h3>
                <p className="mt-1.5 text-[14.5px] leading-[1.55] text-[#414c60]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          <section className="rounded-[24px] border border-white/90 bg-white/80 p-6 shadow-sm">
            <h2 className="text-[20px] font-bold tracking-[-0.025em] text-[#020c20]">
              What We Need From You
            </h2>
            <ul className="mt-3 space-y-2 text-[15px] leading-[1.55] text-[#35445c]">
              {service.inputsRequired.map((input) => (
                <li key={input} className="flex items-start gap-2">
                  <span aria-hidden="true" className="font-bold text-[#0755ff]">
                    ·
                  </span>
                  <span>{input}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-[24px] border border-white/90 bg-white/80 p-6 shadow-sm">
            <h2 className="text-[20px] font-bold tracking-[-0.025em] text-[#020c20]">
              Scope &amp; Limitations
            </h2>
            <p className="mt-3 text-[15px] leading-[1.6] text-[#35445c]">
              {service.limitations}
            </p>
          </section>
        </div>

        <section className="mt-6 rounded-[24px] border border-white/90 bg-white/80 p-6 shadow-sm">
          <h2 className="text-[20px] font-bold tracking-[-0.025em] text-[#020c20]">
            Common Questions
          </h2>
          <div className="mt-4 space-y-4">
            {service.faqs.map((faq) => (
              <div
                key={faq.question}
                className="rounded-[18px] border border-[#dce8fb] bg-[#f8fbff] p-4"
              >
                <h3 className="text-[16px] font-bold text-[#020c20]">
                  {faq.question}
                </h3>
                <p className="mt-1.5 text-[14.5px] leading-[1.6] text-[#35445c]">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>

        {siblingServices.length > 0 ? (
          <section className="mt-8 rounded-[24px] border border-white/90 bg-white/65 p-6 backdrop-blur-xl">
            <h2 className="text-[18px] font-bold tracking-[-0.02em] text-[#020c20]">
              Related {service.pillarLabel} Services
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {siblingServices.map((other) => (
                <Link
                  key={other.slug}
                  href={`/services/${other.slug}`}
                  className="group flex items-center justify-between rounded-[18px] border border-white/90 bg-white/85 p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#0755ff]/35"
                >
                  <div>
                    <p className="text-[16px] font-bold text-[#020c20] group-hover:text-[#0755ff]">
                      {other.serviceType}
                    </p>
                    <p className="mt-1 text-[13.5px] text-[#414c60]">
                      {other.shortLabel}
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-[#7a8ba6] group-hover:text-[#0755ff]" />
                </Link>
              ))}
            </div>
          </section>
        ) : null}
      </main>

      <TeconzFooter />
    </div>
  )
}
