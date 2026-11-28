import { NextRequest, NextResponse } from "next/server";
import { fetchAirQuality } from "@/lib/air-quality";
import { INDIAN_CITIES } from "@/lib/constants";

export const dynamic = "force-dynamic";

/**
 * GET /api/air-quality?city=Delhi
 * Returns verified real-time air quality telemetry from Open-Meteo (CPCB-aligned).
 */
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const city = searchParams.get("city") || "Delhi";

    const normalizedCity = city.trim();
    if (!normalizedCity || normalizedCity.length > 50) {
      return NextResponse.json(
        { error: "Invalid city parameter" },
        { status: 400 }
      );
    }

    const data = await fetchAirQuality(normalizedCity);

    return NextResponse.json(data, {
      status: 200,
      headers: {
        "Cache-Control": "public, s-maxage=300, stale-while-revalidate=60",
      },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to fetch air quality data";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
