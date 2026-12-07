"use client"

import * as React from "react"
import { TeconzHeader } from "@/components/teconz-header"
import "./teconz-hero.css"

const SERVICE_ITEMS = [
  {
    label: "Web & Commerce",
    href: "/services#web-commerce",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="m12 3 10 5-10 5L2 8Z" />
        <path d="m2 12 10 5 10-5M2 16l10 5 10-5" />
      </svg>
    ),
  },
  {
    label: "Marketing & Creative",
    href: "/services#marketing-creative",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="m15 4-9 4H3v8h3l9 4V4Zm0 0 6-2v20l-6-2M6 16l2 6h4l-2-4M3 9l-1 1v4l1 1" />
      </svg>
    ),
  },
  {
    label: "Software & AI",
    href: "/services#software-ai",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="m7 6-6 6 6 6m10-12 6 6-6 6m-3-16-4 20" />
      </svg>
    ),
  },
] as const

function ArrowIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14m-6-6 6 6-6 6" />
    </svg>
  )
}

export function TeconzHero() {
  return (
    <div className="relative w-full bg-[#dce9fa]">
      <div className="teconz-header-slot">
        <TeconzHeader />
      </div>

      <main className="teconz-hero">
        <section className="teconz-stage" aria-labelledby="teconz-title">
          <div className="teconz-copy">
            <p className="teconz-eyebrow">YOUR DIGITAL GROWTH PARTNER</p>
            <h1 className="teconz-heading" id="teconz-title">
              <span>Your next</span>
              <span>big move.</span>
              <span className="teconz-heading-blue">Built by Teconz.</span>
            </h1>
            <p className="teconz-description">
              Websites, marketing and AI solutions
              <br />
              built to move your business forward.
            </p>
            <div className="teconz-actions">
              <a className="teconz-primary" href="/contact">
                <span>Start a Project</span>
                <ArrowIcon />
              </a>
              <a className="teconz-secondary" href="/work">
                Explore Our Work
              </a>
            </div>
          </div>

          <div className="teconz-artwork" aria-hidden="true">
            <div className="teconz-artwork-stage">
              <img
                className="teconz-layer-img"
                src="/teconz-layer-bg.png"
                alt=""
                width={1672}
                height={941}
                fetchPriority="high"
                decoding="async"
              />
              <div className="teconz-layer teconz-layer--pcb">
                <img
                  className="teconz-layer-img"
                  src="/teconz-layer-pcb.png"
                  alt=""
                  width={1672}
                  height={941}
                  decoding="async"
                />
                <div className="teconz-layer teconz-layer--housing">
                  <img
                    className="teconz-layer-img"
                    src="/teconz-layer-housing.png"
                    alt=""
                    width={1672}
                    height={941}
                    decoding="async"
                  />
                  <div className="teconz-layer teconz-layer--die">
                    <img
                      className="teconz-layer-img"
                      src="/teconz-layer-die.png"
                      alt=""
                      width={1672}
                      height={941}
                      decoding="async"
                    />
                    <div className="teconz-layer teconz-layer--glass">
                      <img
                        className="teconz-layer-img"
                        src="/teconz-layer-glass.png"
                        alt=""
                        width={1672}
                        height={941}
                        decoding="async"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <nav className="teconz-services" id="services" aria-label="Our services">
          {SERVICE_ITEMS.map((item) => (
            <a key={item.label} className="teconz-service" href={item.href}>
              {item.icon}
              <span>{item.label}</span>
            </a>
          ))}
        </nav>
      </main>
    </div>
  )
}
