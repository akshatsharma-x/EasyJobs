import { ImageResponse } from "next/og";
import { BRAND_MARK_DATA_URI } from "@/lib/brand-mark";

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
  const inner = cfg.radius === 0 ? Math.round(cfg.size * 0.74) : cfg.size;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: cfg.radius === 0 ? "#122f4d" : "transparent",
          borderRadius: cfg.radius,
        }}
      >
        <img src={BRAND_MARK_DATA_URI} width={inner} height={inner} alt="" />
      </div>
    ),
    {
      width: cfg.size,
      height: cfg.size,
      headers: { "Cache-Control": "public, max-age=31536000, immutable" },
    },
  );
}
