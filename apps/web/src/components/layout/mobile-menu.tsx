"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Drawer, DrawerContent, DrawerDescription, DrawerTitle } from "@/components/ui/drawer";
import { cn } from "@/lib/cn";

const LINKS = [
  { href: "/jobs", label: "Jobs" },
  { href: "/internships", label: "Internships" },
  { href: "/freshers", label: "Freshers" },
  { href: "/remote", label: "Remote" },
  { href: "/companies", label: "Companies" },
  { href: "/off-campus", label: "Off-campus drives" },
  { href: "/work-from-home", label: "Work from home" },
  { href: "/saved", label: "Saved jobs" },
  { href: "/about", label: "About" },
];

function isActive(pathname: string, href: string): boolean {
  if (href === "/jobs") return pathname === "/jobs" || pathname.startsWith("/jobs/");
  return pathname === href || pathname.startsWith(`${href}/`);
}

/** Mobile navigation sheet (vaul) — loaded on first open. Active route gets a brand pill and a sliding arrow. */
export function MobileMenu({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }): React.JSX.Element {
  const pathname = usePathname();
  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent>
        <DrawerTitle className="sr-only">Menu</DrawerTitle>
        <DrawerDescription className="sr-only">Site navigation</DrawerDescription>
        <nav aria-label="Mobile" className="grid gap-1 px-4 pb-8 pt-2">
          {LINKS.map((l) => {
            const on = isActive(pathname, l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => onOpenChange(false)}
                aria-current={on ? "page" : undefined}
                className={cn(
                  "group flex items-center justify-between rounded-xl px-3.5 py-3 text-[15px] font-medium transition-[background-color,color,transform] duration-200 active:scale-[0.99]",
                  on ? "bg-brand-soft text-brand-text" : "text-foreground hover:bg-muted",
                )}
              >
                {l.label}
                <ArrowRight
                  className={cn(
                    "size-4 transition-[transform,opacity] duration-200",
                    on ? "translate-x-0 opacity-100" : "-translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-60",
                  )}
                />
              </Link>
            );
          })}
        </nav>
      </DrawerContent>
    </Drawer>
  );
}
