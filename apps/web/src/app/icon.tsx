import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

/** Favicon PNG generated at build time from the brand mark (same geometry as icon.svg). */
export default function Icon(): ImageResponse {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 4,
          paddingLeft: 16,
          background: "#2b5cff",
          borderRadius: 18,
        }}
      >
        <div style={{ width: 32, height: 7, borderRadius: 4, background: "#fff" }} />
        <div style={{ width: 23, height: 7, borderRadius: 4, background: "rgba(255,255,255,.78)" }} />
        <div style={{ width: 14, height: 7, borderRadius: 4, background: "rgba(255,255,255,.55)" }} />
      </div>
    ),
    size,
  );
}
