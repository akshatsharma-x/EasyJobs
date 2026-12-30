import { cn } from "@/lib/cn";

/** EasyJobs mark: the griffin mascot portrait on a cream graph-paper tile (matches the full logo lockup). */
export function LogoMark({ className }: { className?: string }): React.JSX.Element {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className={cn("logo-mark size-7 shrink-0", className)}>
      <defs>
        <linearGradient id="ej-logo-bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff9ed" /><stop offset="1" stopColor="#f8ead0" /></linearGradient>
        <linearGradient id="ej-logo-gold" x1="0" y1="0" x2=".6" y2="1"><stop offset="0" stopColor="#ffd874" /><stop offset=".55" stopColor="#f7b23f" /><stop offset="1" stopColor="#e8952a" /></linearGradient>
        <linearGradient id="ej-logo-mane" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#d58f38" /><stop offset="1" stopColor="#ad6520" /></linearGradient>
        <linearGradient id="ej-logo-wing" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stopColor="#c78432" /><stop offset="1" stopColor="#b77128" /></linearGradient>
        <linearGradient id="ej-logo-suit" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#6f93be" /><stop offset="1" stopColor="#456691" /></linearGradient>
        <linearGradient id="ej-logo-beak" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffcb4d" /><stop offset="1" stopColor="#ec9315" /></linearGradient>
        <clipPath id="ej-logo-clip"><rect width="48" height="48" rx="12" /></clipPath>
      </defs>
      <g clipPath="url(#ej-logo-clip)">
        <rect width="48" height="48" fill="url(#ej-logo-bg)" />
        <path d="M 12 0 V 48 M 24 0 V 48 M 36 0 V 48 M 0 12 H 48 M 0 24 H 48 M 0 36 H 48" stroke="#c9b48c" strokeWidth=".5" opacity=".55" />
        <g stroke="#3a2314" strokeLinejoin="round" strokeLinecap="round">
          <path className="logo-wing-left" d="M 18 23 C 13 19 8 14 4 8 C 5 13 8 19 13 24 Z" fill="url(#ej-logo-wing)" strokeWidth="1.8" />
          <path d="M 16 27 C 11 26 6 22 3 17 C 5 23 9 28 15 30 Z" fill="url(#ej-logo-wing)" strokeWidth="1.8" />
          <path className="logo-wing-right" d="M 30 23 C 35 19 40 14 44 8 C 43 13 40 19 35 24 Z" fill="url(#ej-logo-wing)" strokeWidth="1.8" />
          <path d="M 32 27 C 37 26 42 22 45 17 C 43 23 39 28 33 30 Z" fill="url(#ej-logo-wing)" strokeWidth="1.8" />
          <g fill="url(#ej-logo-mane)" strokeWidth="1.8">
            <path d="M 19 14 C 16 11 15 7 17 4 C 20 6 22 9 22 12 Z" />
            <path d="M 24 13 C 24 9 26 6 29 4 C 30 7 30 10 29 13 Z" />
            <path d="M 12 20 C 10 18 8 15 8 12 C 11 13 13 15 15 18 Z" />
            <path d="M 13 30 C 11 33 9 35 6 35 C 8 32 9 29 11 27 Z" />
            <path d="M 35 30 C 37 33 39 35 42 35 C 40 32 39 29 37 27 Z" />
          </g>
          <path d="M 13.5 26 C 13 21 17 15.5 24 15.5 C 31 15.5 35 21 34.5 26 C 34 32 30 36 24 36 C 18 36 14 32 13.5 26 Z" fill="url(#ej-logo-gold)" strokeWidth="2" />
          <path d="M 16.5 29 C 18 33 21 35 24 35 C 27 35 30 33 31.5 29 C 29 31.5 19 31.5 16.5 29 Z" fill="#ffe0a0" stroke="none" />
          <g className="logo-eye">
            <ellipse cx="20" cy="23.5" rx="3.5" ry="3.8" fill="#fffdf5" strokeWidth="1.5" />
            <circle cx="20.9" cy="23.7" r="1.9" fill="#2b1a0e" stroke="none" />
          </g>
          <g className="logo-eye">
            <ellipse cx="28.4" cy="23.3" rx="3.5" ry="3.8" fill="#fffdf5" strokeWidth="1.5" />
            <circle cx="29.3" cy="23.5" r="1.9" fill="#2b1a0e" stroke="none" />
          </g>
          <path d="M 16 19.4 C 17.6 18 19.8 18 21.4 19.2 M 32.2 18.8 C 30.6 17.6 28.4 17.7 26.8 19" fill="none" strokeWidth="1.9" />
          <path d="M 22 26 C 24.6 23.8 28.6 23.8 31.6 25.6 C 33 26.6 33.7 28.2 33 29.6 C 31.7 28 29.8 27.4 27.8 27.6 C 25.8 27.8 24 28 22.6 27.2 C 21.8 26.8 21.6 26.4 22 26 Z" fill="url(#ej-logo-beak)" strokeWidth="1.9" />
          <path d="M 23.6 27.8 C 25.8 28.6 28.6 28.8 31 28 C 30.2 30.2 27.4 31.2 24.8 30 C 23.6 29.4 23.2 28.6 23.6 27.8 Z" fill="#e28c17" strokeWidth="1.7" />
          <path d="M 8 48 C 9 41.5 15.5 38 24 38 C 32.5 38 39 41.5 40 48 Z" fill="url(#ej-logo-suit)" strokeWidth="2" />
          <path d="M 20.4 38.6 L 27.6 38.6 L 24 45 Z" fill="#fdf6e8" strokeWidth="1.5" />
          <path d="M 22.5 40 L 25.5 40 L 25.1 43 L 24 47.4 L 22.9 43 Z" fill="#d9352f" strokeWidth="1.3" />
        </g>
      </g>
      <rect x=".9" y=".9" width="46.2" height="46.2" rx="11.2" fill="none" stroke="#3a2314" strokeWidth="1.8" />
    </svg>
  );
}

export function Wordmark({ className }: { className?: string }): React.JSX.Element {
  return (
    <span className={cn("inline-flex items-center gap-2.5 text-[16px] font-bold tracking-[-0.03em]", className)}>
      <LogoMark />
      EasyJobs
    </span>
  );
}
