"use client";

import { useEffect, useRef, useState } from "react";
import { EagleLionMascotArt } from "@/components/brand/eagle-lion";

const WINDOWS = Array.from({ length: 12 }, (_, i) => ({
  i,
  x: 200 + (i % 3) * 30,
  y: 57 + Math.floor(i / 3) * 26,
}));
const SIDE_WINDOWS = [0, 1, 2].map((i) => ({ i: i + 12, x: 168, y: 112 + i * 27 }));

/** Closing scene in the CTA: the mascot flies into an EasyJobs office building and waves bye. Decorative. */
export function MascotByeScene(): React.JSX.Element {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      id="mascot-bye-scene"
      aria-hidden="true"
      data-inview={inView || undefined}
      className="bye-scene relative mx-auto w-full max-w-[320px] overflow-hidden rounded-2xl border border-white/30 bg-gradient-to-b from-[#dff3ff] via-[#eef8ff] to-[#fff5df] shadow-[0_24px_50px_-30px_rgba(4,16,60,0.7),inset_0_1px_0_rgba(255,255,255,0.7)]"
    >
      <span className="bye-bubble">Bye!</span>
      <svg viewBox="0 0 320 220" className="block h-auto w-full" role="presentation">
        <defs>
          <linearGradient id="bye-tower" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff7e2" /><stop offset="1" stopColor="#ffe5ad" /></linearGradient>
          <linearGradient id="bye-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" stopOpacity=".75" /><stop offset="1" stopColor="#ffffff" stopOpacity="0" /></linearGradient>
        </defs>
        <rect width="320" height="220" fill="url(#bye-sky)" />
        <g fill="#ffffff" opacity=".85">
          <ellipse cx="54" cy="34" rx="26" ry="11" />
          <ellipse cx="74" cy="27" rx="18" ry="9" />
          <ellipse cx="34" cy="28" rx="14" ry="8" />
          <ellipse cx="262" cy="24" rx="24" ry="9" />
          <ellipse cx="280" cy="18" rx="14" ry="7" />
        </g>
        <circle cx="150" cy="36" r="2.5" fill="#ffd56b" />
        <circle cx="24" cy="86" r="2" fill="#ffd56b" />
        <circle cx="306" cy="62" r="2.2" fill="#ffd56b" />
        <path d="M 0 202 C 80 196 240 198 320 204 V 220 H 0 Z" fill="#f0d196" />
        <path d="M 0 208 C 90 203 230 205 320 210 V 220 H 0 Z" fill="#e8c07a" opacity=".7" />

        <g className="bye-office" stroke="#1f3a5c" strokeLinejoin="round" strokeLinecap="round">
          <path d="M 252 30 V 16" fill="none" strokeWidth="3" />
          <path d="M 252 16 L 270 21 L 252 27 Z" fill="#f6b436" strokeWidth="2.5" />
          <rect x="160" y="94" width="32" height="108" rx="5" fill="#ffe9bd" strokeWidth="3.5" />
          <rect x="184" y="42" width="104" height="160" rx="8" fill="url(#bye-tower)" strokeWidth="4" />
          <rect x="197" y="30" width="78" height="22" rx="7" fill="#1f3f66" stroke="#3b2412" strokeWidth="3" />
          <text x="236" y="45" textAnchor="middle" fontFamily="system-ui, sans-serif" fontSize="10.5" fontWeight="800" letterSpacing=".7" fill="#ffd56b" stroke="none">
            EASYJOBS
          </text>
          {[...WINDOWS, ...SIDE_WINDOWS].map(({ i, x, y }) => (
            <g key={i}>
              <rect className="office-window" style={{ "--i": i } as React.CSSProperties} x={x} y={y} width="18" height="16" rx="3.5" fill="#2f5a8e" strokeWidth="2.5" />
              <path d={`M ${x + 9} ${y + 2} V ${y + 14} M ${x + 2} ${y + 8} H ${x + 16}`} fill="none" stroke="#ffd56b" strokeWidth="1.2" opacity=".35" />
            </g>
          ))}
          <path d="M 223 202 V 177 C 223 166 231 157 241 157 C 251 157 259 166 259 177 V 202 Z" fill="#1f3f66" stroke="#3b2412" strokeWidth="3.5" />
          <path d="M 229 200 V 178 C 229 171 234 164 241 164 C 248 164 253 171 253 178 V 200 Z" fill="#ffe9a8" strokeWidth="2" />
          <circle cx="249" cy="184" r="2.4" fill="#f6b436" stroke="#3b2412" strokeWidth="1.5" />
          <rect x="216" y="198" width="50" height="7" rx="3.5" fill="#f6b436" strokeWidth="2.5" />
        </g>
        {/* Drawn last so the mascot hovers in front of the doorway once it has flown in. */}
        <g className="bye-mascot">
          <svg x="17" y="64" width="135.2" height="114.4" viewBox="0 0 520 440" overflow="visible">
            <g className="mascot" data-mode="flying">
              <EagleLionMascotArt idPrefix="bye" />
            </g>
          </svg>
        </g>
        <g stroke="#3b2412" strokeWidth="3" strokeLinejoin="round">
          <path d="M 146 200 V 184" fill="none" />
          <circle cx="138" cy="182" r="13" fill="#7fc48a" />
          <circle cx="150" cy="176" r="14" fill="#8fd39b" />
          <circle cx="146" cy="171" r="11" fill="#a7e0b1" />
          <rect x="139" y="192" width="14" height="12" rx="3" fill="#c98a45" />
        </g>
      </svg>
    </div>
  );
}
