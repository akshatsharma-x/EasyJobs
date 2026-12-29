"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { ArrowUpRight, Bookmark, BookmarkCheck, Flag, Share2 } from "lucide-react";
import { notify } from "@/lib/notify";
import { jobPath, type JobListItem } from "@easyjobs/contract";
import { Button } from "@/components/ui/button";
import { useSavedStore } from "@/lib/saved-store";
import { useSavedHydrated } from "@/lib/hooks/use-hydrated";
import { absoluteUrl } from "@/lib/seo";
import { cn } from "@/lib/cn";

export function useSaveToggle(job: JobListItem): { saved: boolean; ready: boolean; toggle: () => boolean } {
  const ready = useSavedHydrated();
  const saved = useSavedStore((s) => Boolean(s.entries[job.id]));
  const router = useRouter();
  const toggle = (): boolean => {
    const store = useSavedStore.getState();
    const previous = store.entries[job.id];
    const nowSaved = store.toggle(job);
    if (nowSaved) {
      notify.success("Saved to your tracker", {
        description: `${job.title} · ${job.company.name}`,
        action: { label: "View", onClick: () => router.push("/saved") },
      });
    } else if (previous) {
      notify.message("Removed from saved", { action: { label: "Undo", onClick: () => useSavedStore.getState().restore(previous) } });
    }
    return nowSaved;
  };
  return { saved, ready, toggle };
}

export function SaveButton({
  job,
  variant = "icon",
  className,
}: {
  job: JobListItem;
  variant?: "icon" | "full";
  className?: string;
}): React.JSX.Element {
  const { saved, ready, toggle } = useSaveToggle(job);
  // Bumped on every successful save so the bookmark icon remounts and replays the CSS `save-pop` keyframe.
  const [pop, setPop] = useState(0);
  const on = ready && saved;
  const Icon = on ? BookmarkCheck : Bookmark;
  const onToggle = (): void => {
    if (toggle()) setPop((p) => p + 1);
  };
  const iconClass = (base: string): string => cn(base, on && "fill-current", pop > 0 && "save-pop");
  if (variant === "full") {
    return (
      <Button variant="outline" size="lg" aria-pressed={on} onClick={onToggle} data-testid="save-job" className={cn(on && "border-brand/40 text-brand-text", className)}>
        <Icon key={pop} className={iconClass("size-4")} />
        {on ? "Saved" : "Save"}
      </Button>
    );
  }
  return (
    <Button
      variant="ghost"
      size="icon-sm"
      aria-pressed={on}
      aria-label={on ? `Unsave ${job.title}` : `Save ${job.title}`}
      data-testid="save-job"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        onToggle();
      }}
      className={cn(on && "text-brand-text hover:text-brand-text", className)}
    >
      <Icon key={pop} className={iconClass("size-[17px]")} />
    </Button>
  );
}

export function ApplyLink({
  job,
  size = "sm",
  label,
  variant,
  className,
}: {
  job: Pick<JobListItem, "applyUrl" | "title" | "company">;
  size?: "sm" | "md" | "lg";
  label?: string;
  /** Defaults to outline for `sm` and primary for larger sizes; closed jobs pass `outline`. */
  variant?: "primary" | "outline";
  className?: string;
}): React.JSX.Element {
  return (
    <Button asChild size={size} variant={variant ?? (size === "sm" ? "outline" : "primary")} className={className}>
      <a
        href={job.applyUrl}
        target="_blank"
        rel="noopener noreferrer nofollow"
        onClick={(e) => e.stopPropagation()}
        aria-label={`${label ?? "Apply"} — ${job.title} at ${job.company.name} (opens in a new tab)`}
      >
        {label ?? "Apply"}
        <ArrowUpRight className="size-3.5" />
      </a>
    </Button>
  );
}

export function ShareButton({
  job,
  variant = "ghost",
  className,
}: {
  job: Pick<JobListItem, "id" | "slug" | "title" | "company">;
  variant?: "ghost" | "outline";
  className?: string;
}): React.JSX.Element {
  const share = async (): Promise<void> => {
    const url = absoluteUrl(jobPath(job));
    const title = `${job.title} at ${job.company.name}`;
    try {
      if (navigator.share) {
        await navigator.share({ title, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      notify.success("Link copied", { description: url });
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
      notify.error("Couldn't share this job", { description: "Copy the address bar link instead." });
    }
  };
  return (
    <Button variant={variant} size="sm" onClick={() => void share()} className={className}>
      <Share2 className="size-3.5" />
      Share
    </Button>
  );
}

const loadReportDialog = () => import("./report-dialog").then((m) => m.ReportDialog);
const ReportDialog = dynamic(loadReportDialog, { ssr: false });

export function ReportButton({
  job,
  variant = "ghost",
  className,
}: {
  job: Pick<JobListItem, "id" | "title">;
  variant?: "ghost" | "outline";
  className?: string;
}): React.JSX.Element {
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);
  return (
    <>
      <Button
        variant={variant}
        size="sm"
        onPointerEnter={() => void loadReportDialog()}
        onClick={() => {
          setLoaded(true);
          setOpen(true);
        }}
        className={className}
      >
        <Flag className="size-3.5" />
        Report
      </Button>
      {loaded && <ReportDialog job={job} open={open} onOpenChange={setOpen} />}
    </>
  );
}
