import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, ChevronRight } from "lucide-react"
import { TeconzFooter } from "@/components/layout/Footer/Footer"
import { CASE_STUDIES, type CaseStudy } from "@/data/portfolio/caseStudies"
import { getServiceDetailBySlug } from "@/data/services/serviceDetails"

export function CaseStudyView({ study }: { study: CaseStudy }) {
  const relatedServices = study.relatedServiceSlugs
    .map((slug) => getServiceDetailBySlug(slug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item))
  const relatedCases = CASE_STUDIES.filter(
    (item) => item.slug !== study.slug && item.contactService === study.contactService
  ).slice(0, 3)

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
              <Link href="/work" className="transition-colors hover:text-[#0755ff]">
                Work
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-3.5 w-3.5 text-[#7a8ba6]" />
            </li>
            <li aria-current="page" className="font-semibold text-[#020c20]">
              {study.title}
            </li>
          </ol>
        </nav>

        <article
          className="rounded-[28px] border border-white/95 p-6 shadow-[0_24px_54px_-24px_rgba(16,56,142,0.24),inset_0_1.5px_1.5px_rgba(255,255,255,0.96)] sm:rounded-[32px] sm:p-10"
          style={{
            background:
              "linear-gradient(148deg, rgba(255,255,255,0.84) 0%, rgba(224,238,255,0.74) 100%)",
          }}
        >
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-mono text-[12px] font-semibold uppercase tracking-[0.12em] text-[#0049e1]">
              {study.categoryLabel}
            </span>
            <span aria-hidden="true" className="text-[#94a4b8]">
              ·
            </span>
            <span className="rounded-full border border-white/95 bg-white/80 px-3 py-0.5 text-[12px] font-semibold text-[#35445c]">
              {study.engagementContext}
            </span>
          </div>

          <h1 className="mt-3 text-[34px] font-bold leading-[1.06] tracking-[-0.04em] text-[#020c20] sm:text-[48px]">
            {study.title}
          </h1>
          <p className="mt-2 text-[15px] font-semibold text-[#0755ff]">
            {study.projectType}
          </p>
          <p className="mt-4 max-w-[65ch] text-[16.5px] leading-[1.6] text-[#2c3b52] sm:text-[18px]">
            {study.summary}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3.5">
            <Link
              href={`/contact?service=${study.contactService}`}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#0755ff] px-6 py-3 text-[14.5px] font-semibold text-white shadow-[0_10px_22px_-8px_rgba(7,85,255,0.45)] transition-colors hover:bg-[#0047ed]"
            >
              <span>Discuss a Similar Project</span>
              <ArrowRight className="h-4 w-4" strokeWidth={2} />
            </Link>
            {study.externalUrl ? (
              <a
                href={study.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-white/95 bg-white/90 px-5 py-2.5 text-[14px] font-semibold text-[#020c20] shadow-sm transition-colors hover:text-[#0755ff]"
              >
                <span>{study.externalLabel ?? "Visit Live Project"}</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
              </a>
            ) : null}
            <Link
              href="/work"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/95 bg-white/80 px-5 py-2.5 text-[14px] font-semibold text-[#020c20] shadow-sm transition-colors hover:text-[#0755ff]"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={2} />
              <span>Back to All Work</span>
            </Link>
          </div>

          <figure className="mt-8 overflow-hidden rounded-[20px] border border-[#d6e4fa] bg-white p-2 shadow-sm">
            <Image
              src={study.heroImage.src}
              alt={study.heroImage.alt}
              width={study.heroImage.width}
              height={study.heroImage.height}
              priority
              unoptimized
              className="h-auto w-full rounded-[14px] object-contain"
            />
            {study.heroImage.caption ? (
              <figcaption className="px-2 pt-2 text-[13px] font-medium text-[#526585]">
                {study.heroImage.caption}
              </figcaption>
            ) : null}
          </figure>
        </article>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          <section className="rounded-[24px] border border-white/90 bg-white/80 p-6 shadow-sm">
            <h2 className="text-[20px] font-bold tracking-[-0.025em] text-[#020c20]">
              The Challenge
            </h2>
            <p className="mt-3 text-[15px] leading-[1.6] text-[#35445c]">
              {study.problem}
            </p>
          </section>

          <section className="rounded-[24px] border border-white/90 bg-white/80 p-6 shadow-sm">
            <h2 className="text-[20px] font-bold tracking-[-0.025em] text-[#020c20]">
              What TECONZ Contributed
            </h2>
            <ul className="mt-3 space-y-2.5">
              {study.contribution.map((item) => (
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
        </div>

        <section className="mt-6 rounded-[24px] border border-white/90 bg-white/80 p-6 shadow-sm">
          <h2 className="text-[20px] font-bold tracking-[-0.025em] text-[#020c20]">
            Key Decisions
          </h2>
          <ul className="mt-3 space-y-2 text-[15px] leading-[1.6] text-[#35445c]">
            {study.decisions.map((decision) => (
              <li key={decision} className="flex items-start gap-2">
                <span aria-hidden="true" className="font-bold text-[#0755ff]">
                  ·
                </span>
                <span>{decision}</span>
              </li>
            ))}
          </ul>
        </section>

        {study.sections.map((section) => (
          <section
            key={section.id}
            id={section.id}
            className="mt-6 scroll-mt-28 rounded-[24px] border border-white/90 bg-white/80 p-6 shadow-sm"
          >
            <h2 className="text-[20px] font-bold tracking-[-0.025em] text-[#020c20]">
              {section.heading}
            </h2>
            <p className="mt-2.5 text-[15px] leading-[1.6] text-[#35445c]">
              {section.body}
            </p>
            {section.bullets?.length ? (
              <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {section.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-2 text-[14.5px] font-medium text-[#0e203f]"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0755ff]" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            ) : null}
            {section.media?.length ? (
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {section.media.map((img) => (
                  <figure
                    key={img.src}
                    className="overflow-hidden rounded-[16px] border border-[#dce8fb] bg-[#f8fbff] p-2"
                  >
                    <Image
                      src={img.src}
                      alt={img.alt}
                      width={img.width}
                      height={img.height}
                      unoptimized
                      className="h-auto max-h-[380px] w-full rounded-[12px] object-contain"
                    />
                    {img.caption ? (
                      <figcaption className="px-2 pt-2 text-[12.5px] font-medium text-[#526585]">
                        {img.caption}
                      </figcaption>
                    ) : null}
                  </figure>
                ))}
              </div>
            ) : null}
          </section>
        ))}

        {relatedServices.length > 0 ? (
          <section className="mt-8 rounded-[24px] border border-white/90 bg-white/65 p-6 backdrop-blur-xl">
            <h2 className="text-[18px] font-bold tracking-[-0.02em] text-[#020c20]">
              Related Services
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {relatedServices.map((svc) => (
                <Link
                  key={svc.slug}
                  href={`/services/${svc.slug}`}
                  className="group flex items-center justify-between rounded-[18px] border border-white/90 bg-white/85 p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#0755ff]/35"
                >
                  <div>
                    <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.06em] text-[#0755ff]">
                      {svc.pillarLabel}
                    </p>
                    <p className="mt-1 text-[15.5px] font-bold text-[#020c20] group-hover:text-[#0755ff]">
                      {svc.serviceType}
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-[#7a8ba6] group-hover:text-[#0755ff]" />
                </Link>
              ))}
            </div>
          </section>
        ) : null}
        {relatedCases.length > 0 ? (
          <section className="mt-6 rounded-[24px] border border-white/90 bg-white/65 p-6 backdrop-blur-xl">
            <h2 className="text-[18px] font-bold tracking-[-0.02em] text-[#020c20]">
              More Case Studies
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {relatedCases.map((other) => (
                <Link
                  key={other.slug}
                  href={`/work/${other.slug}`}
                  className="group flex items-center justify-between rounded-[18px] border border-white/90 bg-white/85 p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#0755ff]/35"
                >
                  <div>
                    <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.06em] text-[#0755ff]">
                      {other.categoryLabel}
                    </p>
                    <p className="mt-1 text-[15.5px] font-bold text-[#020c20] group-hover:text-[#0755ff]">
                      {other.title}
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
