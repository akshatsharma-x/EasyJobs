import { ImageResponse } from "next/og";

/**
 * PWA icons referenced by manifest.ts. Generated from the brand mark so there are no binary assets to keep in sync.
 * - icon-192 / icon-512: rounded square (purpose "any")
 * - icon-maskable-512: full-bleed square; the mark sits inside the 80 % safe zone for Android adaptive masks
 */
const SPECS: Record<string, { size: number; radius: number }> = {
  "icon-192": { size: 192, radius: 44 },
  "icon-512": { size: 512, radius: 116 },
  "icon-maskable-512": { size: 512, radius: 0 },
};

export function generateStaticParams(): { spec: string }[] {
  return Object.keys(SPECS).map((spec) => ({ spec }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ spec: string }> }): Promise<Response> {
  const { spec } = await params;
  const cfg = SPECS[spec];
  if (!cfg) return new Response("Not found", { status: 404 });
  const k = cfg.size / 24;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 1.6 * k,
          paddingLeft: 6 * k,
          background: "#2b5cff",
          borderRadius: cfg.radius,
        }}
      >
        <div style={{ width: 12 * k, height: 2.6 * k, borderRadius: 1.3 * k, background: "#fff" }} />
        <div style={{ width: 8.5 * k, height: 2.6 * k, borderRadius: 1.3 * k, background: "rgba(255,255,255,.78)" }} />
        <div style={{ width: 5.2 * k, height: 2.6 * k, borderRadius: 1.3 * k, background: "rgba(255,255,255,.55)" }} />
      </div>
    ),
    {
      width: cfg.size,
      height: cfg.size,
      headers: { "Cache-Control": "public, max-age=31536000, immutable" },
    },
  );
}
