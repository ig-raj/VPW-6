"use client";

import React from "react";
import { Wind, Clock, Sparkles, Sprout, Check } from "lucide-react";
import type { Recommendation } from "@/lib/schema";
import { getTranslations } from "@/lib/translations";
import type { LanguageCode } from "@/lib/types";

interface IndoorOptimizerProps {
  data: Recommendation["indoorGuidance"];
  language?: LanguageCode;
}

export const IndoorOptimizer: React.FC<IndoorOptimizerProps> = ({ data, language = "en" }) => {
  const t = getTranslations(language);

  return (
    <article
      aria-label="Pillar 2: Indoor Air Quality Sanctuary and Purifier Optimization"
      className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-xs"
    >
      {/* Title Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-slate-900 text-white flex items-center justify-center font-bold text-xs">
            2
          </div>
          <div>
            <h3 className="text-base font-semibold tracking-tight text-slate-900">
              {t.results.pillar2Title}
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Actionable CADR fan curves, ventilation windows, and low-cost bio-filtration.
            </p>
          </div>
        </div>
        <span className="text-xs font-medium px-2.5 py-1 rounded-md bg-slate-100 text-slate-600 self-start sm:self-auto">
          Clean Room Protocol
        </span>
      </div>

      {/* Purifier Fan Speed Guidance */}
      <div className="mb-6 p-5 rounded-xl bg-slate-50/70 border border-slate-200/70">
        <div className="flex items-center justify-between gap-2 mb-2">
          <div className="flex items-center gap-2 text-slate-900 font-semibold text-xs uppercase tracking-wider">
            <Wind className="w-4 h-4 text-emerald-600" />
            <span>{t.results.purifierSettings}</span>
          </div>
          <span className="text-[10px] font-semibold text-slate-700 bg-white px-2 py-0.5 rounded border border-slate-200">
            CADR Tuned
          </span>
        </div>
        <p className="text-xs text-slate-600 mb-3 max-w-prose">
          Commercial air purifiers display ambient light rings without operational advice. Follow this schedule to balance particle removal rate with filter life.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="bg-white p-4 rounded-lg border border-slate-200/80 shadow-2xs">
            <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Morning Smog Surge</span>
            <div className="text-xs font-semibold text-slate-900">{data.purifierSettings.morning}</div>
          </div>
          <div className="bg-white p-4 rounded-lg border border-slate-200/80 shadow-2xs">
            <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Midday Maintenance</span>
            <div className="text-xs font-semibold text-slate-900">{data.purifierSettings.afternoon}</div>
          </div>
          <div className="bg-white p-4 rounded-lg border border-slate-200/80 shadow-2xs">
            <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Night Sleep Mode</span>
            <div className="text-xs font-semibold text-slate-900">{data.purifierSettings.night}</div>
          </div>
        </div>
      </div>

      {/* Ventilation & Sealing Clock */}
      <div className="mb-6 p-5 rounded-xl bg-slate-50/70 border border-slate-200/70">
        <div className="flex items-center gap-2 mb-3 text-slate-900 font-semibold text-xs uppercase tracking-wider">
          <Clock className="w-4 h-4 text-slate-600" />
          <span>{t.results.ventilation}</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="bg-white p-4 rounded-lg border border-slate-200/80">
            <span className="text-[10px] uppercase font-bold text-rose-600 block mb-1">🔒 Keep Sealed</span>
            <p className="text-xs text-slate-700 font-medium">{data.ventilationSchedule.sealWindows}</p>
          </div>
          <div className="bg-white p-4 rounded-lg border border-slate-200/80">
            <span className="text-[10px] uppercase font-bold text-emerald-600 block mb-1">🪟 Ventilate At</span>
            <p className="text-xs text-slate-700 font-medium">{data.ventilationSchedule.ventilateAt}</p>
          </div>
          <div className="bg-white p-4 rounded-lg border border-slate-200/80">
            <span className="text-[10px] uppercase font-bold text-slate-600 block mb-1">⏱️ Flush Duration</span>
            <p className="text-xs text-slate-700 font-medium">{data.ventilationSchedule.duration}</p>
          </div>
        </div>
      </div>

      {/* DIY Low Cost Home Hacks & Plants Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* DIY Low-Cost Hacks */}
        <div className="p-5 rounded-xl bg-slate-50/70 border border-slate-200/70">
          <div className="flex items-center gap-2 mb-3 text-slate-900 font-semibold text-xs uppercase tracking-wider mb-3">
            <Sparkles className="w-4 h-4 text-amber-500" />
            <span>{t.results.lowCostHacks}</span>
          </div>
          <div className="space-y-3">
            {data.lowCostHacks.map((hack, idx) => (
              <div key={idx} className="bg-white p-4 rounded-lg border border-slate-200/80 shadow-2xs">
                <div className="text-xs font-bold text-slate-900 mb-1 flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>{hack.hack}</span>
                </div>
                <p className="text-xs text-slate-600 mb-2 leading-relaxed">{hack.howTo}</p>
                <span className="inline-block text-[10px] font-medium text-slate-700 bg-slate-100 px-2 py-0.5 rounded">
                  {hack.effectiveness}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Botanical Plant Care */}
        <div className="p-5 rounded-xl bg-slate-50/70 border border-slate-200/70">
          <div className="flex items-center gap-2 mb-3 text-slate-900 font-semibold text-xs uppercase tracking-wider mb-3">
            <Sprout className="w-4 h-4 text-emerald-600" />
            <span>{t.results.airPlants}</span>
          </div>
          <div className="space-y-3">
            {data.plantRecommendations.map((plant, idx) => (
              <div key={idx} className="bg-white p-4 rounded-lg border border-slate-200/80 shadow-2xs">
                <div className="text-xs font-bold text-slate-900 mb-0.5">{plant.name}</div>
                <div className="text-[11px] text-slate-500 mb-1">
                  <strong>Placement:</strong> {plant.placement}
                </div>
                <p className="text-xs text-slate-600 leading-relaxed font-normal">
                  {plant.benefit}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
};
