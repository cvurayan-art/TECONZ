"use client";

import * as React from "react";
import { HOME_SERVICES, INITIAL_SERVICE_INDEX } from "@/data/services/explorer";
import styles from "./ServicesExplorer.module.css";

type Vec3 = [number, number, number];
type FieldHandle = {
  morph: (key: number, dir: number) => void;
  destroy: () => void;
};
type PendingTransition = {
  dir: number;
  origin: number;
  targetIndex: number;
};

const CANVAS_SIZE = 564;
const PARTICLE_COUNT = 1014;
const PALETTE = ["#4791ff", "#5db6ff", "#62d7ff", "#91efff", "#e7fdff"] as const;
const ANGLE_TARGETS = [0.55, -0.14, 0.18] as const;

function playWebAnimation(
  el: HTMLElement | null,
  frames: Keyframe[],
  duration: number,
  delay = 0,
  easing = "cubic-bezier(.2,.8,.22,1)",
  reduced = false
) {
  if (!el || reduced || typeof el.animate !== "function") return;
  el.getAnimations().forEach((anim) => {
    if (
      (typeof CSSAnimation !== "undefined" && anim instanceof CSSAnimation) ||
      anim.constructor?.name === "Animation"
    ) {
      anim.cancel();
    }
  });
  el.animate(frames, { duration, delay, easing, fill: "backwards" });
}

function createParticleField(
  canvas: HTMLCanvasElement,
  isReducedMotion: () => boolean
): FieldHandle | null {
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const N = PARTICLE_COUNT;
  const pi = Math.PI;
  const tau = pi * 2;
  const points: [Vec3, Vec3, Vec3][] = Array.from({ length: N }, (_, i) => {
    const u = (i + 0.5) / N;
    const theta = i * 2.39996323;
    const y = 1 - 2 * u;
    const r = Math.sqrt(1 - y * y);
    const a = (Math.floor(i / 6) % 13) / 12;
    const b = Math.floor(i / 78) / 12;
    const side = i % 6;
    const v = (a - 0.5) * 1.38;
    const w = (b - 0.5) * 1.38;
    let plane: Vec3 = [v, w, side % 2 ? 0.69 : -0.69];
    if (side < 2) plane = [plane[2], v, w];
    else if (side < 4) plane = [w, plane[2], v];
    const q = (Math.floor(i / 12) / 84) * 2 - 1;
    const lane = (i % 12) / 11;
    const wave: Vec3 = [
      q * 0.99,
      0.53 * Math.cos(q * 5.6 + lane * 2.8) * Math.cos(q * 1.25) + (lane - 0.5) * 0.54,
      (lane - 0.5) * 1.7,
    ];
    const ball: Vec3 = [r * Math.cos(theta), y, r * Math.sin(theta)];
    return [plane, wave, ball];
  });

  const live: Vec3[] = points.map((p) => p[INITIAL_SERVICE_INDEX].slice() as Vec3);
  let angle = 0;
  let task = 0;
  let disposed = false;

  function paint() {
    if (!ctx) return;
    const size = canvas.width / 2;
    ctx.clearRect(0, 0, size * 2, size * 2);
    const C = Math.cos(angle);
    const S = Math.sin(angle);
    for (let i = 0; i < N; i++) {
      const [x, y, z] = live[i];
      const xx = x * C + z * S;
      const zz = z * C - x * S;
      const yy = y * 0.94 - zz * 0.342;
      const depth = zz * 0.94 + y * 0.342;
      const scale = 0.751 / (1 - depth * 0.13);
      const p = size * (1 + xx * scale);
      const q = size * (1 + yy * scale);
      const light = Math.min(1, Math.max(0, 0.5 + depth * 0.52));
      const rad = (0.0047 + 0.0092 * light) * size;
      const c = PALETTE[Math.floor(light * 3.9 + (i % 3 === 1 ? 0.6 : 0))];
      ctx.globalAlpha = 0.23 + 0.75 * light;
      ctx.fillStyle = c;
      ctx.beginPath();
      ctx.arc(p, q, rad, 0, tau);
      ctx.fill();
      if (light > 0.47) {
        ctx.globalAlpha = 0.07;
        ctx.beginPath();
        ctx.arc(p, q, rad * 2.25, 0, tau);
        ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
  }

  paint();

  return {
    morph(key: number, dir: number) {
      cancelAnimationFrame(task);
      if (disposed) return;
      const p0 = live.map((l) => l.slice() as Vec3);
      const a0 = angle;
      const a1 = ANGLE_TARGETS[key] ?? 0;
      const begin = performance.now();

      const tick = (ms: number) => {
        if (disposed) return;
        const t = isReducedMotion() ? 1 : Math.max(0, Math.min(1, (ms - begin) / 1050));
        const k = t * t * t * (10 + t * (6 * t - 15));
        const bump = Math.sin(k * pi);
        angle = a0 + (a1 - a0) * k + dir * 0.84 * bump;
        for (let i = 0; i < N; i++) {
          const dest = points[i][key];
          const base = p0[i];
          for (let j = 0; j < 3; j++) {
            live[i][j] =
              base[j] + k * (dest[j] - base[j]) + bump * 0.13 * Math.sin(i * 0.53 + j * 13);
          }
        }
        paint();
        if (t < 1) {
          task = requestAnimationFrame(tick);
        } else {
          task = 0;
        }
      };

      tick(begin);
    },
    destroy() {
      disposed = true;
      cancelAnimationFrame(task);
      task = 0;
    },
  };
}

export default function ServicesExplorer() {
  const [active, setActive] = React.useState<number>(INITIAL_SERVICE_INDEX);
  const current = HOME_SERVICES[active];

  const canvasRef = React.useRef<HTMLCanvasElement | null>(null);
  const fieldRef = React.useRef<FieldHandle | null>(null);
  const navRef = React.useRef<HTMLDivElement | null>(null);
  const railRef = React.useRef<HTMLDivElement | null>(null);
  const tabRefs = React.useRef<(HTMLButtonElement | null)[]>([]);
  const headRef = React.useRef<HTMLHeadingElement | null>(null);
  const summaryRef = React.useRef<HTMLParagraphElement | null>(null);
  const itemRefs = React.useRef<(HTMLLIElement | null)[]>([]);
  const prevIndexRef = React.useRef<number>(INITIAL_SERVICE_INDEX);
  const pendingRef = React.useRef<PendingTransition | null>(null);
  const reducedMotionRef = React.useRef<boolean>(false);

  React.useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    reducedMotionRef.current = mq.matches;
    const onMediaChange = (event: MediaQueryListEvent) => {
      reducedMotionRef.current = event.matches;
    };
    mq.addEventListener("change", onMediaChange);

    const canvas = canvasRef.current;
    if (canvas) {
      fieldRef.current = createParticleField(canvas, () => reducedMotionRef.current);
    }

    const railEl = railRef.current;
    const headEl = headRef.current;
    const summaryEl = summaryRef.current;
    const pointEls = itemRefs.current.slice();

    return () => {
      mq.removeEventListener("change", onMediaChange);
      fieldRef.current?.destroy();
      fieldRef.current = null;
      [railEl, headEl, summaryEl, ...pointEls].forEach((el) => {
        el?.getAnimations().forEach((anim) => anim.cancel());
      });
    };
  }, []);

  React.useLayoutEffect(() => {
    const transition = pendingRef.current;
    if (!transition) return;
    pendingRef.current = null;

    const { dir, origin, targetIndex } = transition;
    const reduced = reducedMotionRef.current;
    const rail = railRef.current;
    const targetTab = tabRefs.current[targetIndex];
    const targetTop = targetTab ? targetTab.offsetTop : 0;
    const endTransform = `translateY(calc(${targetIndex} * (100% + clamp(9px, 1.12cqw, 14px))))`;

    playWebAnimation(
      rail,
      [
        { transform: `translateY(${origin}px)` },
        {
          transform: `translateY(${(targetTop + origin) * 0.5}px) scale(.978,1.14)`,
          offset: 0.2,
        },
        {
          transform: `translateY(${targetTop + dir * 2}px) scale(1.007,.976)`,
          offset: 0.78,
        },
        { transform: endTransform },
      ],
      545,
      0,
      "cubic-bezier(.24,.56,.23,1)",
      reduced
    );

    const offset = 16 * dir;
    const textTargets = [
      headRef.current,
      summaryRef.current,
      ...itemRefs.current.slice(0, current.points.length),
    ];
    textTargets.forEach((el, idx) => {
      playWebAnimation(
        el,
        [
          { opacity: 0, transform: `translateX(${offset}px)`, filter: "blur(2px)" },
          { opacity: 1, transform: "none", filter: "none" },
        ],
        380,
        40 + idx * 52,
        "cubic-bezier(.2,.8,.22,1)",
        reduced
      );
    });

    fieldRef.current?.morph(targetIndex, dir);
  }, [active, current.points.length]);

  const selectService = React.useCallback((index: number) => {
    if (index === prevIndexRef.current) return;
    const dir = index < prevIndexRef.current ? -1 : 1;
    const railRect = railRef.current?.getBoundingClientRect();
    const navRect = navRef.current?.getBoundingClientRect();
    const origin = railRect && navRect ? railRect.top - navRect.top : 0;

    prevIndexRef.current = index;
    pendingRef.current = { dir, origin, targetIndex: index };
    setActive(index);
  }, []);

  const handleKeyDown = (index: number, event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (
      !["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Home", "End"].includes(
        event.key
      )
    ) {
      return;
    }
    event.preventDefault();
    const count = HOME_SERVICES.length;
    const nextIndex =
      event.key === "Home"
        ? 0
        : event.key === "End"
          ? count - 1
          : (index + (["ArrowUp", "ArrowLeft"].includes(event.key) ? count - 1 : 1)) % count;
    tabRefs.current[nextIndex]?.focus();
    selectService(nextIndex);
  };

  return (
    <section className={styles.section} id="services">
      <div className={styles.wrap}>
        <p className={styles.eyebrow}>What we build</p>
        <h2 className={styles.heading}>
          Pick a path.
          <br />
          <span>See what’s inside.</span>
        </h2>

        <div className={styles.tcZone}>
          <div className={styles.tcLayout}>
            <div
              ref={navRef}
              className={styles.tcOptions}
              role="group"
              aria-label="Select a service"
            >
              <div
                ref={railRef}
                className={styles.tcIndicator}
                aria-hidden="true"
                style={{
                  transform: `translateY(calc(${active} * (100% + clamp(9px, 1.12cqw, 14px))))`,
                }}
              />

              {HOME_SERVICES.map((service, index) => (
                <React.Fragment key={service.id}>
                  <button
                    ref={(el) => {
                      tabRefs.current[index] = el;
                    }}
                    id={`tab-${service.id}`}
                    type="button"
                    className={`${styles.tcService} cursor-interaction`}
                    aria-pressed={index === active}
                    aria-controls="tc-particle-details"
                    onClick={() => selectService(index)}
                    onKeyDown={(event) => handleKeyDown(index, event)}
                  >
                    <strong>{service.title}</strong>
                    <span className={styles.tcCaption}>{service.tagline}</span>
                  </button>
                  <span
                    className={styles.tcBg}
                    aria-hidden="true"
                    style={{
                      transform: `translateY(calc(${index} * (100% + clamp(9px, 1.12cqw, 14px))))`,
                    }}
                  />
                </React.Fragment>
              ))}
            </div>

            <div className={styles.tcStage}>
              <div className={styles.tcPanel}>
                <div
                  id="tc-particle-details"
                  className={styles.tcBody}
                  aria-live="polite"
                  aria-atomic="true"
                >
                  <h3 ref={headRef} className={styles.tcHeading}>
                    {current.title}
                  </h3>
                  <p ref={summaryRef} className={styles.tcSummary}>
                    {current.description}
                  </p>
                  <ul className={styles.tcList}>
                    {current.points.map((point, idx) => (
                      <li
                        key={idx}
                        ref={(el) => {
                          itemRefs.current[idx] = el;
                        }}
                      >
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>

                <canvas
                  ref={canvasRef}
                  className={styles.tcParticles}
                  width={CANVAS_SIZE}
                  height={CANVAS_SIZE}
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
