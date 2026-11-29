import { test } from "node:test";
import assert from "node:assert/strict";
import { generateRequestSchema, hourlyForecastSchema } from "../lib/schema";

test("generateRequestSchema accepts complete payload with all optional fields", () => {
  const validPayload = {
    profile: {
      persona: "commuter" as const,
      city: "Delhi",
      hasAirPurifier: true,
      commuteMode: "metro",
      healthConditions: ["Dust allergy"],
      plannedErrands: ["Office Sector 62", "Metro transfer"],
      language: "en" as const,
    },
    airQuality: {
      city: "Delhi",
      aqi: 220,
      pm25: 110,
      pm10: 170,
      no2: 45,
      o3: 60,
      source: "Open-Meteo",
      timestamp: "2026-11-30T10:00",
      hourlyForecast: [
        { time: "2026-11-30T10:00", pm25: 110, pm10: 170, aqi: 220 },
      ],
    },
  };

  const parsed = generateRequestSchema.safeParse(validPayload);
  assert.equal(parsed.success, true);
});

test("generateRequestSchema rejects empty city name", () => {
  const invalidPayload = {
    profile: {
      persona: "student" as const,
      city: "",
      hasAirPurifier: false,
      commuteMode: "walking",
      healthConditions: [],
      plannedErrands: [],
      language: "en" as const,
    },
    airQuality: {
      city: "Delhi",
      aqi: 50,
      pm25: 15,
      pm10: 30,
      source: "Open-Meteo",
      timestamp: "2026-11-30T10:00",
    },
  };

  const parsed = generateRequestSchema.safeParse(invalidPayload);
  assert.equal(parsed.success, false);
});

test("hourlyForecastSchema validates individual time points", () => {
  const validItem = { time: "2026-11-30T14:00", pm25: 42.5, pm10: 60.1, aqi: 105 };
  const parsed = hourlyForecastSchema.safeParse(validItem);
  assert.equal(parsed.success, true);
});
