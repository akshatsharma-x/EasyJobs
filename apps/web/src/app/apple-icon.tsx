import { ImageResponse } from "next/og";
import { BRAND_MARK_DATA_URI } from "@/lib/brand-mark";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** iOS home-screen icon: cream field (iOS applies its own mask) with the griffin mark centred. */
export default function AppleIcon(): ImageResponse {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#fbf3e2" }}>
        <img src={BRAND_MARK_DATA_URI} width={162} height={162} alt="" />
      </div>
    ),
    size,
  );
}
