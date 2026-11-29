"use client";

import React from "react";
import { ShieldCheck, AlertOctagon, Car, GitMerge } from "lucide-react";
import type { Recommendation } from "@/lib/schema";
import { getTranslations } from "@/lib/translations";
import type { LanguageCode } from "@/lib/types";

interface RoutinePlannerProps {
  data: Recommendation["dailyRoutines"];
  language?: LanguageCode;
}

export const RoutinePlanner: React.FC<RoutinePlannerProps> = ({ data, language = "en" }) => {
  const t = getTranslations(language);

  return (
    <article
      aria-label="Pillar 1: Low-Emission Daily Routines and Smog Scheduling"
      className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-xs"
    >
      {/* Pillar Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-slate-900 text-white flex items-center justify-center font-bold text-xs">
            1
          </div>
          <div>
            <h3 className="text-base font-semibold tracking-tight text-slate-900">
              {t.results.pillar1Title}
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Dynamic smog windows, commute risk mitigation, and trip consolidation.
            </p>
          </div>
        </div>
        <span className="text-xs font-medium px-2.5 py-1 rounded-md bg-slate-100 text-slate-600 self-start sm:self-auto">
          Smog Radar Adjusted
        </span>
      </div>

      {/* Safe vs Danger Windows Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        {/* Safest Breathing Windows */}
        <div className="p-5 rounded-xl bg-slate-50/70 border border-slate-200/70">
          <div className="flex items-center gap-2 mb-3 text-slate-900 font-semibold text-xs uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>{t.results.safeWindows}</span>
          </div>
          <div className="space-y-3">
            {data.safeWindows.map((win, idx) => (
              <div key={idx} className="bg-white p-3.5 rounded-lg border border-slate-200/80 shadow-2xs">
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded tabular-nums">
                    {win.timeRange}
                  </span>
                  <span className="text-[11px] text-emerald-700 font-medium">Optimal Window</span>
                </div>
                <div className="text-xs font-semibold text-slate-800 mb-1">{win.activity}</div>
                <p className="text-xs text-slate-600 leading-relaxed">{win.reason}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Danger Windows */}
        <div className="p-5 rounded-xl bg-slate-50/70 border border-slate-200/70">
          <div className="flex items-center gap-2 mb-3 text-slate-900 font-semibold text-xs uppercase tracking-wider">
            <AlertOctagon className="w-4 h-4 text-rose-600" />
            <span>{t.results.dangerWindows}</span>
          </div>
          <div className="space-y-3">
            {data.dangerWindows.map((win, idx) => (
              <div key={idx} className="bg-white p-3.5 rounded-lg border border-slate-200/80 shadow-2xs">
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="text-xs font-bold text-rose-800 bg-rose-50 px-2 py-0.5 rounded tabular-nums">
                    {win.timeRange}
                  </span>
                  <span className="text-[11px] text-rose-700 font-medium">High Particulate Trap</span>
                </div>
                <div className="text-xs font-semibold text-slate-800 mb-1">{win.risk}</div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  <strong className="text-slate-800">Alternative:</strong> {win.alternative}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Commute and Transit Optimization */}
      <div className="p-5 rounded-xl bg-slate-50/60 border border-slate-200/70 mb-6">
        <div className="flex items-center gap-2 mb-3 text-slate-900 font-semibold text-xs uppercase tracking-wider">
          <Car className="w-4 h-4 text-slate-600" />
          <span>{t.results.commuteAdvice}</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="bg-white p-4 rounded-lg border border-slate-200/80">
            <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1.5">Transit Guidance</span>
            <p className="text-xs text-slate-700 leading-relaxed font-medium">{data.commuteAdvice.recommendation}</p>
          </div>
          <div className="bg-white p-4 rounded-lg border border-slate-200/80">
            <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1.5">Mask Specification</span>
            <p className="text-xs text-slate-700 leading-relaxed font-medium">{data.commuteAdvice.maskProtocol}</p>
          </div>
          <div className="bg-white p-4 rounded-lg border border-slate-200/80">
            <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1.5">Corridor Selection</span>
            <p className="text-xs text-slate-700 leading-relaxed font-medium">{data.commuteAdvice.alternativeRoutes}</p>
          </div>
        </div>
      </div>

      {/* Trip Chaining (Errands Combiner) */}
      <div className="p-5 rounded-xl bg-slate-50/60 border border-slate-200/70">
        <div className="flex items-center justify-between gap-2 mb-2">
          <div className="flex items-center gap-2 text-slate-900 font-semibold text-xs uppercase tracking-wider">
            <GitMerge className="w-4 h-4 text-emerald-600" />
            <span>{t.results.tripChaining}</span>
          </div>
          <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-200">
            Tailpipe Reduction
          </span>
        </div>
        <p className="text-xs text-slate-600 mb-3 max-w-prose">
          Consolidating multiple disjointed journeys into a single circuit reduces cold-start engine emissions and limits cumulative outdoor exposure.
        </p>

        <div className="space-y-2.5">
          {data.tripChaining.map((chain, idx) => (
            <div key={idx} className="bg-white p-4 rounded-lg border border-slate-200/80 shadow-2xs">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 mb-1.5">
                <span className="text-xs text-slate-500">
                  Planned Trips: <strong className="text-slate-800 font-medium">{chain.originalTrips}</strong>
                </span>
                <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded self-start sm:self-auto">
                  {chain.exposureReduction}
                </span>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed font-medium">
                {chain.optimizedPlan}
              </p>
            </div>
          ))}
        </div>
      </div>
    </article>
  );
};
