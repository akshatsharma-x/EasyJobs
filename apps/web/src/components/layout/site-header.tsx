"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/cn";
import { Wordmark } from "./logo";
import { HeaderActions, HeaderContainer, NavLinks } from "./header-actions";

/**
 * Sticky glass header. At the top of the page it sits flat and quiet; once the page scrolls it gains a hairline
 * border, a soft shadow and a cobalt scroll-progress line along its bottom edge. The progress line is driven by a
 * rAF-throttled scroll listener that writes transforms directly — no React re-render per frame.
 */
export function SiteHeader(): React.JSX.Element {
  const [scrolled, setScrolled] = useState(false);
  const barRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let raf = 0;
    const update = (): void => {
      raf = 0;
      const y = window.scrollY;
      setScrolled((s) => {
        const next = y > 6;
        return s === next ? s : next;
      });
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
      const bar = barRef.current;
      if (bar) {
        bar.style.transform = `scaleX(${p})`;
        bar.style.opacity = p > 0.004 ? "1" : "0";
      }
    };
    const onScroll = (): void => {
      if (raf === 0) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <header
      data-scrolled={scrolled || undefined}
      className={cn(
        "glass sticky top-0 z-40 border-b transition-[border-color,box-shadow,background-color] duration-300",
        scrolled ? "border-border shadow-[0_10px_30px_-18px_hsl(var(--shadow-color)/0.25)]" : "border-transparent",
      )}
    >
      <HeaderContainer>
        <Link href="/" prefetch={false} aria-label="EasyJobs home" className="group rounded-lg">
          <Wordmark className="[&>svg]:transition-[transform,filter] [&>svg]:duration-300 [&>svg]:ease-[var(--ease-spring)] group-hover:[&>svg]:-rotate-6 group-hover:[&>svg]:scale-110 group-hover:[&>svg]:drop-shadow-[0_4px_10px_rgba(43,92,255,0.45)]" />
        </Link>
        <NavLinks />
        <div className="ml-auto">
          <HeaderActions />
        </div>
      </HeaderContainer>
      {/* Reading-progress hairline: fills left → right as the page scrolls. */}
      <span
        aria-hidden="true"
        ref={barRef}
        className="pointer-events-none absolute inset-x-0 bottom-[-1px] h-[2px] origin-left rounded-r-full bg-gradient-to-r from-brand via-[#5b8cff] to-[#8aa8ff] opacity-0 transition-opacity duration-300"
        style={{ transform: "scaleX(0)" }}
      />
    </header>
  );
}
