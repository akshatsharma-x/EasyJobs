import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** iOS home-screen icon: full-bleed cobalt (iOS applies its own mask) with the brand mark centred. */
export default function AppleIcon(): ImageResponse {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 12,
          paddingLeft: 45,
          background: "#2b5cff",
        }}
      >
        <div style={{ width: 90, height: 20, borderRadius: 10, background: "#fff" }} />
        <div style={{ width: 64, height: 20, borderRadius: 10, background: "rgba(255,255,255,.78)" }} />
        <div style={{ width: 39, height: 20, borderRadius: 10, background: "rgba(255,255,255,.55)" }} />
      </div>
    ),
    size,
  );
}
