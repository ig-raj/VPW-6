import { test } from "node:test";
import assert from "node:assert/strict";
import { analyzeSmogTrajectory } from "../lib/air-quality";
import { generateGroundedRecommendation } from "../lib/fallback-engine";
import type { HourlyForecast } from "../lib/types";

test("analyzeSmogTrajectory identifies real peak and cleanest hours from hourly data", () => {
  const mockForecast: HourlyForecast[] = Array.from({ length: 24 }, (_, i) => {
    // Simulate winter diurnal curve: peak at night (22:00, 250 µg), cleanest midday (14:00, 45 µg)
    const pm25 = i === 22 ? 250 : i === 14 ? 45 : 100;
    return {
      time: `2026-11-29T${i.toString().padStart(2, "0")}:00`,
      pm25,
      pm10: pm25 * 1.5,
      aqi: pm25 > 150 ? 350 : 90,
    };
  });

  const analysis = analyzeSmogTrajectory(mockForecast);
  assert.equal(analysis.peakHour, 22, `Expected peak at hour 22, got ${analysis.peakHour}`);
  assert.equal(analysis.safeHour, 14, `Expected safest at hour 14, got ${analysis.safeHour}`);
  assert.ok(analysis.peakWindow.includes("10:00 PM") || analysis.peakWindow.includes("22:00"));
  assert.ok(analysis.safeWindow.includes("02:00 PM") || analysis.safeWindow.includes("14:00"));
});

test("generateGroundedRecommendation supports all 4 personas in Hindi and Marathi", () => {
  const personas = ["family", "senior", "commuter", "student"] as const;
  const languages = ["en", "hi", "mr"] as const;

  for (const persona of personas) {
    for (const lang of languages) {
      const rec = generateGroundedRecommendation({
        profile: {
          persona,
          city: "Delhi",
          hasAirPurifier: true,
          commuteMode: "car",
          healthConditions: ["Asthma"],
          plannedErrands: ["Office meeting", "School run"],
          language: lang,
        },
        airQuality: {
          city: "Delhi",
          aqi: 240,
          pm25: 110,
          pm10: 160,
          source: "CPCB Open-Meteo",
          timestamp: "2026-11-29T12:00",
        },
      });

      assert.ok(rec.overallSummary.length > 20, `Summary too short for ${persona} in ${lang}`);
      assert.ok(rec.dailyRoutines.safeWindows.length > 0, "Missing safe windows");
      assert.ok(rec.dailyRoutines.dangerWindows.length > 0, "Missing danger windows");
      assert.ok(rec.indoorGuidance.purifierSettings.morning, "Missing purifier settings");
      assert.ok(rec.actionChecklist.length >= 3, "Checklist should have at least 3 items");
    }
  }
});
