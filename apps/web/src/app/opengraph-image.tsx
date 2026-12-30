import { ImageResponse } from "next/og";
import { BRAND_MARK_DATA_URI } from "@/lib/brand-mark";

export const alt = "EasyJobs — Every internship and job. The minute it's posted.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const CHIPS = ["1,500+ companies tracked", "Official career sites first", "New roles every few minutes"];

/** Site-wide Open Graph card: cobalt field, brand mark, soft rings, three promise chips. */
export default function OpengraphImage(): ImageResponse {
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
        }}
      >
        <div style={{ position: "absolute", right: -150, top: -180, width: 560, height: 560, borderRadius: "50%", background: "rgba(255,255,255,0.09)", display: "flex" }} />
        <div style={{ position: "absolute", right: 70, top: 30, width: 230, height: 230, borderRadius: "50%", border: "2px solid rgba(255,255,255,0.18)", display: "flex" }} />
        <div style={{ position: "absolute", left: -140, bottom: -240, width: 480, height: 480, borderRadius: "50%", background: "rgba(8,20,80,0.28)", display: "flex" }} />

        <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 76 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
              <div style={{ width: 76, height: 76, borderRadius: 20, background: "#fff7e3", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <img src={BRAND_MARK_DATA_URI} width={64} height={64} alt="" />
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                <div style={{ fontSize: 42, fontWeight: 700, letterSpacing: -1.5 }}>EasyJobs</div>
                <div style={{ fontSize: 14, fontWeight: 700, letterSpacing: 4, color: "#ffd56b" }}>SINCE 2026</div>
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 20px", borderRadius: 999, background: "rgba(255,255,255,0.14)", border: "1px solid rgba(255,255,255,0.22)", fontSize: 24 }}>
              <div style={{ width: 12, height: 12, borderRadius: 6, background: "#4ade80" }} />
              Live every few minutes
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <div style={{ fontSize: 88, fontWeight: 700, letterSpacing: -4, lineHeight: 1.04 }}>Every internship and job.</div>
            <div style={{ display: "flex", fontSize: 88, fontWeight: 700, letterSpacing: -4, lineHeight: 1.04 }}>
              <span>The&nbsp;</span>
              <span style={{ color: "#cfe0ff" }}>minute</span>
              <span>&nbsp;it&apos;s posted.</span>
            </div>
          </div>

          <div style={{ display: "flex", gap: 14 }}>
            {CHIPS.map((chip) => (
              <div key={chip} style={{ fontSize: 24, padding: "11px 22px", borderRadius: 14, background: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.2)" }}>
                {chip}
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
