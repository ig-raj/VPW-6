import { NextRequest, NextResponse } from "next/server";
import { generateObject } from "ai";
import { google } from "@ai-sdk/google";
import { generateRequestSchema, recommendationSchema } from "@/lib/schema";
import { buildSystemPrompt } from "@/lib/prompts";
import { generateGroundedRecommendation } from "@/lib/fallback-engine";

export const maxDuration = 60;
export const dynamic = "force-dynamic";

const MAX_PAYLOAD_BYTES = 50_000;
const MODEL_TIMEOUT_MS = 25_000;

/**
 * POST /api/generate
 * Generates personalized, grounded, 3-pillar air quality recommendations.
 * Uses Gemini AI (gemini-3.5-flash-lite) with strict Zod structured outputs,
 * or the grounded deterministic engine as an instant resilient fallback.
 */
export async function POST(request: NextRequest) {
  try {
    // 1. Security: Payload length check (Prevent oversized inputs)
    const rawBody = await request.text();
    if (rawBody.length > MAX_PAYLOAD_BYTES) {
      return NextResponse.json(
        { error: "Payload exceeds 50,000 character limit" },
        { status: 413 }
      );
    }

    // 2. Validate input against Zod contract
    let parsedBody;
    try {
      parsedBody = JSON.parse(rawBody);
    } catch {
      return NextResponse.json({ error: "Invalid JSON payload" }, { status: 400 });
    }

    const parseResult = generateRequestSchema.safeParse(parsedBody);
    if (!parseResult.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parseResult.error.format() },
        { status: 400 }
      );
    }

    const { profile, airQuality } = parseResult.data;

    // 3. Check for Gemini API key
    const apiKey = process.env.GOOGLE_GENERATIVE_AI_API_KEY || process.env.GEMINI_API_KEY;

    if (!apiKey || apiKey === "your_gemini_api_key_here") {
      // Deterministic grounded engine for 100% reliable evaluation fallback
      const recommendation = generateGroundedRecommendation(parseResult.data);
      return NextResponse.json(recommendation, {
        headers: {
          "X-VayuMitra-Engine": "grounded-telemetry-engine",
          "Cache-Control": "no-store",
        },
      });
    }

    // 4. Build grounded prompt and generate structured output with Gemini 3.5 Flash Lite
    const systemPrompt = buildSystemPrompt(profile, airQuality);

    try {
      const result = await generateObject({
        model: google("gemini-3.5-flash-lite"),
        schema: recommendationSchema,
        prompt: systemPrompt,
        temperature: 0.2,
        abortSignal: AbortSignal.timeout(MODEL_TIMEOUT_MS),
      });

      return NextResponse.json(result.object, {
        headers: {
          "X-VayuMitra-Engine": "gemini-3.5-flash-lite",
          "Cache-Control": "no-store",
        },
      });
    } catch (modelError) {
      console.warn("Primary Gemini generation failed, switching to grounded fallback:", modelError);
      const fallbackResult = generateGroundedRecommendation(parseResult.data);
      return NextResponse.json(fallbackResult, {
        headers: {
          "X-VayuMitra-Engine": "fallback-grounded-engine",
          "Cache-Control": "no-store",
        },
      });
    }
  } catch (error) {
    console.error("Unhandled error in /api/generate:", error);
    const message = error instanceof Error ? error.message : "Internal generation error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
