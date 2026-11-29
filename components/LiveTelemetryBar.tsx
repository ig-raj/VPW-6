"use client";

import React from "react";
import { ShieldCheck, Clock, MapPin } from "lucide-react";
import { getAqiLevel } from "@/lib/constants";
import { getTranslations } from "@/lib/translations";
import type { AirQualityData, LanguageCode } from "@/lib/types";

interface LiveTelemetryBarProps {
  data: AirQualityData | null;
  isLoading: boolean;
  language?: LanguageCode;
}

export const LiveTelemetryBar: React.FC<LiveTelemetryBarProps> = ({ data, isLoading, language = "en" }) => {
  const t = getTranslations(language);

  if (isLoading || !data) {
    return (
      <section
        aria-label="Air Quality Loading State"
        className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs animate-pulse"
      >
        <div className="h-4 w-44 bg-slate-200 rounded mb-6" />
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="h-28 bg-slate-100 rounded-xl" />
          <div className="h-28 bg-slate-100 rounded-xl" />
          <div className="h-28 bg-slate-100 rounded-xl" />
          <div className="h-28 bg-slate-100 rounded-xl" />
        </div>
      </section>
    );
  }

  const aqiLevel = getAqiLevel(data.aqi);
  const localizedLabel = t.telemetry.aqiLabels[aqiLevel.label] || aqiLevel.label;
  const localizedAdvice = t.telemetry.aqiAdvice[aqiLevel.label] || aqiLevel.advice;

  const formattedTime = new Date(data.timestamp).toLocaleString(
    language === "hi" ? "hi-IN" : language === "mr" ? "mr-IN" : "en-IN",
    {
      timeZone: "Asia/Kolkata",
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    }
  );

  return (
    <section
      aria-label="Verified Real-Time Air Quality Telemetry"
      className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-xs"
    >
      {/* Top Telemetry Attribution Bar (60-30-10 compliant: clean neutral surface) */}
      <div className="bg-slate-50/90 border-b border-slate-200/70 px-5 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600" />
          </span>
          <span className="font-semibold text-slate-800">{t.telemetry.verifiedTelemetry}</span>
          <span className="text-slate-300">•</span>
          <span className="text-slate-500">{t.telemetry.liveStationFeed}</span>
        </div>

        <div className="flex items-center gap-4 text-slate-600 flex-wrap">
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            <span>{t.telemetry.source}: <strong className="text-slate-900 font-medium">{data.source}</strong></span>
          </div>
          <div className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-slate-500 shrink-0" />
            <span>{t.telemetry.updated}: <strong className="text-slate-900 font-medium tabular-nums">{formattedTime} IST</strong></span>
          </div>
        </div>
      </div>

      {/* Main Telemetry Body */}
      <div className="p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Primary AQI Card (5 cols) */}
        <div className="lg:col-span-5 flex items-center gap-5 p-4 rounded-xl border border-slate-200/70 bg-slate-50/50">
          <div
            className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl flex flex-col items-center justify-center shrink-0 shadow-sm"
            style={{ backgroundColor: aqiLevel.color, color: aqiLevel.textColor }}
          >
            <span className="text-3xl sm:text-4xl font-extrabold tracking-tight tabular-nums">
              {data.aqi}
            </span>
            <span className="text-[10px] sm:text-xs uppercase tracking-wider font-bold opacity-90">
              {t.telemetry.naqiAqi}
            </span>
          </div>

          <div className="flex flex-col">
            <div className="flex items-center gap-1.5 text-slate-500 text-xs font-medium mb-1">
              <MapPin className="w-3.5 h-3.5 text-slate-400" />
              <span>{data.city}, India</span>
            </div>
            <div className="flex items-center gap-2 mb-1">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 leading-tight">
                {localizedLabel}
              </h2>
              <span className="text-lg">{aqiLevel.emoji}</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed max-w-prose">
              {localizedAdvice}
            </p>
          </div>
        </div>

        {/* Detailed Pollutants Matrix (7 cols) */}
        <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-3">
          {/* PM2.5 */}
          <div className="p-3.5 rounded-xl border border-slate-200/80 bg-white hover:border-slate-300 transition-all duration-150 ease-out">
            <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
              <span className="font-semibold text-slate-700">PM2.5</span>
              <span className="text-[10px] text-slate-400">µg/m³</span>
            </div>
            <div className="text-2xl font-bold text-slate-900 tabular-nums">{Math.round(data.pm25)}</div>
            <div className="text-[11px] text-slate-500 mt-0.5">
              {t.telemetry.cpcbStandard}: ≤60
            </div>
          </div>

          {/* PM10 */}
          <div className="p-3.5 rounded-xl border border-slate-200/80 bg-white hover:border-slate-300 transition-all duration-150 ease-out">
            <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
              <span className="font-semibold text-slate-700">PM10</span>
              <span className="text-[10px] text-slate-400">µg/m³</span>
            </div>
            <div className="text-2xl font-bold text-slate-900 tabular-nums">{Math.round(data.pm10)}</div>
            <div className="text-[11px] text-slate-500 mt-0.5">
              {t.telemetry.cpcbStandard}: ≤100
            </div>
          </div>

          {/* NO2 */}
          <div className="p-3.5 rounded-xl border border-slate-200/80 bg-white hover:border-slate-300 transition-all duration-150 ease-out">
            <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
              <span className="font-semibold text-slate-700">NO₂</span>
              <span className="text-[10px] text-slate-400">µg/m³</span>
            </div>
            <div className="text-2xl font-bold text-slate-900 tabular-nums">{Math.round(data.no2)}</div>
            <div className="text-[11px] text-slate-500 mt-0.5">
              {t.telemetry.vehicleExhaust}
            </div>
          </div>

          {/* Ozone (O3) */}
          <div className="p-3.5 rounded-xl border border-slate-200/80 bg-white hover:border-slate-300 transition-all duration-150 ease-out">
            <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
              <span className="font-semibold text-slate-700">O₃ (Ozone)</span>
              <span className="text-[10px] text-slate-400">µg/m³</span>
            </div>
            <div className="text-2xl font-bold text-slate-900 tabular-nums">{Math.round(data.o3)}</div>
            <div className="text-[11px] text-slate-500 mt-0.5">
              {t.telemetry.photochemical}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
