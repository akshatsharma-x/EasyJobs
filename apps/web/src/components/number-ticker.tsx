"use client";

import { useEffect, useRef } from "react";
import { formatCount } from "@/lib/format";
import { cn } from "@/lib/cn";

/**
 * Animated count (tabular, no layout shift; rAF, no animation library). Server renders the final value.
 * - `countOnMount`: counts up from 0 on hydration (hero live stats). The span reserves the final width in `ch`
 *   (use it in a monospace context) so the number ticking never nudges the text beside it.
 * - Updates animate only while the formatted length is unchanged; a digit-count change snaps, because growing
 *   text mid-count would shift everything around it.
 */
export function NumberTicker({
  value,
  className,
  duration = 800,
  countOnMount = false,
}: {
  value: number;
  className?: string;
  duration?: number;
  countOnMount?: boolean;
}): React.JSX.Element {
  const ref = useRef<HTMLSpanElement>(null);
  const previous = useRef<number | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const mounting = previous.current === null;
    const from = previous.current ?? (countOnMount ? 0 : value);
    previous.current = value;
    if (from === value) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      node.textContent = formatCount(value);
      return;
    }
    const widthChanges = formatCount(from).length !== formatCount(value).length;
    if (widthChanges && !(mounting && countOnMount)) {
      node.textContent = formatCount(value);
      return;
    }
    const ms = mounting && countOnMount ? Math.max(duration, 1100) : duration;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number): void => {
      const p = Math.min(1, (now - start) / ms);
      const eased = 1 - (1 - p) ** 3;
      node.textContent = formatCount(Math.round(from + (value - from) * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value, duration, countOnMount]);

  const style = countOnMount ? { minWidth: `${formatCount(value).length}ch` } : undefined;
  return (
    <span ref={ref} className={cn("inline-block tabular", className)} style={style}>
      {formatCount(value)}
    </span>
  );
}
