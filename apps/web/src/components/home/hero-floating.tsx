import Link from "next/link";
import { MapPin } from "lucide-react";
import { jobPath, type JobListItem } from "@easyjobs/contract";
import { CompanyLogo } from "@/components/company/company-logo";
import { LiveDot } from "@/components/live-dot";
import { formatLocations, formatSalary } from "@/lib/format";
import { cn } from "@/lib/cn";

const POSITIONS = [
  "left-1 top-[68px] rotate-[-4deg] [--in:240ms] [--fl:-1.2s]",
  "left-1 top-[236px] rotate-[2.5deg] [--in:420ms] [--fl:-3.4s]",
  "right-1 top-[88px] rotate-[3.5deg] [--in:320ms] [--fl:-2.3s]",
  "right-1 top-[252px] rotate-[-2.5deg] [--in:500ms] [--fl:-4.6s]",
] as const;

/** Decorative floating job cards on xl+ (hidden from AT/tab order; the same jobs are linked in the feed). */
export function HeroFloatingJobs({ jobs }: { jobs: JobListItem[] }): React.JSX.Element {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden xl:block">
      {jobs.slice(0, POSITIONS.length).map((job, i) => {
        const salary = formatSalary(job.salary);
        return (
          <Link
            key={job.id}
            href={jobPath(job)}
            prefetch={false}
            tabIndex={-1}
            className={cn(
              "hero-float pointer-events-auto absolute flex w-[228px] items-center gap-2.5 rounded-2xl border border-border/80 bg-card/80 p-3 shadow-[0_18px_40px_-24px_hsl(var(--shadow-color)/0.35)] backdrop-blur-md transition-[border-color,box-shadow] duration-300 hover:border-brand/35 hover:shadow-[0_18px_40px_-18px_var(--glow)]",
              POSITIONS[i],
            )}
          >
            <CompanyLogo company={job.company} size={32} defer />
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[12.5px] font-semibold tracking-[-0.01em]">{job.title}</span>
              <span className="mt-0.5 flex items-center gap-1 truncate text-[11px] text-muted-foreground">
                <MapPin className="size-3 shrink-0" />
                <span className="truncate">
                  {job.company.name} · {formatLocations(job.locations, job.isRemote)}
                </span>
              </span>
              {salary && <span className="mt-0.5 block truncate font-mono text-[10.5px] font-medium text-brand-text tabular">{salary}</span>}
            </span>
            <span className="inline-flex shrink-0 items-center gap-1 self-start rounded-full bg-live-soft px-1.5 py-0.5 text-[10px] font-semibold text-live-foreground">
              <LiveDot className="size-1.5" />
              New
            </span>
          </Link>
        );
      })}
    </div>
  );
}
