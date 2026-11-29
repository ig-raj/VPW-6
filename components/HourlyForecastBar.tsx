"use client";

import React from "react";
import { TrendingUp, Clock, AlertCircle } from "lucide-react";
import type { HourlyForecast, LanguageCode } from "@/lib/types";
import { getAqiLevel } from "@/lib/constants";
import { analyzeSmogTrajectory } from "@/lib/air-quality";
import { getTranslations } from "@/lib/translations";

interface HourlyForecastBarProps {
  forecast: HourlyForecast[];
  language?: LanguageCode;
}

export const HourlyForecastBar: React.FC<HourlyForecastBarProps> = ({ forecast, language = "en" }) => {
  if (!forecast || forecast.length === 0) return null;

  const t = getTranslations(language);

  // Analyze the real trajectory data to locate actual peak, safest, and current hours
  const trajectory = analyzeSmogTrajectory(forecast);
  const currentHour = new Date().getHours();

  // Filter to 12 evenly-spaced intervals (every 2 hours) for clean, scannable spatial rhythm
  const displayItems = forecast.filter((_, i) => i % 2 === 0).slice(0, 12);

  return (
    <section
      aria-label="Today's 24-Hour Smog Trajectory"
      className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-xs"
    >
      {/* Header with clear provenance and context */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4 border-b border-slate-100 pb-3">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-sm font-semibold tracking-tight text-slate-900">
              {t.trajectory.title}
            </h3>
            <span className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-slate-100 text-slate-600">
              00:00 – 23:00 IST
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            {t.trajectory.subtitle}
          </p>
        </div>

        {/* Dynamic Peak vs Safe Pill Summary */}
        <div className="flex items-center gap-2 text-xs flex-wrap">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-rose-50 text-rose-700 border border-rose-200/60 font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
            {t.trajectory.peakSmog}: <strong className="tabular-nums font-semibold">{trajectory.peakWindow}</strong> (~{trajectory.peakPm25} µg)
          </span>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200/60 font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            {t.trajectory.cleanestAir}: <strong className="tabular-nums font-semibold">{trajectory.safeWindow}</strong> (~{trajectory.safePm25} µg)
          </span>
        </div>
      </div>

      {/* Hourly Timeline Grid */}
      <div className="grid grid-cols-3 sm:grid-cols-6 lg:grid-cols-12 gap-2 overflow-x-auto pb-1">
        {displayItems.map((item, idx) => {
          const itemDate = new Date(item.time);
          const hour = itemDate.getHours();
          const isCurrent = hour === currentHour || (hour <= currentHour && currentHour < hour + 2);
          const isPeak = Math.abs(hour - trajectory.peakHour) <= 1;
          const isSafe = Math.abs(hour - trajectory.safeHour) <= 1;
          const aqiLevel = getAqiLevel(item.aqi);

          const timeLabel = itemDate.toLocaleTimeString(
            language === "hi" ? "hi-IN" : language === "mr" ? "mr-IN" : "en-IN",
            {
              hour: "numeric",
              hour12: true,
            }
          );

          return (
            <div
              key={idx}
              className={`p-2.5 rounded-xl border flex flex-col items-center text-center transition-all duration-150 ease-out hover:border-slate-300 ${
                isCurrent
                  ? "bg-indigo-50/70 border-indigo-300 ring-2 ring-indigo-400/20"
                  : isPeak
                  ? "bg-rose-50/60 border-rose-200/90"
                  : isSafe
                  ? "bg-emerald-50/60 border-emerald-200/90"
                  : "bg-slate-50/60 border-slate-200/70"
              }`}
            >
              <div className="flex items-center gap-1 mb-1.5">
                <span className="text-[11px] font-semibold text-slate-700 tabular-nums">
                  {timeLabel}
                </span>
                {isCurrent && (
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 animate-pulse" title="Current Hour" />
                )}
              </div>

              {/* Dynamic AQI badge with Indian NAQI color and accessible contrast */}
              <span
                className="text-xs font-bold px-2 py-0.5 rounded mb-1.5 tabular-nums shadow-2xs"
                style={{ backgroundColor: aqiLevel.color, color: aqiLevel.textColor }}
              >
                {item.aqi}
              </span>

              {/* PM2.5 Micrograms */}
              <span className="text-[11px] font-medium text-slate-600 tabular-nums">
                {Math.round(item.pm25)} <span className="text-[9px] text-slate-400 font-normal">µg/m³</span>
              </span>

              {/* Dynamic Badges computed strictly from data */}
              <div className="mt-1.5 min-h-[16px]">
                {isCurrent ? (
                  <span className="text-[9px] font-bold uppercase tracking-wider text-indigo-700 bg-indigo-100/80 px-1.5 py-0.5 rounded">
                    {t.trajectory.now}
                  </span>
                ) : isPeak ? (
                  <span className="text-[9px] font-bold uppercase tracking-wider text-rose-700 bg-rose-100/80 px-1.5 py-0.5 rounded">
                    {t.trajectory.peak}
                  </span>
                ) : isSafe ? (
                  <span className="text-[9px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-100/80 px-1.5 py-0.5 rounded">
                    {t.trajectory.safe}
                  </span>
                ) : null}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
