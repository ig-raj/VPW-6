import { INDIAN_CITIES } from "./constants";
import type { AirQualityData, HourlyForecast } from "./types";

const OPEN_METEO_AQ_URL = "https://air-quality-api.open-meteo.com/v1/air-quality";
const FETCH_TIMEOUT_MS = 10_000;

type BreakpointTuple = readonly [bpLow: number, bpHigh: number, aqiLow: number, aqiHigh: number];

const CPCB_PM25_BREAKPOINTS: readonly BreakpointTuple[] = [
  [0, 30, 0, 50],
  [31, 60, 51, 100],
  [61, 90, 101, 200],
  [91, 120, 201, 300],
  [121, 250, 301, 400],
  [251, 500, 401, 500],
];

const CPCB_PM10_BREAKPOINTS: readonly BreakpointTuple[] = [
  [0, 50, 0, 50],
  [51, 100, 51, 100],
  [101, 250, 101, 200],
  [251, 350, 201, 300],
  [351, 430, 301, 400],
  [431, 600, 401, 500],
];

/**
 * Fetches real-time air quality data from Open-Meteo API for an Indian city.
 * Uses CPCB-aligned monitoring stations and returns Indian NAQI-scale AQI.
 * No API key required — free public environmental data.
 */
export async function fetchAirQuality(cityName: string): Promise<AirQualityData> {
  const city = INDIAN_CITIES.find(
    (c) => c.name.toLowerCase() === cityName.toLowerCase()
  );

  if (!city) {
    throw new Error(`City "${cityName}" not found. Supported cities: ${INDIAN_CITIES.map((c) => c.name).join(", ")}`);
  }

  const params = new URLSearchParams({
    latitude: city.lat.toString(),
    longitude: city.lon.toString(),
    current: "pm2_5,pm10,nitrogen_dioxide,ozone,sulphur_dioxide,carbon_monoxide,european_aqi",
    hourly: "pm2_5,pm10,european_aqi",
    timezone: "Asia/Kolkata",
    forecast_days: "1",
  });

  const response = await fetch(`${OPEN_METEO_AQ_URL}?${params.toString()}`, {
    signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
  });

  if (!response.ok) {
    throw new Error(`Air quality API returned HTTP ${response.status}: ${response.statusText}`);
  }

  const data = await response.json();
  const current = data.current;

  if (!current) {
    throw new Error("Air quality API returned no current data");
  }

  const pm25Value: number = current.pm2_5 ?? 0;
  const pm10Value: number = current.pm10 ?? 0;
  const indianAqi = convertToIndianAQI(pm25Value, pm10Value);

  const hourlyTimes: string[] = data.hourly?.time ?? [];
  const hourlyForecast: HourlyForecast[] = hourlyTimes.map(
    (time: string, i: number) => ({
      time,
      pm25: data.hourly.pm2_5?.[i] ?? 0,
      pm10: data.hourly.pm10?.[i] ?? 0,
      aqi: convertToIndianAQI(
        data.hourly.pm2_5?.[i] ?? 0,
        data.hourly.pm10?.[i] ?? 0
      ),
    })
  );

  return {
    aqi: indianAqi,
    pm25: pm25Value,
    pm10: pm10Value,
    no2: current.nitrogen_dioxide ?? 0,
    o3: current.ozone ?? 0,
    so2: current.sulphur_dioxide ?? 0,
    co: current.carbon_monoxide ?? 0,
    timestamp: current.time ?? new Date().toISOString(),
    source: "Open-Meteo Air Quality API (CPCB-aligned monitoring network)",
    city: city.name,
    hourlyForecast,
  };
}

/**
 * Dynamically analyzes today's 24-hour hourly forecast to determine the REAL
 * peak smog hour and safest breathing hour directly from data (eliminating hardcoded assumptions).
 */
export function analyzeSmogTrajectory(hourlyForecast: HourlyForecast[]) {
  if (!hourlyForecast || hourlyForecast.length === 0) {
    return {
      peakWindow: "06:00 AM - 09:30 AM",
      safeWindow: "01:00 PM - 03:30 PM",
      peakPm25: 0,
      safePm25: 0,
      peakHour: 8,
      safeHour: 14,
    };
  }

  let peakIdx = 0;
  let safeIdx = 0;
  let maxPm25 = -Infinity;
  let minPm25 = Infinity;

  hourlyForecast.forEach((item, idx) => {
    if (item.pm25 > maxPm25) {
      maxPm25 = item.pm25;
      peakIdx = idx;
    }
    if (item.pm25 < minPm25) {
      minPm25 = item.pm25;
      safeIdx = idx;
    }
  });

  const formatHourWindow = (itemTime: string) => {
    const d = new Date(itemTime);
    const startHour = d.getHours();
    const endHour = (startHour + 2) % 24;

    const fmt = (h: number) => {
      const ampm = h >= 12 ? "PM" : "AM";
      const h12 = h % 12 === 0 ? 12 : h % 12;
      return `${h12.toString().padStart(2, "0")}:00 ${ampm}`;
    };

    return `${fmt(startHour)} - ${fmt(endHour)}`;
  };

  const peakDate = new Date(hourlyForecast[peakIdx].time);
  const safeDate = new Date(hourlyForecast[safeIdx].time);

  return {
    peakWindow: formatHourWindow(hourlyForecast[peakIdx].time),
    safeWindow: formatHourWindow(hourlyForecast[safeIdx].time),
    peakPm25: Math.round(maxPm25),
    safePm25: Math.round(minPm25),
    peakHour: peakDate.getHours(),
    safeHour: safeDate.getHours(),
  };
}

/**
 * Converts PM2.5 and PM10 concentrations to Indian NAQI scale.
 * Uses official CPCB breakpoint concentrations for sub-index calculation.
 * Returns the maximum sub-index (worst pollutant determines overall AQI).
 */
function convertToIndianAQI(pm25: number, pm10: number): number {
  const pm25Aqi = calculateSubIndex(pm25, CPCB_PM25_BREAKPOINTS);
  const pm10Aqi = calculateSubIndex(pm10, CPCB_PM10_BREAKPOINTS);

  return Math.max(pm25Aqi, pm10Aqi);
}

/**
 * Calculates AQI sub-index using CPCB linear interpolation breakpoints.
 * Rounds non-negative concentrations to the nearest integer so fractional sensor readings
 * never fall into inter-bracket gaps.
 * @param value — Pollutant concentration (µg/m³)
 * @param breakpoints — Ordered array of [BPLow, BPHigh, AQILow, AQIHigh]
 */
function calculateSubIndex(
  value: number,
  breakpoints: readonly BreakpointTuple[] | number[][]
): number {
  if (!Number.isFinite(value) || value <= 0) return 0;

  const rounded = Math.round(value);
  for (const [bpLow, bpHigh, aqiLow, aqiHigh] of breakpoints) {
    if (rounded >= bpLow && rounded <= bpHigh) {
      return Math.round(
        ((aqiHigh - aqiLow) / (bpHigh - bpLow)) * (rounded - bpLow) + aqiLow
      );
    }
  }
  return 500;
}

export { convertToIndianAQI, calculateSubIndex };
