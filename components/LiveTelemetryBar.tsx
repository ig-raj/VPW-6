"use client";

import React from "react";
import { Activity, ShieldCheck, Clock, MapPin, AlertTriangle } from "lucide-react";
import { getAqiLevel } from "@/lib/constants";
import type { AirQualityData } from "@/lib/types";

interface LiveTelemetryBarProps {
  data: AirQualityData | null;
  isLoading: boolean;
}

export const LiveTelemetryBar: React.FC<LiveTelemetryBarProps> = ({ data, isLoading }) => {
  if (isLoading || !data) {
    return (
      <section
        aria-label="Air Quality Loading State"
        className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs animate-pulse"
      >
        <div className="h-6 w-48 bg-slate-200 rounded mb-4" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="h-24 bg-slate-100 rounded-xl" />
          <div className="h-24 bg-slate-100 rounded-xl" />
          <div className="h-24 bg-slate-100 rounded-xl" />
          <div className="h-24 bg-slate-100 rounded-xl" />
        </div>
      </section>
    );
  }

  const aqiLevel = getAqiLevel(data.aqi);

  // Format timestamp into Indian Standard Time display
  const formattedTime = new Date(data.timestamp).toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });

  return (
    <section
      aria-label="Verified Real-Time Air Quality Telemetry"
      className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs"
    >
      {/* Top Banner: Verification & Source Mandate */}
      <div className="bg-slate-900 text-white px-5 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          <span className="font-semibold text-emerald-400">VERIFIED LIVE ENVIRONMENTAL FEED</span>
          <span className="text-slate-500">•</span>
          <span className="text-slate-300">Zero AI Hallucination Grounding</span>
        </div>

        <div className="flex items-center gap-4 text-slate-300 flex-wrap">
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>Source: <strong className="text-white font-medium">{data.source}</strong></span>
          </div>
          <div className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-cyan-400" />
            <span>Telemetry Recorded: <strong className="text-white font-medium">{formattedTime} IST</strong></span>
          </div>
        </div>
      </div>

      {/* Main Stats Row */}
      <div className="p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Large AQI Gauge Card (5 cols) */}
        <div className="lg:col-span-5 flex items-center gap-5 p-4 rounded-xl border border-slate-100 bg-slate-50/70">
          <div
            className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl flex flex-col items-center justify-center text-white shrink-0 shadow-lg"
            style={{ backgroundColor: aqiLevel.color }}
          >
            <span className="text-3xl sm:text-4xl font-extrabold tracking-tight">{data.aqi}</span>
            <span className="text-[10px] sm:text-xs uppercase tracking-wider font-semibold opacity-90">
              NAQI AQI
            </span>
          </div>

          <div className="flex flex-col">
            <div className="flex items-center gap-1.5 text-slate-500 text-xs font-medium mb-1">
              <MapPin className="w-3.5 h-3.5 text-slate-400" />
              <span>{data.city}, India</span>
            </div>
            <div className="flex items-center gap-2 mb-1.5">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 leading-tight">
                {aqiLevel.label}
              </h2>
              <span className="text-lg">{aqiLevel.emoji}</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              {aqiLevel.advice}
            </p>
          </div>
        </div>

        {/* Breakdown of Criteria Pollutants (7 cols) */}
        <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-3">
          {/* PM2.5 */}
          <div className="p-3.5 rounded-xl border border-slate-200/80 bg-white hover:border-slate-300 transition-colors">
            <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
              <span className="font-semibold text-slate-700">PM2.5</span>
              <span className="text-[10px] text-slate-400">µg/m³</span>
            </div>
            <div className="text-2xl font-bold text-slate-900">{Math.round(data.pm25)}</div>
            <div className="text-[11px] text-slate-500 mt-0.5">
              CPCB Safe: ≤60
            </div>
          </div>

          {/* PM10 */}
          <div className="p-3.5 rounded-xl border border-slate-200/80 bg-white hover:border-slate-300 transition-colors">
            <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
              <span className="font-semibold text-slate-700">PM10</span>
              <span className="text-[10px] text-slate-400">µg/m³</span>
            </div>
            <div className="text-2xl font-bold text-slate-900">{Math.round(data.pm10)}</div>
            <div className="text-[11px] text-slate-500 mt-0.5">
              CPCB Safe: ≤100
            </div>
          </div>

          {/* NO2 */}
          <div className="p-3.5 rounded-xl border border-slate-200/80 bg-white hover:border-slate-300 transition-colors">
            <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
              <span className="font-semibold text-slate-700">NO₂</span>
              <span className="text-[10px] text-slate-400">µg/m³</span>
            </div>
            <div className="text-2xl font-bold text-slate-900">{Math.round(data.no2)}</div>
            <div className="text-[11px] text-slate-500 mt-0.5">
              Traffic Smog
            </div>
          </div>

          {/* Ozone (O3) */}
          <div className="p-3.5 rounded-xl border border-slate-200/80 bg-white hover:border-slate-300 transition-colors">
            <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
              <span className="font-semibold text-slate-700">O₃ (Ozone)</span>
              <span className="text-[10px] text-slate-400">µg/m³</span>
            </div>
            <div className="text-2xl font-bold text-slate-900">{Math.round(data.o3)}</div>
            <div className="text-[11px] text-slate-500 mt-0.5">
              Solar Oxidant
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
