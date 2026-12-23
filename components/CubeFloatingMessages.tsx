"use client";

import { useEffect, useRef } from "react";

const FONT_FAMILY = '"Teconz Inter", Inter, Arial, sans-serif';
const PAD_Y = 80;

const liftData: ReadonlyArray<
  readonly [message: string, keyword: string, align: number, side: 1 | -1, radius: number]
> = [
  ["Can you build my website?", "website", 0.04, 1, 0.38],
  ["I need a Shopify store.", "Shopify", 0.04, -1, 0.38],
  ["Can AI reply to customers?", "AI", 0.96, 1, 0.38],
  ["Can we automate orders?", "automate", 0.96, -1, 0.38],
  ["Help me rank on Google.", "Google", 0.04, -1, 0.39],
  ["Can you run my ads?", "ads", 0.96, 1, 0.39],
];

interface LiftToken {
  text: string;
  accent: boolean;
  x: number;
}

interface LiftLine {
  tokens: LiftToken[];
  w: number;
  h: number;
  left: number;
  top: number;
}

interface LiftLayout {
  F: number;
  lines: LiftLine[];
}

const limit = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smoothLift = (v: number) => {
  const q = limit(v);
  return q * q * (3 - 2 * q);
};

function measureLift(
  ctx: CanvasRenderingContext2D,
  S: number,
  viewportWidth: number,
  family: string
): LiftLayout | null {
  if (!(S > 0)) return null;
  const size = limit(viewportWidth * (viewportWidth <= 800 ? 0.039 : 0.0127), 14, 19);

  const build = (F: number): LiftLayout => {
    const font = (accent: boolean) => {
      ctx.font = `${accent ? "700 " : "600 "}${F}px ${family}`;
      ctx.letterSpacing = `${-0.022 * F}px`;
    };

    const lines: LiftLine[] = liftData.map(([message, keyword, align, side, radius]) => {
      const tokens: LiftToken[] = [];
      let w = 0;
      for (const word of message.split(" ")) {
        const parts = word.startsWith(keyword)
          ? [keyword, word.slice(keyword.length)].filter(Boolean)
          : [word];
        for (const text of parts) {
          const accent = text === keyword;
          font(accent);
          tokens.push({ text, accent, x: w });
          w += ctx.measureText(text).width;
        }
        font(false);
        w += ctx.measureText(" ").width;
      }
      w -= ctx.measureText(" ").width;

      const h = 1.23 * F;
      const offset = (align - 0.5) * Math.max(0, S - w);
      const gap = S * radius + 8;
      const left = limit(offset - w / 2, -S / 2 + 3, S / 2 - w - 3);
      let top = side * gap - (side < 0 ? h : 0);

      // Keep distant labels inside available blue space on tighter mobile viewports
      if (viewportWidth <= 860) {
        const mobileGap = side > 0 ? Math.max(gap, S * 0.48 + 10) : gap;
        top = side * mobileGap - (side < 0 ? h : 0);
        top = limit(top, -S / 2 - 20, S / 2 + 44 - h);
      }

      return { tokens, w, h, left, top };
    });

    const widest = Math.max(...lines.map((line) => line.w));
    if (widest > S * 0.97 && F > 9) {
      return build((F * S * 0.96) / widest);
    }
    return { F, lines };
  };

  ctx.save();
  try {
    return build(size);
  } finally {
    ctx.restore();
  }
}

function paintLift(
  layout: LiftLayout | null,
  t: number,
  emit: (
    i: number,
    k: number,
    text: string,
    x: number,
    baseline: number,
    opacity: number,
    color: string,
    weight: 600 | 700
  ) => void
) {
  if (!layout) return;
  const u = (((t + 0.86) % 18) + 18) % 18;
  const i = Math.floor(u / 3) % 6;
  const raw = u - i * 3;
  const near = i === 0 || i === 2 || i === 4;
  const age = near ? raw - 0.29 * (1 - smoothLift((raw - 0.32) / 1.76)) : raw;
  if (age < 0 || raw >= 2.88) return;

  const { F, lines } = layout;
  const { tokens, left, top } = lines[i];
  const out = smoothLift((age - 2.34) / 0.54);
  const drift = -0.37 * F * out + 0.046 * F * Math.sin(1.6 * age);

  for (let k = 0; k < tokens.length; k++) {
    const token = tokens[k];
    const pos = k / Math.max(1, tokens.length - 1);
    const local = age - 0.36 * pos;
    const j = limit(local / 0.5);
    const opacity = (1 - out) * smoothLift(local / 0.28);
    if (opacity <= 0.001) continue;

    const rise = F * (0.68 * (1 - j) ** 3 - 0.067 * Math.sin(Math.PI * j));
    const x = left + token.x;
    const baseline = top + drift + rise + 0.968 * F;
    emit(
      i,
      k,
      token.text,
      x,
      baseline,
      opacity,
      token.accent ? "#69EDFF" : "#FFFFFF",
      token.accent ? 700 : 600
    );
  }
}

/**
 * Option 02 — Keyword lift text overlay anchored to the stationary cube wrapper.
 */
export default function CubeFloatingMessages() {
  const overlayRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const overlay = overlayRef.current;
    const canvas = canvasRef.current;
    if (!overlay || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let layout: LiftLayout | null = null;
    let cssW = 0;
    let cssH = 0;
    let dpr = 1;
    let elapsed = 0;
    let lastNow = 0;
    let rafId = 0;
    let inView = false;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const drawFrame = (t: number) => {
      if (!layout || !cssW || !cssH) return;
      ctx.save();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.translate(cssW / 2, cssH / 2);
      ctx.textAlign = "left";
      ctx.textBaseline = "alphabetic";
      ctx.letterSpacing = `${-0.022 * layout.F}px`;

      paintLift(layout, t, (_i, _k, text, x, baseline, opacity, color, weight) => {
        ctx.globalAlpha = opacity;
        ctx.fillStyle = color;
        ctx.font = `${weight} ${layout!.F}px ${FONT_FAMILY}`;
        ctx.fillText(text, x, baseline);
      });

      ctx.restore();
    };

    const fit = () => {
      const rect = overlay.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      cssW = rect.width;
      cssH = rect.height;
      dpr = Math.min(2.5, window.devicePixelRatio || 1);
      canvas.width = Math.round(cssW * dpr);
      canvas.height = Math.round(cssH * dpr);

      const S = Math.min(cssW, Math.max(1, cssH - PAD_Y * 2));
      layout = measureLift(ctx, S, window.innerWidth, FONT_FAMILY);
      drawFrame(reducedMotion.matches ? 3.48 : (elapsed + 2.2) % 18);
    };

    const tick = (now: number) => {
      if (!inView || document.hidden || reducedMotion.matches) {
        rafId = 0;
        return;
      }
      if (lastNow) {
        elapsed = (elapsed + Math.min(0.1, Math.max(0, (now - lastNow) / 1000))) % 18;
      }
      lastNow = now;
      drawFrame((elapsed + 2.2) % 18);
      rafId = requestAnimationFrame(tick);
    };

    const updatePlayback = () => {
      cancelAnimationFrame(rafId);
      rafId = 0;
      lastNow = 0;
      if (reducedMotion.matches) {
        drawFrame(3.48);
        return;
      }
      if (inView && !document.hidden) {
        rafId = requestAnimationFrame(tick);
      }
    };

    fit();
    updatePlayback();

    const ro = new ResizeObserver(fit);
    ro.observe(overlay);

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        updatePlayback();
      },
      { threshold: 0.02 }
    );
    io.observe(overlay);

    const onVisibility = () => updatePlayback();
    const onResize = () => fit();
    const onMotion = () => updatePlayback();

    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("resize", onResize);
    window.addEventListener("orientationchange", onResize);
    reducedMotion.addEventListener("change", onMotion);

    let active = true;
    document.fonts?.load('600 16px "Teconz Inter"').then(() => document.fonts.ready).then(() => {
      if (active) fit();
    });

    return () => {
      active = false;
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("orientationchange", onResize);
      reducedMotion.removeEventListener("change", onMotion);
    };
  }, []);

  return (
    <div ref={overlayRef} className="tc-cube-messages" aria-hidden="true">
      <canvas ref={canvasRef} className="tc-cube-messages-canvas" />
    </div>
  );
}
