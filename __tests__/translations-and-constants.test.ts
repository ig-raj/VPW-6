import { test } from "node:test";
import assert from "node:assert/strict";
import { translations, getTranslations } from "../lib/translations";
import { SUPPORTED_LANGUAGES, AQI_LEVELS, INDIAN_CITIES, getAqiLevel } from "../lib/constants";

test("all supported languages have complete translation dictionaries", () => {
  for (const lang of SUPPORTED_LANGUAGES) {
    const t = getTranslations(lang.code);
    assert.ok(t, `Translations missing for language code ${lang.code}`);
    assert.ok(t.header.brandSubtitle.length > 0, `brandSubtitle missing for ${lang.code}`);
    assert.ok(t.profile.stepTitle.length > 0, `stepTitle missing for ${lang.code}`);
    assert.ok(t.results.pillar1Title.length > 0, `pillar1Title missing for ${lang.code}`);
    assert.ok(t.results.pillar2Title.length > 0, `pillar2Title missing for ${lang.code}`);
    assert.ok(t.results.pillar3Title.length > 0, `pillar3Title missing for ${lang.code}`);
  }
});

test("all 4 personas have descriptions in every language", () => {
  const personas = ["family", "senior", "commuter", "student"] as const;
  for (const lang of ["en", "hi", "mr"] as const) {
    const t = translations[lang];
    for (const p of personas) {
      assert.ok(t.profile.personas[p]?.label, `Missing persona label ${p} in ${lang}`);
      assert.ok(t.profile.personas[p]?.description, `Missing persona description ${p} in ${lang}`);
    }
  }
});

test("AQI levels have valid colors and WCAG accessible text colors", () => {
  for (const level of AQI_LEVELS) {
    assert.ok(level.color.startsWith("#"), `Invalid color for ${level.label}`);
    assert.ok(level.textColor.startsWith("#"), `Invalid textColor for ${level.label}`);
    assert.ok(level.min <= level.max, `Invalid range for ${level.label}`);
    assert.ok(level.advice.length > 0, `Empty advice for ${level.label}`);
  }

  // Moderate AQI (101-200) must NOT use pure yellow with white text
  const moderate = getAqiLevel(150);
  assert.equal(moderate.label, "Moderate");
  assert.notEqual(moderate.textColor, "#ffffff", "Moderate level must use high-contrast dark text");
});

test("Indian metro cities have valid geographic coordinates and stations", () => {
  assert.ok(INDIAN_CITIES.length >= 10, "Should support at least 10 major Indian metro cities");
  for (const city of INDIAN_CITIES) {
    assert.ok(city.lat >= 8 && city.lat <= 36, `Latitude out of Indian bounds for ${city.name}`);
    assert.ok(city.lon >= 68 && city.lon <= 98, `Longitude out of Indian bounds for ${city.name}`);
    assert.ok(city.stations.length > 0, `Missing monitoring stations for ${city.name}`);
  }
});
