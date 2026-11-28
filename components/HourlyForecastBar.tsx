"use client";

import React from "react";
import { TrendingUp, Sun, Moon, CloudFog } from "lucide-react";
import type { HourlyForecast } from "@/lib/types";
import { getAqiLevel } from "@/lib/constants";

interface HourlyForecastBarProps {
  forecast: HourlyForecast[];
}

export const HourlyForecastBar: React.FC<HourlyForecastBarProps> = ({ forecast }) => {
  if (!forecast || forecast.length === 0) return null;

  // Take every 2 hours to keep the UI clean across 24 hours
  const filtered = forecast.filter((_, i) => i % 2 === 0).slice(0, 12);

  return (
    <section
      aria-label="24-Hour Smog Trajectory & Inversion Radar"
      className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs"
    >
      <div className="flex items-center justify-between gap-3 mb-4">
        <div>
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-emerald-600" />
            <span>24-Hour Smog &amp; Thermal Inversion Radar</span>
          </h3>
          <p className="text-xs text-slate-500">
            Hourly PM2.5 trajectory reveals peak morning inversion vs. midday solar dispersion
          </p>
        </div>
        <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
          Hourly CPCB Telemetry
        </span>
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-6 lg:grid-cols-12 gap-2 overflow-x-auto pb-1">
        {filtered.map((item, idx) => {
          const hour = new Date(item.time).getHours();
          const isMorningInversion = hour >= 6 && hour <= 9;
          const isMiddayClean = hour >= 12 && hour <= 15;
          const aqiLevel = getAqiLevel(item.aqi);

          const timeLabel = new Date(item.time).toLocaleTimeString("en-IN", {
            hour: "numeric",
            hour12: true,
          });

          return (
            <div
              key={idx}
              className={`p-2.5 rounded-xl border flex flex-col items-center text-center transition-all ${
                isMorningInversion
                  ? "bg-rose-50/70 border-rose-200 ring-1 ring-rose-300"
                  : isMiddayClean
                  ? "bg-emerald-50/70 border-emerald-200 ring-1 ring-emerald-300"
                  : "bg-slate-50/60 border-slate-200/80"
              }`}
            >
              <span className="text-[10px] font-bold text-slate-500 mb-1">{timeLabel}</span>

              {isMiddayClean ? (
                <Sun className="w-4 h-4 text-amber-500 mb-1" />
              ) : isMorningInversion ? (
                <CloudFog className="w-4 h-4 text-rose-500 mb-1" />
              ) : (
                <Moon className="w-4 h-4 text-slate-400 mb-1" />
              )}

              <span
                className="text-xs font-extrabold px-1.5 py-0.5 rounded text-white mb-1"
                style={{ backgroundColor: aqiLevel.color }}
              >
                {item.aqi}
              </span>

              <span className="text-[10px] font-semibold text-slate-600">
                {Math.round(item.pm25)} <span className="text-[9px] text-slate-400">µg</span>
              </span>

              {isMorningInversion && (
                <span className="text-[8px] font-bold uppercase text-rose-700 mt-1">Peak Smog</span>
              )}
              {isMiddayClean && (
                <span className="text-[8px] font-bold uppercase text-emerald-700 mt-1">Safe Air</span>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
