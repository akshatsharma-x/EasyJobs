import { EagleLionMascot } from "@/components/brand/eagle-lion";
import { cn } from "@/lib/cn";

/** Inline mascot greeting used on small screens and as the static reduced-motion fallback on desktop. */
export function MascotGreeting({ idPrefix = "hi", className }: { idPrefix?: string; className?: string }): React.JSX.Element {
  return (
    <div aria-hidden="true" className={cn("mascot-greeting relative", className)}>
      <span className="mascot-bubble">Hi!</span>
      <EagleLionMascot idPrefix={idPrefix} className="h-auto w-full drop-shadow-[0_14px_18px_rgba(31,42,68,0.18)]" />
      <span className="mascot-shadow" />
    </div>
  );
}
