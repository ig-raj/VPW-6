import { test } from "node:test";
import assert from "node:assert/strict";
import { generateGroundedRecommendation } from "../lib/fallback-engine";
import { recommendationSchema } from "../lib/schema";

test("generateGroundedRecommendation produces schema-compliant 3-pillar plan", () => {
  const mockInput = {
    profile: {
      persona: "family" as const,
      city: "Delhi",
      hasAirPurifier: true,
      commuteMode: "car",
      healthConditions: ["Asthma"],
      plannedErrands: ["School drop at 8 AM", "Grocery at 5 PM"],
      language: "en" as const,
    },
    airQuality: {
      aqi: 412,
      pm25: 340,
      pm10: 480,
      timestamp: new Date().toISOString(),
      source: "Open-Meteo CPCB Network",
      city: "Delhi",
    },
  };

  const plan = generateGroundedRecommendation(mockInput);

  // Validate that generated output strictly conforms to the Zod schema
  const parseResult = recommendationSchema.safeParse(plan);
  assert.equal(parseResult.success, true);

  // Verify all 3 pillars exist
  assert.ok(plan.dailyRoutines.safeWindows.length > 0, "Pillar 1 safe windows present");
  assert.ok(plan.indoorGuidance.lowCostHacks.length > 0, "Pillar 2 indoor hacks present");
  assert.ok(plan.impactMetrics.healthJustifications.length > 0, "Pillar 3 health justifications present");
  assert.ok(plan.actionChecklist.length >= 5, "Checklist has multiple chronological tasks");
});
