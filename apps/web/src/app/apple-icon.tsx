import { ImageResponse } from "next/og";
import { BRAND_MARK_DATA_URI } from "@/lib/brand-mark";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** iOS home-screen icon: full-bleed navy field with the eagle-lion mark centred. */
export default function AppleIcon(): ImageResponse {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#122f4d" }}>
        <img src={BRAND_MARK_DATA_URI} width={156} height={156} alt="" />
      </div>
    ),
    size,
  );
}
