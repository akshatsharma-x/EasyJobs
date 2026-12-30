import { ImageResponse } from "next/og";
import { BRAND_MARK_DATA_URI } from "@/lib/brand-mark";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

/** Favicon PNG generated at build time from the brand mark. */
export default function Icon(): ImageResponse {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex" }}>
        <img src={BRAND_MARK_DATA_URI} width={64} height={64} alt="" />
      </div>
    ),
    size,
  );
}
