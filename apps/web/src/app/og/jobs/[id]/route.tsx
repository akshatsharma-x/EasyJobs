import { ImageResponse } from "next/og";
import { api } from "@/lib/api";
import { formatExperience, formatLocations, formatSalary } from "@/lib/format";

export const revalidate = 3600;

const clamp = (text: string, max: number): string => (text.length > max ? `${text.slice(0, max - 1).trimEnd()}…` : text);

/** 1200×630 Open Graph card for a job (next/og): cobalt field, crisp title, up to three fact chips. */
export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }): Promise<Response> {
  const { id } = await params;
  let job = null;
  try {
    job = await api.getJob(decodeURIComponent(id));
  } catch {
    job = null;
  }
  const title = job ? job.title : "Job not found";
  const company = job?.company.name ?? "EasyJobs";
  const facts = job
    ? [
        formatLocations(job.locations, job.isRemote),
        formatExperience(job.experienceMin, job.experienceMax, job.experienceLevel),
        (formatSalary(job.salary) ?? "").replace("₹", "INR "),
      ].filter(Boolean)
    : [];
  const initial = company.charAt(0).toUpperCase();
  const titleSafe = clamp(title, 110);
  const titleSize = titleSafe.length <= 42 ? 68 : titleSafe.length <= 72 ? 58 : 48;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          overflow: "hidden",
          background: "linear-gradient(135deg, #2b5cff 0%, #1f4ef0 52%, #173bc4 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ position: "absolute", right: -160, top: -200, width: 560, height: 560, borderRadius: "50%", background: "rgba(255,255,255,0.09)", display: "flex" }} />
        <div style={{ position: "absolute", left: -150, bottom: -260, width: 500, height: 500, borderRadius: "50%", background: "rgba(8,20,80,0.28)", display: "flex" }} />

        <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 68 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{ width: 46, height: 46, borderRadius: 13, background: "#ffffff", display: "flex", flexDirection: "column", justifyContent: "center", gap: 4, paddingLeft: 12 }}>
                <div style={{ height: 5, width: 23, borderRadius: 3, background: "#2b5cff" }} />
                <div style={{ height: 5, width: 16, borderRadius: 3, background: "rgba(43,92,255,.72)" }} />
                <div style={{ height: 5, width: 10, borderRadius: 3, background: "rgba(43,92,255,.5)" }} />
              </div>
              <div style={{ fontSize: 31, fontWeight: 700, letterSpacing: -1 }}>EasyJobs</div>
            </div>
            {job?.isOfficial && (
              <div style={{ fontSize: 23, padding: "9px 20px", borderRadius: 999, background: "rgba(255,255,255,0.16)", border: "1px solid rgba(255,255,255,0.26)" }}>
                Official listing
              </div>
            )}
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <div
                style={{
                  width: 60,
                  height: 60,
                  borderRadius: 16,
                  background: "rgba(255,255,255,0.14)",
                  border: "1px solid rgba(255,255,255,0.26)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 29,
                  fontWeight: 700,
                }}
              >
                {initial}
              </div>
              <div style={{ display: "flex", fontSize: 33, color: "rgba(255,255,255,0.86)" }}>{clamp(company, 46)}</div>
            </div>
            <div
              style={{
                display: "flex",
                fontSize: titleSize,
                fontWeight: 700,
                letterSpacing: -2.5,
                lineHeight: 1.06,
                maxWidth: 1040,
                maxHeight: Math.round(titleSize * 1.06 * 2) + 4,
                overflow: "hidden",
              }}
            >
              {titleSafe}
            </div>
            {facts.length > 0 && (
              <div style={{ display: "flex", gap: 12, marginTop: 4 }}>
                {facts.map((f) => (
                  <div
                    key={f}
                    style={{
                      fontSize: 25,
                      padding: "10px 20px",
                      borderRadius: 14,
                      background: "rgba(255,255,255,0.12)",
                      border: "1px solid rgba(255,255,255,0.2)",
                    }}
                  >
                    {clamp(f, 34)}
                  </div>
                ))}
              </div>
            )}
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 23, color: "rgba(255,255,255,0.78)" }}>
            <span>Every internship and job. The minute it&apos;s posted.</span>
            <span>easyjobs · apply on the original posting</span>
          </div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
