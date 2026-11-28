import { test } from "node:test";
import assert from "node:assert/strict";
import { userProfileSchema, generateRequestSchema, recommendationSchema } from "../lib/schema";

test("userProfileSchema validates a valid family profile", () => {
  const valid = {
    persona: "family",
    city: "Delhi",
    hasAirPurifier: true,
    commuteMode: "car",
    healthConditions: ["Asthma"],
    plannedErrands: ["School drop at 8 AM", "Grocery at 5 PM"],
    language: "en",
  };

  const result = userProfileSchema.safeParse(valid);
  assert.equal(result.success, true);
});

test("userProfileSchema rejects invalid persona", () => {
  const invalid = {
    persona: "gamer",
    city: "Delhi",
    hasAirPurifier: true,
  };

  const result = userProfileSchema.safeParse(invalid);
  assert.equal(result.success, false);
});

test("generateRequestSchema rejects AQI outside valid boundaries", () => {
  const invalid = {
    profile: {
      persona: "senior",
      city: "Mumbai",
      hasAirPurifier: false,
    },
    airQuality: {
      aqi: -10, // Invalid negative
      pm25: 120,
      pm10: 200,
      timestamp: new Date().toISOString(),
      source: "CPCB",
      city: "Mumbai",
    },
  };

  const result = generateRequestSchema.safeParse(invalid);
  assert.equal(result.success, false);
});
