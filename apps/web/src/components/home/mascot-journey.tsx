"use client";

import { useEffect, useRef } from "react";
import { EagleLionMascot } from "@/components/brand/eagle-lion";

const W = 260;
const H = 220;
const clamp = (n: number, min: number, max: number): number => Math.min(max, Math.max(min, n));
const smooth = (t: number): number => t * t * (3 - 2 * t);
const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;

/** Scroll waypoints: t = document scroll progress, fx / fy = fractions of the free viewport, s = stage scale. */
const PATH = [
  { t: 0.26, fx: 0.008, fy: 0.33, s: 0.46 },
  { t: 0.52, fx: 0.992, fy: 0.3, s: 0.44 },
  { t: 0.78, fx: 0.008, fy: 0.5, s: 0.42 },
  { t: 1, fx: 0.992, fy: 0.46, s: 0.4 },
];

/**
 * Landing mascot. It sits on the hero greeting in the DOM (zero CLS, works before hydration and without JS);
 * from the lg breakpoint up this fixed layer takes over, keeps the griffin in sync with the hero greeting at the
 * top of the page and then runs it across the viewport — shrinking, hopping and turning to face its heading —
 * as the page scrolls, before fading out where the CTA's goodbye office scene takes over the story.
 * Geometry is written straight to the stage transform in a rAF scroll handler (no React re-renders per frame).
 */
export function MascotJourney(): React.JSX.Element {
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const anchor = document.getElementById("mascot-hero-anchor");
    const greeting = anchor?.querySelector<HTMLElement>(".mascot-greeting");
    let raf = 0;

    const update = (): void => {
      raf = 0;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const active = !reduce.matches && vw >= 1024 && anchor !== null;
      if (greeting) greeting.style.visibility = active ? "hidden" : "";
      if (!active || !anchor) {
        stage.style.opacity = "0";
        return;
      }
      const a = anchor.getBoundingClientRect();
      const max = document.documentElement.scrollHeight - vh;
      const p = max > 0 ? clamp(window.scrollY / max, 0, 1) : 0;

      let i = 0;
      while (i < PATH.length - 1 && p > PATH[i].t) i += 1;
      const prev = i === 0 ? { t: 0, fx: 0, fy: 0, s: a.width / W } : PATH[i - 1];
      const next = PATH[i];
      const u = smooth(clamp((p - prev.t) / (next.t - prev.t), 0, 1));
      const xOf = (fx: number, s: number): number => fx * Math.max(0, vw - W * s);
      const yOf = (fy: number, s: number): number => fy * Math.max(0, vh - H * s);
      const x0 = i === 0 ? a.left : xOf(prev.fx, prev.s);
      const y0 = i === 0 ? a.top : yOf(prev.fy, prev.s);
      const x1 = xOf(next.fx, next.s);
      const y1 = yOf(next.fy, next.s);
      const x = lerp(x0, x1, u);
      const y = lerp(y0, y1, u) - Math.sin(u * Math.PI) * 20;
      const s = lerp(prev.s, next.s, u);
      const left = x1 < x0;
      const tilt = (left ? -1 : 1) * 5 * Math.sin(u * Math.PI);

      let visible = 1;
      const bye = document.getElementById("mascot-bye-scene");
      if (bye) visible = clamp((bye.getBoundingClientRect().top - vh * 0.62) / (vh * 0.26), 0, 1);

      stage.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${s.toFixed(3)}) rotate(${tilt.toFixed(2)}deg)`;
      stage.style.opacity = visible.toFixed(2);
      stage.dataset.phase = p > 0.03 ? "dock" : "hi";
      stage.dataset.dir = p > 0.03 && left ? "left" : "right";
    };

    const onScroll = (): void => {
      if (raf === 0) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("load", onScroll);
    reduce.addEventListener("change", onScroll);
    document.fonts?.ready.then(onScroll).catch(() => undefined);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("load", onScroll);
      reduce.removeEventListener("change", onScroll);
      if (greeting) greeting.style.visibility = "";
    };
  }, []);

  return (
    <div
      ref={stageRef}
      id="mascot-journey"
      aria-hidden="true"
      data-phase="hi"
      className="mascot-journey pointer-events-none fixed left-0 top-0 z-30 hidden w-[260px] origin-top-left select-none opacity-0 will-change-transform lg:block"
    >
      <div className="relative w-full">
        <span className="mascot-bubble mascot-bubble-hi">Hi!</span>
        <div className="mascot-flip">
          <EagleLionMascot idPrefix="journey" className="h-auto w-full drop-shadow-[0_14px_16px_rgba(58,35,20,0.2)]" />
          <span className="mascot-shadow" />
        </div>
      </div>
    </div>
  );
}
