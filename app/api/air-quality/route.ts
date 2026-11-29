import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { fetchAirQuality } from "@/lib/air-quality";

export const dynamic = "force-dynamic";

const cityQuerySchema = z
  .string()
  .trim()
  .min(1, "City parameter is required")
  .max(50, "City parameter too long")
  .regex(/^[a-zA-Z\s-]+$/, "City name contains invalid characters");

/**
 * GET /api/air-quality?city=Delhi
 * Returns verified real-time air quality telemetry from Open-Meteo (CPCB-aligned).
 */
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const rawCity = searchParams.get("city") ?? "Delhi";

    const parsed = cityQuerySchema.safeParse(rawCity);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid city parameter" },
        { status: 400 }
      );
    }

    const data = await fetchAirQuality(parsed.data);

    return NextResponse.json(data, {
      status: 200,
      headers: {
        "Cache-Control": "public, s-maxage=300, stale-while-revalidate=60",
      },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to fetch air quality data";
    const status = message.includes("not found") ? 400 : 500;
    return NextResponse.json({ error: message }, { status });
  }
}
