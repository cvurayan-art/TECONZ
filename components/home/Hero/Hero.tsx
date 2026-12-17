"use client"

import * as React from "react"
import Link from "next/link"
import TechMarquee from "@/components/home/TechMarquee/TechMarquee"
import "./Hero.css"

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
              Websites, marketing and AI solutions{" "}
              <br />
              built to move your business forward.
            </p>
            <div className="teconz-actions">
              <Link className="teconz-primary" href="/contact">
                <span>Start a Project</span>
                <ArrowIcon />
              </Link>
              <Link className="teconz-secondary" href="/work">
                Explore Our Work
              </Link>
            </div>
          </div>

          <div className="teconz-artwork" aria-hidden="true">
            <div className="teconz-artwork-stage">
              <img
                className="teconz-layer-img"
                src="/images/home/processor/teconz-layer-bg.png"
                alt=""
                width={1672}
                height={941}
                fetchPriority="high"
                decoding="async"
              />
              <div className="teconz-layer teconz-layer--pcb">
                <img
                  className="teconz-layer-img"
                  src="/images/home/processor/teconz-layer-pcb.png"
                  alt=""
                  width={1672}
                  height={941}
                  decoding="async"
                />
              </div>
              <div className="teconz-layer teconz-layer--housing">
                <img
                  className="teconz-layer-img"
                  src="/images/home/processor/teconz-layer-housing.png"
                  alt=""
                  width={1672}
                  height={941}
                  decoding="async"
                />
              </div>
              <div className="teconz-layer teconz-layer--die">
                <img
                  className="teconz-layer-img"
                  src="/images/home/processor/teconz-layer-die.png"
                  alt=""
                  width={1672}
                  height={941}
                  decoding="async"
                />
              </div>
              <div className="teconz-layer teconz-layer--glass">
                <img
                  className="teconz-layer-img"
                  src="/images/home/processor/teconz-layer-glass.png"
                  alt=""
                  width={1672}
                  height={941}
                  decoding="async"
                />
              </div>
            </div>
          </div>
        </section>

        <TechMarquee />
      </main>
    </div>
  )
}
