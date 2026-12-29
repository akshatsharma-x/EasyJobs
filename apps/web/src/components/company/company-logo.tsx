import { logoSources, monogram, type LogoSubject } from "@/lib/logos";
import { cn } from "@/lib/cn";

const TILE: Record<number, string> = {
  20: "size-5 rounded-[5px]",
  24: "size-6 rounded-md",
  28: "size-7 rounded-lg",
  32: "size-8 rounded-lg",
  36: "size-9 rounded-[9px]",
  40: "size-10 rounded-[10px]",
  48: "size-12 rounded-xl",
  64: "size-16 rounded-2xl",
};

export interface CompanyLogoProps {
  company: LogoSubject;
  size?: 20 | 24 | 28 | 32 | 36 | 40 | 48 | 64;
  className?: string;
  /** Eager-load above-the-fold logos. */
  priority?: boolean;
  /** Kept for call-site compatibility (all non-priority logos are lazy now). */
  defer?: boolean;
}

/**
 * Company logo tile. Stateless on purpose: it renders the same from server components and inside client cards,
 * with no hooks, effects or image state — hydration only carries the final markup. The same-origin proxy
 * (/logo/<domain>?name=…) resolves logo.dev → favicon → monogram SVG server-side, so every tile is one <img>
 * with a fixed size (zero layout shift, no 404s, no blurry favicon fallbacks). Companies without a domain or
 * logo URL get the CSS monogram inline.
 */
export function CompanyLogo({ company, size = 40, className, priority = false }: CompanyLogoProps): React.JSX.Element {
  const tile = cn(
    "relative grid shrink-0 place-items-center overflow-hidden border border-black/[0.08] bg-white dark:border-white/10 dark:bg-white/95",
    TILE[size],
    className,
  );
  const first = logoSources(company)[0];
  const proxied = first?.startsWith("/logo/") ? first : null;
  const direct = first && !proxied ? first : null;
  const name = company.name.slice(0, 60);

  if (!proxied && !direct) {
    const m = monogram(company.name);
    return (
      <span
        aria-hidden="true"
        className={tile}
        style={{ background: `hsl(${m.hue} 70% 96%)`, color: `hsl(${m.hue} 60% 26%)` }}
      >
        <span className="font-semibold tracking-tight" style={{ fontSize: Math.round(size * 0.36) }}>
          {m.letters}
        </span>
      </span>
    );
  }

  const inner = Math.round(size * 0.68);
  const src = proxied ? `${proxied}?name=${encodeURIComponent(name)}` : (direct as string);
  return (
    <span aria-hidden="true" className={tile}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt=""
        width={inner}
        height={inner}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        draggable={false}
        style={{ width: inner, height: inner }}
        className="object-contain"
      />
    </span>
  );
}
