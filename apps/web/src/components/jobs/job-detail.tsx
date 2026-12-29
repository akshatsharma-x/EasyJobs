import Link from "next/link";
import {
  BadgeCheck,
  Briefcase,
  CalendarClock,
  Clock,
  ExternalLink,
  GraduationCap,
  Laptop,
  MapPin,
  ShieldAlert,
  TrendingUp,
  Users,
  Wallet,
} from "lucide-react";
import { LABELS, isOfficialKind, type JobDetail, type JobListItem } from "@easyjobs/contract";
import { CompanyLogo } from "@/components/company/company-logo";
import { TimeAgo } from "@/components/time-ago";
import { Badge } from "@/components/ui/badge";
import { formatBatches, formatDate, formatExperience, formatSalary, summarizeLocations } from "@/lib/format";
import { HIDDEN_TAGS, tagLabel } from "@/lib/labels";
import { cn } from "@/lib/cn";

export function JobTitleBlock({
  job,
  as: Heading = "h1",
  size = "lg",
}: {
  job: JobListItem;
  as?: "h1" | "h2";
  size?: "lg" | "md";
}): React.JSX.Element {
  return (
    <div className="flex items-start gap-4">
      <CompanyLogo company={job.company} size={size === "lg" ? 64 : 48} priority />
      <div className={cn("min-w-0 flex-1", size === "md" && "pr-8")}>
        <Link
          href={`/companies/${job.company.slug}`}
          prefetch={false}
          className="block max-w-full truncate text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          {job.company.name}
        </Link>
        <Heading
          className={cn(
            "mt-1 font-semibold leading-[1.15] tracking-[-0.03em] [overflow-wrap:anywhere]",
            size === "lg" ? "text-[28px] sm:text-[34px]" : "text-[20px]",
          )}
        >
          {job.title}
        </Heading>
        <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
          <span
            className="inline-flex min-w-0 items-center gap-1.5"
            title={job.locations.length > 2 ? job.locations.join(", ") : undefined}
          >
            <MapPin className="size-3.5 shrink-0" />
            <span className="truncate">
              {job.locations.length > 0 ? job.locations.length > 2 ? summarizeLocations(job.locations) : job.locations.join(" · ") : job.isRemote ? "Remote" : "Location not specified"}
            </span>
          </span>
          {job.isOfficial && (
            <span className="inline-flex items-center gap-1 font-medium text-brand-text">
              <BadgeCheck className="size-3.5" /> Official listing
            </span>
          )}
        </p>
      </div>
    </div>
  );
}

interface Fact {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: React.ReactNode;
  mono?: boolean;
  /** Long values (10+ locations, long degree lists) get both columns instead of a cramped half-row. */
  wide?: boolean;
}

export function JobFacts({ job, columns = 3 }: { job: JobListItem & Partial<JobDetail>; columns?: 2 | 3 }): React.JSX.Element {
  const salary = formatSalary(job.salary);
  const manyLocations = job.locations.length > 2;
  const locationText = job.locations.length > 0 ? summarizeLocations(job.locations, 3) : job.isRemote ? "Remote" : "—";
  const facts: Fact[] = [
    { icon: TrendingUp, label: "Experience", value: formatExperience(job.experienceMin, job.experienceMax, job.experienceLevel) },
    {
      icon: Wallet,
      label: job.jobType === "internship" ? "Stipend" : "Salary",
      value: salary ?? <span className="text-subtle-foreground">Not disclosed</span>,
      mono: Boolean(salary),
    },
    {
      icon: MapPin,
      label: "Location",
      value: <span title={job.locations.length > 3 ? job.locations.join(", ") : undefined}>{locationText}</span>,
      wide: manyLocations,
    },
    { icon: Laptop, label: "Work mode", value: job.workMode ? LABELS.workMode[job.workMode] : job.isRemote ? "Remote" : "—" },
    { icon: Briefcase, label: "Job type", value: LABELS.jobType[job.jobType] },
    { icon: Users, label: "Batch", value: job.batches.length > 0 ? formatBatches(job.batches).replace(/ batch$/, "") : "Any" },
    {
      icon: GraduationCap,
      label: "Degrees",
      value: job.degrees && job.degrees.length > 0 ? job.degrees.join(", ") : "Any",
      wide: Boolean(job.degrees && job.degrees.length > 3),
    },
    {
      icon: Clock,
      label: "Posted",
      value: (
        <span>
          <span className="whitespace-nowrap">{formatDate(job.postedAt)}</span> ·{" "}
          <TimeAgo iso={job.postedAt} className="whitespace-nowrap text-muted-foreground" />
        </span>
      ),
    },
    {
      icon: CalendarClock,
      label: "Apply by",
      value: job.validThrough ? formatDate(job.validThrough) : <span className="text-subtle-foreground">Open until filled</span>,
    },
  ];
  return (
    <dl
      className={cn(
        "grid overflow-hidden rounded-xl border border-border bg-border",
        "gap-px [&>div]:bg-card",
        columns === 3
          ? "grid-cols-2 sm:grid-cols-3 max-sm:[&>div:last-child:nth-child(odd)]:col-span-2"
          : "grid-cols-2 [&>div:last-child:nth-child(odd)]:col-span-2",
      )}
    >
      {facts.map((f) => (
        <div key={f.label} className={cn("min-w-0 px-4 py-3", f.wide && "col-span-2")}>
          <dt className="flex items-center gap-1.5 text-[12.5px] text-subtle-foreground">
            <f.icon className="size-3.5 shrink-0" />
            {f.label}
          </dt>
          <dd
            className={cn(
              "mt-1 text-[13px] font-medium leading-snug [overflow-wrap:anywhere]",
              f.mono && "font-mono tabular",
            )}
          >
            {f.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function JobDescription({ html, summary }: { html: string | null | undefined; summary?: string | null }): React.JSX.Element {
  if (!html) {
    return (
      <div className="prose-job">
        <p>{summary ?? "The full description is available on the original posting."}</p>
      </div>
    );
  }
  return <div className="prose-job" dangerouslySetInnerHTML={{ __html: html }} />;
}

export function JobSkills({ job }: { job: JobListItem }): React.JSX.Element | null {
  const tags = job.tags.filter((t) => !HIDDEN_TAGS.has(t));
  if (job.skills.length === 0 && tags.length === 0) return null;
  return (
    <div className="flex flex-wrap gap-1.5">
      {tags.map((t) => (
        <Badge key={`t-${t}`} variant="brand">
          {tagLabel(t)}
        </Badge>
      ))}
      {job.skills.map((s) => (
        <Badge key={s} variant="outline">
          {s}
        </Badge>
      ))}
    </div>
  );
}

export function JobSources({ job }: { job: JobListItem }): React.JSX.Element {
  return (
    <ul className="grid gap-2">
      {job.sources.map((s) => {
        const official = isOfficialKind(s.kind);
        return (
          <li key={`${s.id}-${s.url}`}>
            <a
              href={s.url}
              target="_blank"
              // Some sources' terms require a followed link back (contract 1.1 SourceTerms.followLinkRequired).
              rel={s.terms?.followLinkRequired ? "noopener noreferrer" : "noopener noreferrer nofollow"}
              className="group flex items-center gap-3 rounded-xl border border-border px-3.5 py-2.5 text-sm transition-colors hover:border-border-strong hover:bg-surface"
            >
              <span
                className={cn(
                  "grid size-7 place-items-center rounded-lg",
                  official ? "bg-brand-soft text-brand-text" : "bg-muted text-muted-foreground",
                )}
              >
                {official ? <BadgeCheck className="size-4" /> : <ExternalLink className="size-3.5" />}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate font-medium">{s.name}</span>
                <span className="block text-xs text-subtle-foreground">{s.attribution ?? LABELS.sourceKind[s.kind]}</span>
              </span>
              <ExternalLink className="size-3.5 text-subtle-foreground transition-colors group-hover:text-foreground" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}

export function ClosedBanner({ job }: { job: Partial<JobDetail> }): React.JSX.Element | null {
  if (job.status !== "closed") return null;
  return (
    <div
      role="status"
      className="flex items-start gap-3 rounded-xl border border-amber-500/35 bg-amber-500/10 px-4 py-3.5 text-sm text-amber-900 dark:text-amber-100"
    >
      <CalendarClock className="mt-0.5 size-4 shrink-0 text-amber-600 dark:text-amber-400" />
      <p className="min-w-0 leading-relaxed">
        <strong className="font-semibold">This job is closed.</strong> It was last seen{" "}
        {job.lastSeenAt ? formatDate(job.lastSeenAt) : "recently"}. You can still view the original posting, or browse the
        similar open roles below.
      </p>
    </div>
  );
}

/** Scam-guard callout for postings the normaliser flagged as `suspicious` (the tag itself stays hidden). */
export function SuspiciousBanner({ job }: { job: Pick<JobListItem, "tags"> }): React.JSX.Element | null {
  if (!job.tags.includes("suspicious")) return null;
  return (
    <div
      role="note"
      className="flex items-start gap-3 rounded-xl border border-amber-500/35 bg-amber-500/10 px-4 py-3.5 text-sm text-amber-950 dark:text-amber-100"
    >
      <ShieldAlert className="mt-0.5 size-[18px] shrink-0 text-amber-600 dark:text-amber-400" />
      <div className="min-w-0">
        <p className="font-semibold">This posting looks unusual — please be careful.</p>
        <p className="mt-1 leading-relaxed text-amber-900/90 dark:text-amber-100/85">
          It matched patterns common in recruitment scams. Legitimate employers never ask you to:
        </p>
        <ul className="mt-2 grid gap-1 text-[13px] leading-snug text-amber-900/90 dark:text-amber-100/85 sm:grid-cols-3">
          <li className="flex items-start gap-1.5"><span aria-hidden="true">·</span><span>Pay a fee, deposit or &ldquo;registration&rdquo; charge</span></li>
          <li className="flex items-start gap-1.5"><span aria-hidden="true">·</span><span>Buy equipment or share OTPs / bank details</span></li>
          <li className="flex items-start gap-1.5"><span aria-hidden="true">·</span><span>Accept an offer without a real interview</span></li>
        </ul>
        <p className="mt-2 text-[12.5px] text-amber-900/80 dark:text-amber-100/75">
          Verify the opening on the company&apos;s official careers page before sharing anything.
        </p>
      </div>
    </div>
  );
}
