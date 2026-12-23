"use client"

import * as React from "react"
import { preload } from "react-dom"
import Link from "next/link"
import TechMarquee from "@/components/home/TechMarquee/TechMarquee"
import "./Hero.css"

const ARTWORK_SIZES =
  "(max-width: 760px) calc((100vw + 40px) * 1.82), (max-width: 1023px) 118vw, 100vw"

function layerMeta(name: string) {
  return {
    src: `/images/home/processor/${name}.webp`,
    srcSet: `/images/home/processor/${name}-840.webp 840w, /images/home/processor/${name}-1200.webp 1200w, /images/home/processor/${name}.webp 1672w`,
    sizes: ARTWORK_SIZES,
  }
}

const LAYER_BG = layerMeta("teconz-layer-bg")
const LAYER_PCB = layerMeta("teconz-layer-pcb")
const LAYER_HOUSING = layerMeta("teconz-layer-housing")
const LAYER_DIE = layerMeta("teconz-layer-die")
const LAYER_GLASS = layerMeta("teconz-layer-glass")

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
  preload("/fonts/teconz-inter.woff2", {
    as: "font",
    type: "font/woff2",
    crossOrigin: "anonymous",
    fetchPriority: "high",
  })
  // Preload the confirmed LCP candidates using matching responsive srcset + sizes
  preload(LAYER_BG.src, {
    as: "image",
    imageSrcSet: LAYER_BG.srcSet,
    imageSizes: LAYER_BG.sizes,
    type: "image/webp",
    fetchPriority: "high",
  })
  preload(LAYER_PCB.src, {
    as: "image",
    imageSrcSet: LAYER_PCB.srcSet,
    imageSizes: LAYER_PCB.sizes,
    type: "image/webp",
    fetchPriority: "high",
  })

  const stageRef = React.useRef<HTMLDivElement>(null)
  const [layersReady, setLayersReady] = React.useState(false)

  const checkAllLoaded = React.useCallback(() => {
    const stage = stageRef.current
    if (!stage) return false
    const imgs = stage.querySelectorAll<HTMLImageElement>("img.teconz-layer-img")
    if (imgs.length === 0) return false
    const ready = Array.from(imgs).every((img) => img.complete && img.naturalWidth > 0)
    if (ready) setLayersReady(true)
    return ready
  }, [])

  React.useEffect(() => {
    if (checkAllLoaded()) return
    const fallback = window.setTimeout(() => setLayersReady(true), 1200)
    return () => window.clearTimeout(fallback)
  }, [checkAllLoaded])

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
            <div
              ref={stageRef}
              className={`teconz-artwork-stage${layersReady ? " is-ready" : ""}`}
            >
              <img
                className="teconz-layer-img"
                src={LAYER_BG.src}
                srcSet={LAYER_BG.srcSet}
                sizes={LAYER_BG.sizes}
                alt=""
                width={1672}
                height={941}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                onLoad={checkAllLoaded}
              />
              <div className="teconz-layer teconz-layer--pcb">
                <img
                  className="teconz-layer-img"
                  src={LAYER_PCB.src}
                  srcSet={LAYER_PCB.srcSet}
                  sizes={LAYER_PCB.sizes}
                  alt=""
                  width={1672}
                  height={941}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  onLoad={checkAllLoaded}
                />
              </div>
              <div className="teconz-layer teconz-layer--housing">
                <img
                  className="teconz-layer-img"
                  src={LAYER_HOUSING.src}
                  srcSet={LAYER_HOUSING.srcSet}
                  sizes={LAYER_HOUSING.sizes}
                  alt=""
                  width={1672}
                  height={941}
                  loading="eager"
                  decoding="async"
                  onLoad={checkAllLoaded}
                />
              </div>
              <div className="teconz-layer teconz-layer--die">
                <img
                  className="teconz-layer-img"
                  src={LAYER_DIE.src}
                  srcSet={LAYER_DIE.srcSet}
                  sizes={LAYER_DIE.sizes}
                  alt=""
                  width={1672}
                  height={941}
                  loading="eager"
                  decoding="async"
                  onLoad={checkAllLoaded}
                />
              </div>
              <div className="teconz-layer teconz-layer--glass">
                <img
                  className="teconz-layer-img"
                  src={LAYER_GLASS.src}
                  srcSet={LAYER_GLASS.srcSet}
                  sizes={LAYER_GLASS.sizes}
                  alt=""
                  width={1672}
                  height={941}
                  loading="eager"
                  decoding="async"
                  onLoad={checkAllLoaded}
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
