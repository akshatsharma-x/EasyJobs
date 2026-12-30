"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";

/** Sun ↔ moon crossfade + quarter-turn driven purely by the `.dark` class, so it also animates on system theme changes. */
export function ThemeToggle(): React.JSX.Element {
  const { resolvedTheme, setTheme } = useTheme();
  const next = resolvedTheme === "dark" ? "light" : "dark";
  return (
    <Button
      variant="ghost"
      size="icon-sm"
      aria-label="Toggle dark mode"
      data-testid="theme-toggle"
      onClick={() => setTheme(next)}
      className="group rounded-lg"
    >
      <span className="grid size-[18px] place-items-center transition-transform duration-300 ease-[var(--ease-spring)] group-hover:scale-110">
        <Sun className="col-start-1 row-start-1 size-[18px] rotate-0 scale-100 opacity-100 transition-[transform,opacity] duration-500 ease-[var(--ease-spring)] dark:-rotate-90 dark:scale-0 dark:opacity-0" />
        <Moon className="col-start-1 row-start-1 size-[18px] rotate-90 scale-0 opacity-0 transition-[transform,opacity] duration-500 ease-[var(--ease-spring)] dark:rotate-0 dark:scale-100 dark:opacity-100" />
      </span>
    </Button>
  );
}
