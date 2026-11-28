"use client";

import React from "react";
import { Clock, ShieldCheck, AlertOctagon, Car, GitMerge, CheckCircle2 } from "lucide-react";
import type { Recommendation } from "@/lib/schema";

interface RoutinePlannerProps {
  data: Recommendation["dailyRoutines"];
}

export const RoutinePlanner: React.FC<RoutinePlannerProps> = ({ data }) => {
  return (
    <article
      aria-label="Pillar 1: Low-Emission Daily Routines and Smog Scheduling"
      className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs"
    >
      {/* Pillar Title */}
      <div className="flex items-center justify-between gap-3 mb-5 border-b border-slate-100 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-sm">
            1
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900">
              Pillar 1: Low-Emission Daily Routines
            </h3>
            <p className="text-xs text-slate-500">
              Dynamic smog windows, commute optimization, and trip combining
            </p>
          </div>
        </div>
        <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
          Smog Radar
        </span>
      </div>

      {/* Safe vs Danger Windows Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
        {/* Safe Breathing Windows */}
        <div className="p-4 rounded-xl bg-emerald-50/60 border border-emerald-200/80">
          <div className="flex items-center gap-2 mb-3 text-emerald-800 font-bold text-sm">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Safest Breathing Windows</span>
          </div>
          <div className="space-y-2.5">
            {data.safeWindows.map((win, idx) => (
              <div key={idx} className="bg-white p-3 rounded-lg border border-emerald-100 shadow-2xs">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-xs font-extrabold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">
                    {win.timeRange}
                  </span>
                  <span className="text-[11px] text-emerald-600 font-medium">Optimal Window</span>
                </div>
                <div className="text-xs font-semibold text-slate-800 mb-0.5">{win.activity}</div>
                <p className="text-[11px] text-slate-500 leading-relaxed">{win.reason}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Danger Smog Inversion Windows */}
        <div className="p-4 rounded-xl bg-rose-50/60 border border-rose-200/80">
          <div className="flex items-center gap-2 mb-3 text-rose-800 font-bold text-sm">
            <AlertOctagon className="w-4 h-4 text-rose-600" />
            <span>High Risk / Danger Smog Windows</span>
          </div>
          <div className="space-y-2.5">
            {data.dangerWindows.map((win, idx) => (
              <div key={idx} className="bg-white p-3 rounded-lg border border-rose-100 shadow-2xs">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-xs font-extrabold text-rose-700 bg-rose-50 px-2 py-0.5 rounded-md">
                    {win.timeRange}
                  </span>
                  <span className="text-[11px] text-rose-600 font-medium">Thermal Inversion Peak</span>
                </div>
                <div className="text-xs font-semibold text-slate-800 mb-0.5">{win.risk}</div>
                <p className="text-[11px] text-slate-600 leading-relaxed">
                  <strong className="text-slate-700">Alternative:</strong> {win.alternative}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Commute and Transit Optimization */}
      <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 mb-5">
        <div className="flex items-center gap-2 mb-2 text-slate-800 font-bold text-sm">
          <Car className="w-4 h-4 text-slate-600" />
          <span>Commute Optimization &amp; Respiratory Protection</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="bg-white p-3 rounded-lg border border-slate-200">
            <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Transit Recommendation</span>
            <p className="text-xs font-medium text-slate-800 leading-relaxed">{data.commuteAdvice.recommendation}</p>
          </div>
          <div className="bg-white p-3 rounded-lg border border-slate-200">
            <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Mask Protocol</span>
            <p className="text-xs font-medium text-slate-800 leading-relaxed">{data.commuteAdvice.maskProtocol}</p>
          </div>
          <div className="bg-white p-3 rounded-lg border border-slate-200">
            <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Clean Corridor Routing</span>
            <p className="text-xs font-medium text-slate-800 leading-relaxed">{data.commuteAdvice.alternativeRoutes}</p>
          </div>
        </div>
      </div>

      {/* Trip Chaining (Errands Combiner) */}
      <div className="p-4 rounded-xl bg-cyan-50/60 border border-cyan-200/80">
        <div className="flex items-center justify-between gap-2 mb-2">
          <div className="flex items-center gap-2 text-cyan-900 font-bold text-sm">
            <GitMerge className="w-4 h-4 text-cyan-700" />
            <span>Trip Chaining &amp; Errand Combining Matrix</span>
          </div>
          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-cyan-100 text-cyan-800">
            Cuts Vehicular Exhaust
          </span>
        </div>
        <p className="text-xs text-slate-600 mb-3">
          Consolidating multiple disjointed vehicle trips into a single planned circuit directly reduces tailpipe emissions and personal exposure.
        </p>

        <div className="space-y-2">
          {data.tripChaining.map((chain, idx) => (
            <div key={idx} className="bg-white p-3.5 rounded-lg border border-cyan-100 shadow-2xs">
              <div className="flex items-center justify-between gap-2 mb-1.5 flex-wrap">
                <span className="text-xs font-semibold text-slate-500">
                  Original Trips: <strong className="text-slate-800">{chain.originalTrips}</strong>
                </span>
                <span className="text-xs font-extrabold text-cyan-700 bg-cyan-50 px-2 py-0.5 rounded-md">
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
