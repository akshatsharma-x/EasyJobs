import { ImageResponse } from "next/og";
import { BRAND_MARK_DATA_URI } from "@/lib/brand-mark";

export const alt = "EasyJobs — Every internship and job. The minute it's posted.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const CHIPS = ["1,500+ companies tracked", "Official career sites first", "New roles every few minutes"];
const GRID = [120, 240, 360, 480, 600, 720, 840, 960, 1080];
const INK = "#33200f";

/** Site-wide Open Graph card: cream graph-paper field, griffin mark, "Since 2026" lockup, three promise chips. */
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
          background: "linear-gradient(135deg, #fffaf0 0%, #fbf3e2 55%, #f6e9cf 100%)",
          color: INK,
        }}
      >
        {GRID.map((x) => (
          <div key={`v${x}`} style={{ position: "absolute", left: x, top: 0, width: 1, height: 630, background: "#c9b48c", opacity: 0.35, display: "flex" }} />
        ))}
        {GRID.slice(0, 5).map((y) => (
          <div key={`h${y}`} style={{ position: "absolute", left: 0, top: y, width: 1200, height: 1, background: "#c9b48c", opacity: 0.35, display: "flex" }} />
        ))}

        <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 76 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
              <img src={BRAND_MARK_DATA_URI} width={94} height={94} alt="" />
              <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                <div style={{ fontSize: 48, fontWeight: 800, letterSpacing: -1.5, lineHeight: 1 }}>EasyJobs</div>
                <div style={{ fontSize: 16, fontWeight: 700, letterSpacing: 6, color: "#9a621c" }}>SINCE 2026</div>
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 20px", borderRadius: 999, background: "rgba(255,255,255,0.7)", border: "1.5px solid #d8c39c", fontSize: 24, color: INK }}>
              <div style={{ width: 12, height: 12, borderRadius: 6, background: "#22a34a" }} />
              Live every few minutes
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <div style={{ fontSize: 86, fontWeight: 800, letterSpacing: -3.5, lineHeight: 1.04 }}>Every internship and job.</div>
            <div style={{ display: "flex", fontSize: 86, fontWeight: 800, letterSpacing: -3.5, lineHeight: 1.04 }}>
              <span>The&nbsp;</span>
              <span style={{ color: "#2b5cff" }}>minute</span>
              <span>&nbsp;it&apos;s posted.</span>
            </div>
          </div>

          <div style={{ display: "flex", gap: 14 }}>
            {CHIPS.map((chip) => (
              <div key={chip} style={{ fontSize: 24, padding: "11px 22px", borderRadius: 14, background: "rgba(255,255,255,0.72)", border: "1.5px solid #d8c39c", color: INK }}>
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
