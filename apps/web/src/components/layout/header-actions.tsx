"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bookmark, Menu, Search } from "lucide-react";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { Button } from "@/components/ui/button";
import { Kbd } from "@/components/ui/kbd";
import { ThemeToggle } from "./theme-toggle";
import { openCommandPalette } from "./palette-host";
import { useSavedStore } from "@/lib/saved-store";
import { useSavedHydrated } from "@/lib/hooks/use-hydrated";
import { cn } from "@/lib/cn";

export const NAV_LINKS = [
  { href: "/jobs", label: "Jobs" },
  { href: "/internships", label: "Internships" },
  { href: "/freshers", label: "Freshers" },
  { href: "/remote", label: "Remote" },
  { href: "/companies", label: "Companies" },
] as const;

function isActivePath(pathname: string, href: string): boolean {
  if (href === "/jobs") return pathname === "/jobs" || pathname.startsWith("/jobs/");
  return pathname === href || pathname.startsWith(`${href}/`);
}

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

interface Pill {
  x: number;
  w: number;
  on: boolean;
}

/**
 * Primary navigation with two sliding pills (CSS transforms on `translate3d` + width, no layout animation library):
 * - a brand-tinted "ink" pill that glides to the active route whenever the pathname changes;
 * - a quiet neutral pill that follows the hovered/focused link and fades out when the pointer leaves the nav.
 * Offsets are measured from the DOM so the pills stay aligned when Geist finishes loading or the viewport resizes.
 */
export function NavLinks(): React.JSX.Element {
  const pathname = usePathname();
  const navRef = useRef<HTMLElement>(null);
  const linkRefs = useRef(new Map<string, HTMLAnchorElement>());
  const activeHref = NAV_LINKS.find((l) => isActivePath(pathname, l.href))?.href ?? null;
  const [active, setActive] = useState<Pill>({ x: 0, w: 0, on: false });
  const [hover, setHover] = useState<Pill>({ x: 0, w: 0, on: false });

  const measure = useCallback(() => {
    const el = activeHref ? linkRefs.current.get(activeHref) : undefined;
    if (!el || el.offsetWidth === 0) {
      setActive((a) => (a.on ? { ...a, on: false } : a));
      return;
    }
    setActive({ x: el.offsetLeft, w: el.offsetWidth, on: true });
  }, [activeHref]);

  useIsoLayoutEffect(() => {
    measure();
    // Geist swaps in after first paint and changes link widths slightly; re-measure once fonts are ready.
    let alive = true;
    document.fonts?.ready.then(() => { if (alive) measure(); }).catch(() => undefined);
    const nav = navRef.current;
    const ro = nav && typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
    if (nav && ro) ro.observe(nav);
    window.addEventListener("resize", measure);
    return () => {
      alive = false;
      ro?.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [measure]);

  const showHover = (href: string): void => {
    const el = linkRefs.current.get(href);
    if (!el || el.offsetWidth === 0) return;
    setHover({ x: el.offsetLeft, w: el.offsetWidth, on: true });
  };
  const hideHover = (): void => setHover((h) => (h.on ? { ...h, on: false } : h));

  return (
    <nav
      ref={navRef}
      aria-label="Primary"
      onMouseLeave={hideHover}
      className="relative ml-2 hidden items-center gap-0.5 md:flex"
    >
      {/* Hover / focus spotlight */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-1/2 h-8 rounded-full bg-foreground/[0.05] transition-[transform,width,opacity] duration-200 ease-out"
        style={{ width: hover.w, opacity: hover.on ? 1 : 0, transform: `translate3d(${hover.x}px, -50%, 0)` }}
      />
      {/* Active route pill */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-1/2 h-8 rounded-full bg-brand-soft shadow-[inset_0_1px_0_0_rgba(255,255,255,0.45)] ring-1 ring-inset ring-brand/15 transition-[transform,width,opacity] duration-300 ease-[var(--ease-out-soft)] dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)]"
        style={{ width: active.w, opacity: active.on ? 1 : 0, transform: `translate3d(${active.x}px, -50%, 0)` }}
      />
      {NAV_LINKS.map((l) => {
        const on = l.href === activeHref;
        return (
          <Link
            key={l.href}
            ref={(el) => {
              if (el) linkRefs.current.set(l.href, el);
              else linkRefs.current.delete(l.href);
            }}
            href={l.href}
            aria-current={on ? "page" : undefined}
            onMouseEnter={() => showHover(l.href)}
            onFocus={() => showHover(l.href)}
            onBlur={hideHover}
            className={cn(
              "relative z-10 rounded-full px-3 py-1.5 text-[13.5px] font-medium transition-colors duration-200",
              on ? "text-brand-text" : "text-muted-foreground hover:text-foreground",
            )}
          >
            {l.label}
          </Link>
        );
      })}
    </nav>
  );
}

function SavedCount(): React.JSX.Element | null {
  const ready = useSavedHydrated();
  const count = useSavedStore((s) => s.order.length);
  if (!ready || count === 0) return null;
  return (
    <span
      key={count}
      className="absolute -right-0.5 -top-0.5 grid h-4 min-w-4 animate-in place-items-center rounded-full bg-brand px-1 font-mono text-[10px] font-semibold leading-none text-brand-foreground shadow-[0_0_0_2px_var(--background)] duration-200 fade-in-0 zoom-in-50 tabular"
    >
      {count > 99 ? "99+" : count}
    </span>
  );
}

const loadMobileMenu = () => import("./mobile-menu").then((m) => m.MobileMenu);
const MobileMenu = dynamic(loadMobileMenu, { ssr: false });

export function HeaderActions(): React.JSX.Element {
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuLoaded, setMenuLoaded] = useState(false);
  return (
    <div className="flex items-center gap-1">
      <button
        type="button"
        onClick={openCommandPalette}
        data-testid="open-palette"
        className="group/palette relative hidden h-9 w-[236px] items-center gap-2 overflow-hidden rounded-full border border-border bg-surface/80 pl-3 pr-1.5 text-[13px] text-muted-foreground shadow-xs transition-[border-color,background-color,box-shadow,color] duration-300 hover:border-brand/30 hover:bg-card hover:text-foreground hover:shadow-[0_0_0_4px_var(--brand-soft)] lg:flex"
      >
        {/* A soft sheen sweeps across the field on hover. */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/60 to-transparent opacity-0 transition-[transform,opacity] duration-700 ease-out group-hover/palette:translate-x-[420%] group-hover/palette:opacity-100 dark:via-white/10"
        />
        <Search className="size-3.5 shrink-0 transition-[transform,color] duration-300 ease-[var(--ease-spring)] group-hover/palette:scale-110 group-hover/palette:text-brand-text" />
        <span className="flex-1 truncate whitespace-nowrap text-left">Search jobs, companies…</span>
        <Kbd className="shrink-0 transition-colors duration-300 group-hover/palette:border-brand/25 group-hover/palette:text-brand-text">⌘K</Kbd>
      </button>
      <Button variant="ghost" size="icon-sm" className="rounded-lg lg:hidden" aria-label="Search" onClick={openCommandPalette}>
        <Search className="size-[18px]" />
      </Button>
      <Button variant="ghost" size="icon-sm" asChild className="group relative rounded-lg">
        <Link href="/saved" prefetch={false} aria-label="Saved jobs">
          <Bookmark className="size-[18px] transition-transform duration-200 ease-[var(--ease-spring)] group-hover:-rotate-6 group-hover:scale-110" />
          <SavedCount />
        </Link>
      </Button>
      <ThemeToggle />
      <Button
        variant="ghost"
        size="icon-sm"
        className="group rounded-lg md:hidden"
        aria-label="Open menu"
        aria-expanded={menuOpen}
        onPointerEnter={() => void loadMobileMenu()}
        onClick={() => {
          setMenuLoaded(true);
          setMenuOpen(true);
        }}
      >
        <Menu className="size-[18px] transition-transform duration-200 ease-[var(--ease-spring)] group-hover:scale-110" />
      </Button>
      {menuLoaded && <MobileMenu open={menuOpen} onOpenChange={setMenuOpen} />}
    </div>
  );
}

const WIDE_PATHS = ["/jobs", "/internships", "/freshers", "/remote", "/off-campus", "/work-from-home"];

/** Header content width matches the page below it (wide 3-pane search views vs 1280 content pages). */
export function HeaderContainer({ children }: { children: React.ReactNode }): React.JSX.Element {
  const pathname = usePathname();
  const wide = WIDE_PATHS.includes(pathname) || /^\/companies\/[^/]+$/.test(pathname);
  return <div className={cn(wide ? "container-wide" : "container-page", "flex h-14 items-center gap-6")}>{children}</div>;
}
