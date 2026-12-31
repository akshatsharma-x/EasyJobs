import Image from "next/image";
import type { JobListItem } from "@easyjobs/contract";
import { CompanyLogo } from "@/components/company/company-logo";
import { LiveDot } from "@/components/live-dot";
import { formatLocations } from "@/lib/format";

/**
 * Hero visual: a working professional woman and man in office attire as two overlapping photo cards, with a
 * floating "just posted" role from the live feed. The job card is decorative (that role is linked in the feed below).
 */
export function HeroPeople({ job }: { job?: JobListItem }): React.JSX.Element {
  return (
    <div className="relative mx-auto aspect-[10/9] w-full max-w-[520px] lg:max-w-none">
      <div
        aria-hidden="true"
        className="absolute inset-x-8 bottom-4 top-8 rounded-[44px] bg-gradient-to-br from-brand/20 via-[#7c5cff]/10 to-[#0ea5e9]/20 blur-2xl"
      />

      <figure className="absolute right-0 top-0 aspect-[4/5] w-[60%] rotate-[1.5deg] overflow-hidden rounded-[26px] border border-border/80 bg-muted shadow-[0_28px_60px_-30px_rgba(15,23,42,0.45)] sm:rounded-[32px]">
        <Image
          src="/images/hero-professional-man.jpg"
          alt="A professional man in a white shirt taking a call at his desk"
          fill
          loading="eager"
          sizes="(min-width: 1024px) 340px, 60vw"
          className="object-cover object-[64%_28%]"
        />
      </figure>

      <figure className="absolute bottom-0 left-0 aspect-[4/5] w-[57%] -rotate-[2deg] overflow-hidden rounded-[26px] border-4 border-background bg-muted shadow-[0_34px_70px_-28px_rgba(15,23,42,0.5)] sm:rounded-[32px]">
        <Image
          src="/images/hero-professional-woman.jpg"
          alt="A professional woman in a white blazer working on a laptop in an office"
          fill
          preload
          sizes="(min-width: 1024px) 320px, 57vw"
          className="object-cover object-[62%_30%]"
        />
      </figure>

      {job && (
        <div
          aria-hidden="true"
          className="hero-float absolute -bottom-1 right-0 z-10 w-[60%] max-w-[250px] rounded-2xl border border-border/80 bg-card/90 p-3 shadow-[0_22px_48px_-24px_hsl(var(--shadow-color)/0.45)] backdrop-blur-md [--fl:-2s] [--in:320ms] sm:-bottom-2 sm:right-2"
        >
          <div className="flex items-center gap-2.5">
            <CompanyLogo company={job.company} size={36} defer />
            <span className="min-w-0 flex-1">
              <span className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-live-foreground">
                <LiveDot className="size-1.5" /> Just posted
              </span>
              <span className="mt-0.5 block truncate text-[13px] font-semibold tracking-[-0.01em]">{job.title}</span>
              <span className="block truncate text-[11.5px] text-muted-foreground">
                {job.company.name} · {formatLocations(job.locations, job.isRemote)}
              </span>
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
