import { test } from "node:test";
import assert from "node:assert/strict";
import { convertToIndianAQI, calculateSubIndex } from "../lib/air-quality";
import { getAqiLevel } from "../lib/constants";

test("convertToIndianAQI computes correct Good category for low particulate", () => {
  const aqi = convertToIndianAQI(15, 25);
  assert.ok(aqi <= 50, `Expected AQI <= 50, got ${aqi}`);
  const level = getAqiLevel(aqi);
  assert.equal(level.label, "Good");
});

test("convertToIndianAQI computes Severe for post-Diwali Delhi PM2.5 levels", () => {
  // PM2.5 at 320 µg/m³
  const aqi = convertToIndianAQI(320, 450);
  assert.ok(aqi >= 400, `Expected AQI >= 400 for severe smog, got ${aqi}`);
  const level = getAqiLevel(aqi);
  assert.equal(level.label, "Severe");
});

test("calculateSubIndex handles boundary values without throwing", () => {
  const subIndex = calculateSubIndex(30, [[0, 30, 0, 50], [31, 60, 51, 100]]);
  assert.equal(subIndex, 50);
});

test("calculateSubIndex handles fractional sensor readings between CPCB brackets", () => {
  const subIndex = calculateSubIndex(30.6, [[0, 30, 0, 50], [31, 60, 51, 100]]);
  assert.equal(subIndex, 51);
});
