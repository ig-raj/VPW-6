import { z } from "zod";

/** Validates user profile input from the client */
export const userProfileSchema = z.object({
  persona: z.enum(["family", "senior", "commuter", "student"]),
  city: z.string().min(2, "City name is required").max(100),
  hasAirPurifier: z.boolean(),
  commuteMode: z.string().max(50).default(""),
  healthConditions: z.array(z.string().max(50)).max(10).default([]),
  plannedErrands: z.array(z.string().max(200)).max(10).default([]),
  language: z.enum(["en", "hi", "mr"]).default("en"),
});

/** Hourly forecast item schema */
export const hourlyForecastSchema = z.object({
  time: z.string(),
  pm25: z.number(),
  pm10: z.number(),
  aqi: z.number(),
});

/** Validates the complete generation request payload */
export const generateRequestSchema = z.object({
  profile: userProfileSchema,
  airQuality: z.object({
    aqi: z.number().min(0).max(999),
    pm25: z.number().min(0).max(999),
    pm10: z.number().min(0).max(999),
    no2: z.number().min(0).optional(),
    o3: z.number().min(0).optional(),
    so2: z.number().min(0).optional(),
    co: z.number().min(0).optional(),
    timestamp: z.string(),
    source: z.string(),
    city: z.string(),
    hourlyForecast: z.array(hourlyForecastSchema).optional(),
  }),
});

/** Structured GenAI response schema — the 3-Pillar recommendation output */
export const recommendationSchema = z.object({
  overallRiskLevel: z.enum(["low", "moderate", "high", "severe", "hazardous"])
    .describe("Overall risk level based on current AQI and user vulnerability"),
  overallSummary: z.string()
    .describe("A personalized 2-3 sentence summary of today's air quality situation for this user"),

  dailyRoutines: z.object({
    safeWindows: z.array(z.object({
      timeRange: z.string().describe("Time window, e.g. '01:00 PM - 03:30 PM'"),
      activity: z.string().describe("What is safe to do during this window"),
      reason: z.string().describe("Why this window is safer"),
    })).describe("Time windows when outdoor activity is relatively safer"),
    dangerWindows: z.array(z.object({
      timeRange: z.string().describe("Time window, e.g. '06:00 AM - 09:30 AM'"),
      risk: z.string().describe("What risk is elevated during this period"),
      alternative: z.string().describe("What to do instead"),
    })).describe("Time windows when outdoor exposure is dangerous"),
    commuteAdvice: z.object({
      recommendation: z.string().describe("Primary commute recommendation for today"),
      maskProtocol: z.string().describe("Which mask to use and when"),
      alternativeRoutes: z.string().describe("Cleaner commute alternatives"),
    }),
    tripChaining: z.array(z.object({
      originalTrips: z.string().describe("The separate trips the user planned"),
      optimizedPlan: z.string().describe("How to combine them for lower exposure"),
      exposureReduction: z.string().describe("Estimated reduction, e.g. '45% less outdoor time'"),
    })).describe("Optimized trip combinations to reduce vehicular emissions and exposure"),
  }).describe("PILLAR 1: Low-emission daily routines and smog-aware scheduling"),

  indoorGuidance: z.object({
    purifierSettings: z.object({
      morning: z.string().describe("Purifier setting for morning hours"),
      afternoon: z.string().describe("Purifier setting for afternoon hours"),
      night: z.string().describe("Purifier setting for night hours"),
    }).describe("Optimal air purifier fan speed guidance by time of day"),
    ventilationSchedule: z.object({
      sealWindows: z.string().describe("When to keep windows sealed"),
      ventilateAt: z.string().describe("Best time for brief cross-ventilation"),
      duration: z.string().describe("How long to ventilate"),
    }),
    lowCostHacks: z.array(z.object({
      hack: z.string().describe("Name of the indoor air quality hack"),
      howTo: z.string().describe("Step-by-step implementation"),
      effectiveness: z.string().describe("How effective this hack is"),
    })).describe("DIY low-cost methods to reduce indoor pollution"),
    plantRecommendations: z.array(z.object({
      name: z.string().describe("Plant common name"),
      placement: z.string().describe("Where to place the plant"),
      benefit: z.string().describe("Air purification benefit"),
    })).describe("Indoor plants that help filter air pollutants"),
  }).describe("PILLAR 2: Indoor air quality sanctuary and purifier optimization"),

  impactMetrics: z.object({
    healthJustifications: z.array(z.object({
      action: z.string().describe("The recommended action"),
      medicalWhy: z.string().describe("The medical/health reason behind this recommendation"),
      riskAvoided: z.string().describe("What specific health risk is avoided"),
    })).describe("Medical justifications explaining WHY each recommendation matters"),
    estimatedPM25Avoided: z.string()
      .describe("Estimated PM2.5 inhalation avoided today, e.g. '~190 µg/day'"),
    carbonSaved: z.string()
      .describe("Estimated emissions saved by trip optimization, e.g. '1.6 kg CO2 & 12g soot'"),
    communityImpact: z.string()
      .describe("Broader community benefit of following these recommendations"),
  }).describe("PILLAR 3: Action justification with quantified health and environmental impact"),

  actionChecklist: z.array(z.object({
    time: z.string().describe("When to perform this action, e.g. '7:00 AM'"),
    action: z.string().describe("What to do"),
    priority: z.enum(["critical", "recommended", "optional"]),
  })).describe("Chronological actionable checklist for the day"),
});

export type UserProfileInput = z.infer<typeof userProfileSchema>;
export type GenerateRequest = z.infer<typeof generateRequestSchema>;
export type Recommendation = z.infer<typeof recommendationSchema>;
