"use client"

import * as React from "react"

const HASH_TARGETS = new Set(["#process", "#discover", "#design", "#build", "#grow"])

/** Place teconz-process/ under public/ so assets stay on the same origin. */
export default function TeconzProcess() {
  const wrapperRef = React.useRef<HTMLDivElement>(null)
  const iframeRef = React.useRef<HTMLIFrameElement>(null)
  const [attempt, setAttempt] = React.useState(0)
  const [eager, setEager] = React.useState(false)
  const nearViewportRef = React.useRef(false)
  const loadedRef = React.useRef(false)

  const signalPrepare = React.useCallback(() => {
    try {
      iframeRef.current?.contentWindow?.postMessage(
        { type: "teconz:prepare" },
        window.location.origin
      )
    } catch {}
  }, [])

  React.useEffect(() => {
    const startEager = () => {
      setEager(true)
    }
    if (HASH_TARGETS.has(window.location.hash.toLowerCase())) {
      nearViewportRef.current = true
      queueMicrotask(() => {
        setEager(true)
        signalPrepare()
      })
    } else if (typeof window.requestIdleCallback === "function") {
      const idleId = window.requestIdleCallback(startEager, { timeout: 600 })
      // keep cleanup below
      void idleId
    } else {
      window.setTimeout(startEager, 250)
    }
    const el = wrapperRef.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        nearViewportRef.current = true
        setEager(true)
        signalPrepare()
        io.disconnect()
      },
      { rootMargin: "1800px 0px" }
    )
    io.observe(el)
    const onHash = () => {
      if (HASH_TARGETS.has(window.location.hash.toLowerCase())) {
        nearViewportRef.current = true
        setEager(true)
        signalPrepare()
      }
    }
    window.addEventListener("hashchange", onHash)
    return () => {
      io.disconnect()
      window.removeEventListener("hashchange", onHash)
    }
  }, [signalPrepare])

  React.useEffect(() => {
    loadedRef.current = false
    if (!eager) return
    const timer = window.setTimeout(() => {
      if (!loadedRef.current && attempt < 2) {
        setAttempt((prev) => prev + 1)
      }
    }, 10000)
    return () => window.clearTimeout(timer)
  }, [attempt, eager])

  const handleLoad = React.useCallback(() => {
    try {
      const doc = iframeRef.current?.contentDocument
      if (doc && doc.getElementById("mobile")) {
        loadedRef.current = true
        if (nearViewportRef.current) signalPrepare()
        return
      }
    } catch {
      loadedRef.current = true
      return
    }
    if (attempt < 2) {
      window.setTimeout(() => setAttempt((prev) => prev + 1), 600)
    }
  }, [attempt, signalPrepare])

  return (
    <div
      ref={wrapperRef}
      className="w-full h-[472px] sm:h-[clamp(520px,92svh,840px)]"
    >
      <iframe
        ref={iframeRef}
        key={attempt}
        title="How TECONZ works and a live AI assistant example"
        src={
          attempt > 0
            ? `/teconz-process/index.html?retry=${attempt}`
            : "/teconz-process/index.html"
        }
        loading={eager ? "eager" : "lazy"}
        allow="clipboard-write"
        onLoad={handleLoad}
        className="block h-full w-full border-0"
      />
    </div>
  )
}
