import localFont from "next/font/local";

/**
 * Geist Sans (variable, subset) — preloaded: it renders every LCP text (hero h1, job titles) and arrives before
 * first paint, so there is no fallback→Geist swap (zero CLS).
 *
 * Geist Mono is deliberately not a web font: numeric labels use the system monospace stack (`font-mono`). It is
 * only used for counts, salaries and timestamps, and its 37 KB download sat on the critical path of every text
 * LCP in Lighthouse's trace graph without ever being the LCP element itself.
 */
export const geistSans = localFont({
  src: "../fonts/Geist-Variable.subset.woff2",
  variable: "--font-geist-sans",
  weight: "100 900",
  display: "swap",
  preload: true,
  fallback: ["ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "Arial", "sans-serif"],
  adjustFontFallback: "Arial",
});
