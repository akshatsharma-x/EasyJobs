"use client";

import { useEffect, useRef } from "react";
import { EagleLionMascot } from "@/components/brand/eagle-lion";

const STAGE_W = 260;
const STAGE_H = 248;
const clamp = (n: number, min: number, max: number): number => Math.min(max, Math.max(min, n));

/**
 * Landing mascot: starts big in the hero greeting ("Hi!"), runs in place, blinks and flaps; as the page scrolls it
 * flies to a docked spot on the right edge while shrinking, then fades out as the CTA office scene enters view.
 * Geometry is written straight to the stage transform in a rAF scroll handler (no React re-renders per frame).
 */
export function MascotJourney(): React.JSX.Element {
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;

    const update = (): void => {
      raf = 0;
      if (reduce.matches) return;
      const anchor = document.getElementById("mascot-hero-anchor");
      if (!anchor || window.innerWidth < 1280) return;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const rect = anchor.getBoundingClientRect();
      const section = anchor.closest("section");
      const trigger = Math.max(260, Math.min(section?.offsetHeight ?? vh, vh) * 0.72);
      const p = clamp(window.scrollY / trigger, 0, 1);
      const ease = p * p * (3 - 2 * p);
      const arc = Math.sin(ease * Math.PI);
      const scale0 = rect.width / STAGE_W;
      const dockScale = clamp(vw / 4600, 0.26, 0.38);
      const dockX = vw - STAGE_W * dockScale - 16;
      const dockY = vh - STAGE_H * dockScale - 16;
      const x = rect.left + (dockX - rect.left) * ease + arc * 10;
      const y = rect.top + (dockY - rect.top) * ease - arc * 26;
      const scale = scale0 + (dockScale - scale0) * ease + arc * 0.05;
      const rotate = arc * -3;

      let visible = 1;
      const bye = document.getElementById("mascot-bye-scene");
      if (bye) visible = clamp((bye.getBoundingClientRect().top - vh * 0.58) / (vh * 0.24), 0, 1);

      stage.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(3)}) rotate(${rotate.toFixed(2)}deg)`;
      stage.style.opacity = visible.toFixed(2);
      stage.dataset.phase = p > 0.28 ? "dock" : "hi";
      stage.querySelector(".mascot")?.setAttribute("data-mode", p > 0.08 ? "flying" : "running");
    };

    const onScroll = (): void => {
      if (raf === 0) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("load", onScroll);
    reduce.addEventListener?.("change", onScroll);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("load", onScroll);
      reduce.removeEventListener?.("change", onScroll);
    };
  }, []);

  return (
    <div
      ref={stageRef}
      id="mascot-journey"
      aria-hidden="true"
      data-phase="hi"
      className="mascot-journey pointer-events-none fixed left-0 top-0 z-30 hidden w-[260px] origin-top-left select-none opacity-0 will-change-transform xl:block"
    >
      <div className="relative w-full">
        <span className="mascot-bubble mascot-bubble-hi">Hi!</span>
        <EagleLionMascot idPrefix="journey" className="h-auto w-full drop-shadow-[0_18px_22px_rgba(31,42,68,0.22)]" />
        <span className="mascot-shadow" />
      </div>
    </div>
  );
}
