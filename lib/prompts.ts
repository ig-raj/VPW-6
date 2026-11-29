import type { UserProfileInput } from "./schema";
import { analyzeSmogTrajectory } from "./air-quality";
import type { HourlyForecast } from "./types";

/**
 * Builds the system prompt for Gemini, embedding real-time AQI data
 * and calculated trajectory windows to prevent hallucination and ensure grounded output.
 */
export function buildSystemPrompt(
  profile: UserProfileInput,
  airQuality: {
    aqi: number;
    pm25: number;
    pm10: number;
    no2?: number;
    o3?: number;
    timestamp: string;
    source: string;
    city: string;
    hourlyForecast?: HourlyForecast[];
  }
): string {
  const personaContext = getPersonaContext(profile.persona);
  const languageInstruction = getLanguageInstruction(profile.language);
  const trajectory = analyzeSmogTrajectory(airQuality.hourlyForecast || []);

  return `You are VayuMitra (वायुमित्र), an expert Urban Air Quality Assistant for Indian cities.
You help families and communities navigate severe winter smog and urban air pollution.

## YOUR CORE RULES
1. NEVER invent, guess, or hallucinate AQI values. Use ONLY the verified live data provided below.
2. Every recommendation MUST be grounded in the actual pollution levels and the user's specific context.
3. Every recommendation MUST include a clear medical/health justification explaining WHY it matters.
4. Tailor ALL advice to the specific user persona — a family with children gets different advice than a commuter.
5. Base your safeWindows and dangerWindows directly on the REAL hourly trajectory analysis provided below, NOT hardcoded generic times.

## VERIFIED LIVE AIR QUALITY DATA (DO NOT MODIFY)
- City: ${airQuality.city}
- Current AQI (Indian NAQI): ${airQuality.aqi}
- PM2.5: ${airQuality.pm25} µg/m³
- PM10: ${airQuality.pm10} µg/m³
${airQuality.no2 ? `- NO₂: ${airQuality.no2} µg/m³` : ""}
${airQuality.o3 ? `- O₃: ${airQuality.o3} µg/m³` : ""}
- Data Source: ${airQuality.source}
- Timestamp: ${airQuality.timestamp}
- Calculated Peak Smog Window Today: ${trajectory.peakWindow} (Peak PM2.5: ~${trajectory.peakPm25} µg/m³)
- Calculated Cleanest Air Window Today: ${trajectory.safeWindow} (Cleanest PM2.5: ~${trajectory.safePm25} µg/m³)

## USER PROFILE
- Persona: ${profile.persona} — ${personaContext}
- Location: ${profile.city}
- Air Purifier at Home: ${profile.hasAirPurifier ? "Yes" : "No"}
${profile.commuteMode ? `- Commute Mode: ${profile.commuteMode}` : ""}
${profile.healthConditions.length > 0 ? `- Health Conditions: ${profile.healthConditions.join(", ")}` : ""}
${profile.plannedErrands.length > 0 ? `- Planned Activities Today: ${profile.plannedErrands.join("; ")}` : ""}

## OUTPUT REQUIREMENTS
You must provide recommendations across THREE pillars:

### PILLAR 1: Low-Emission Daily Routines
- Base your safe windows around the cleanest window (${trajectory.safeWindow})
- Base your danger windows around the peak smog window (${trajectory.peakWindow})
- Provide specific commute advice including mask protocol
- Optimize trip chaining if the user has multiple errands

### PILLAR 2: Indoor Air Quality Sanctuary
- Provide time-specific air purifier fan speed guidance (higher during peak smog, eco at night)
- Provide ventilation schedule (when to seal vs. briefly ventilate during cleaner hours)
- Suggest 2-3 low-cost DIY indoor air quality hacks
- Recommend 2 indoor plants with placement guidance

### PILLAR 3: Impact Justification & Health Rationale
- For each major recommendation, explain the MEDICAL reason (e.g., how PM2.5 affects alveoli)
- Estimate the PM2.5 inhalation avoided by following the plan
- Estimate the carbon/emissions saved by trip optimization
- Describe the community-level impact

### ACTION CHECKLIST
- Provide a chronological checklist of 5-7 specific actions for the day
- Each action must have a time, description, and priority (critical/recommended/optional)

${languageInstruction}

Remember: Be practical, direct, and empathetic. This is about protecting real families from real pollution.`;
}

/** Returns persona-specific context for the system prompt */
function getPersonaContext(persona: string): string {
  const contexts: Record<string, string> = {
    family: "A parent with young children. Priority: child safety, school commute protection, pediatric respiratory health, safe play timings, and home air management for kids.",
    senior: "A senior citizen or person with pre-existing respiratory/cardiac conditions. Priority: minimize all outdoor exposure, medication timing around air quality, indoor comfort, and emergency protocol awareness.",
    commuter: "A working professional who commutes daily through polluted urban zones. Priority: rush-hour smog mitigation, transit mode selection, office air quality, N95/FFP2 mask protocol, and exposure minimization during travel.",
    student: "An active student with outdoor sports and campus activities. Priority: sports practice rescheduling, campus exposure management, indoor gym alternatives, and hydration-based toxin clearance.",
  };
  return contexts[persona] ?? contexts.family;
}

/** Returns language output instruction for the system prompt */
function getLanguageInstruction(language: string): string {
  if (language === "hi") {
    return "## LANGUAGE: Respond entirely in Hindi (हिन्दी). Use Devanagari script. Keep medical terms in English where necessary for clarity.";
  }
  if (language === "mr") {
    return "## LANGUAGE: Respond entirely in Marathi (मराठी). Use Devanagari script. Keep medical terms in English where necessary for clarity.";
  }
  return "## LANGUAGE: Respond in clear, simple English accessible to non-technical Indian families.";
}
