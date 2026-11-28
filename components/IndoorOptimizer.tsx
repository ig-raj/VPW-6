"use client";

import React from "react";
import { Wind, Clock, Sparkles, Sprout, ShieldAlert, Check } from "lucide-react";
import type { Recommendation } from "@/lib/schema";

interface IndoorOptimizerProps {
  data: Recommendation["indoorGuidance"];
}

export const IndoorOptimizer: React.FC<IndoorOptimizerProps> = ({ data }) => {
  return (
    <article
      aria-label="Pillar 2: Indoor Air Quality Sanctuary and Purifier Optimization"
      className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs"
    >
      {/* Title Header */}
      <div className="flex items-center justify-between gap-3 mb-5 border-b border-slate-100 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-teal-100 text-teal-700 flex items-center justify-center font-bold text-sm">
            2
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900">
              Pillar 2: Indoor Air Sanctuary &amp; Purifier Optimizer
            </h3>
            <p className="text-xs text-slate-500">
              Dynamic fan speeds, window sealing clock, DIY hacks, and botanical filtration
            </p>
          </div>
        </div>
        <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-teal-50 text-teal-700 border border-teal-200">
          Clean Room Protocol
        </span>
      </div>

      {/* Purifier Fan Speed Guidance (Overcoming passive LED indicators) */}
      <div className="mb-5 p-4 rounded-xl bg-teal-50/50 border border-teal-200/70">
        <div className="flex items-center justify-between gap-2 mb-2">
          <div className="flex items-center gap-2 text-teal-900 font-bold text-sm">
            <Wind className="w-4 h-4 text-teal-600" />
            <span>Air Purifier Fan Speed Algorithm</span>
          </div>
          <span className="text-[10px] font-semibold text-teal-700 bg-white px-2 py-0.5 rounded-full border border-teal-200">
            CADR Tuned
          </span>
        </div>
        <p className="text-xs text-slate-600 mb-3">
          Most air purifiers display passive PM2.5 lights without operational advice. Follow this schedule to maximize Clean Air Delivery Rate (CADR) against outdoor infiltration.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="bg-white p-3 rounded-lg border border-teal-100 shadow-2xs">
            <span className="text-[10px] uppercase font-bold text-teal-600 block mb-1">🌅 Morning Smog Peak</span>
            <div className="text-xs font-semibold text-slate-800">{data.purifierSettings.morning}</div>
          </div>
          <div className="bg-white p-3 rounded-lg border border-teal-100 shadow-2xs">
            <span className="text-[10px] uppercase font-bold text-teal-600 block mb-1">☀️ Afternoon Maintenance</span>
            <div className="text-xs font-semibold text-slate-800">{data.purifierSettings.afternoon}</div>
          </div>
          <div className="bg-white p-3 rounded-lg border border-teal-100 shadow-2xs">
            <span className="text-[10px] uppercase font-bold text-teal-600 block mb-1">🌙 Night Sleeping Protocol</span>
            <div className="text-xs font-semibold text-slate-800">{data.purifierSettings.night}</div>
          </div>
        </div>
      </div>

      {/* Ventilation & Sealing Clock */}
      <div className="mb-5 p-4 rounded-xl bg-slate-50 border border-slate-200">
        <div className="flex items-center gap-2 mb-2 text-slate-800 font-bold text-sm">
          <Clock className="w-4 h-4 text-slate-600" />
          <span>Indoor Ventilation &amp; Door Sealing Clock</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="bg-white p-3 rounded-lg border border-slate-200">
            <span className="text-[10px] uppercase font-bold text-rose-600 block mb-1">🔒 Keep Sealed</span>
            <p className="text-xs font-medium text-slate-800">{data.ventilationSchedule.sealWindows}</p>
          </div>
          <div className="bg-white p-3 rounded-lg border border-slate-200">
            <span className="text-[10px] uppercase font-bold text-emerald-600 block mb-1">🪟 Ventilate At</span>
            <p className="text-xs font-medium text-slate-800">{data.ventilationSchedule.ventilateAt}</p>
          </div>
          <div className="bg-white p-3 rounded-lg border border-slate-200">
            <span className="text-[10px] uppercase font-bold text-cyan-600 block mb-1">⏱️ Flush Duration</span>
            <p className="text-xs font-medium text-slate-800">{data.ventilationSchedule.duration}</p>
          </div>
        </div>
      </div>

      {/* DIY Low Cost Home Hacks & Plants Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* DIY Low-Cost Hacks */}
        <div className="p-4 rounded-xl bg-amber-50/50 border border-amber-200/70">
          <div className="flex items-center gap-2 mb-3 text-amber-900 font-bold text-sm">
            <Sparkles className="w-4 h-4 text-amber-600" />
            <span>Low-Cost Actionable Home Hacks</span>
          </div>
          <div className="space-y-2.5">
            {data.lowCostHacks.map((hack, idx) => (
              <div key={idx} className="bg-white p-3 rounded-lg border border-amber-100 shadow-2xs">
                <div className="text-xs font-bold text-slate-900 mb-1 flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                  <span>{hack.hack}</span>
                </div>
                <p className="text-[11px] text-slate-600 mb-1.5 leading-relaxed">{hack.howTo}</p>
                <span className="inline-block text-[10px] font-semibold text-amber-800 bg-amber-50 px-2 py-0.5 rounded-md">
                  ⚡ {hack.effectiveness}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Botanical Plant Care */}
        <div className="p-4 rounded-xl bg-emerald-50/50 border border-emerald-200/70">
          <div className="flex items-center gap-2 mb-3 text-emerald-900 font-bold text-sm">
            <Sprout className="w-4 h-4 text-emerald-600" />
            <span>Indoor Air Filtering Plants</span>
          </div>
          <div className="space-y-2.5">
            {data.plantRecommendations.map((plant, idx) => (
              <div key={idx} className="bg-white p-3 rounded-lg border border-emerald-100 shadow-2xs">
                <div className="text-xs font-bold text-slate-900 mb-1">{plant.name}</div>
                <div className="text-[11px] text-slate-500 mb-1">
                  <strong>Placement:</strong> {plant.placement}
                </div>
                <p className="text-[11px] text-emerald-700 font-medium leading-relaxed">
                  🌿 {plant.benefit}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
};
