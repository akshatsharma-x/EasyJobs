/** Decorative hero backdrop: dot grid, glow and three drifting aura blobs (CSS only). */
export function HeroAmbient(): React.JSX.Element {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="hero-dots absolute inset-0" />
      <div className="hero-glow absolute inset-x-0 -top-24 h-[600px]" />
      <div className="hero-blob absolute -left-28 top-6 size-[420px] rounded-full bg-[radial-gradient(circle_at_35%_35%,rgba(43,92,255,0.34),transparent_66%)]" />
      <div className="hero-blob hero-blob-2 absolute -right-24 -top-10 size-[460px] rounded-full bg-[radial-gradient(circle_at_60%_40%,rgba(124,92,255,0.26),transparent_66%)]" />
      <div className="hero-blob hero-blob-3 absolute left-1/3 top-40 size-[380px] rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(14,165,233,0.2),transparent_66%)]" />
    </div>
  );
}
