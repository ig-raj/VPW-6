export type PersonaId = "family" | "senior" | "commuter" | "student";
export type LanguageCode = "en" | "hi" | "mr";

/** Coordinates and monitoring station metadata for an Indian city */
export interface CityData {
  readonly name: string;
  readonly lat: number;
  readonly lon: number;
  readonly stations: readonly string[];
}

/** Real-time air quality telemetry from Open-Meteo / CPCB */
export interface AirQualityData {
  aqi: number;
  pm25: number;
  pm10: number;
  no2: number;
  o3: number;
  so2: number;
  co: number;
  timestamp: string;
  source: string;
  city: string;
  hourlyForecast: HourlyForecast[];
}

/** Single hourly air quality data point */
export interface HourlyForecast {
  time: string;
  pm25: number;
  pm10: number;
  aqi: number;
}

/** User profile for personalized recommendations */
export interface UserProfile {
  persona: PersonaId;
  city: string;
  hasAirPurifier: boolean;
  commuteMode: string;
  healthConditions: string[];
  plannedErrands: string[];
  language: LanguageCode;
}

/** Safe or danger time window recommendation */
export interface TimeWindow {
  timeRange: string;
  activity?: string;
  risk?: string;
  reason?: string;
  alternative?: string;
}

/** Structured indoor air quality hack */
export interface IndoorHack {
  hack: string;
  howTo: string;
  effectiveness: string;
}

/** Health justification for a specific recommendation */
export interface HealthJustification {
  action: string;
  medicalWhy: string;
  riskAvoided: string;
}

/** Single actionable checklist item */
export interface ChecklistItem {
  time: string;
  action: string;
  priority: "critical" | "recommended" | "optional";
}
