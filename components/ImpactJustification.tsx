"use client";

import React from "react";
import { HeartPulse, ShieldCheck, Leaf, Users, ArrowUpRight } from "lucide-react";
import type { Recommendation } from "@/lib/schema";

interface ImpactJustificationProps {
  data: Recommendation["impactMetrics"];
}

export const ImpactJustification: React.FC<ImpactJustificationProps> = ({ data }) => {
  return (
    <article
      aria-label="Pillar 3: Action Justification and Quantified Health Impact"
      className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs"
    >
      {/* Title Header */}
      <div className="flex items-center justify-between gap-3 mb-5 border-b border-slate-100 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-sm">
            3
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900">
              Pillar 3: Action Justification &amp; Impact Rationale
            </h3>
            <p className="text-xs text-slate-500">
              Medical justifications explaining WHY each action is prescribed and personal impact metrics
            </p>
          </div>
        </div>
        <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
          Medical Grounding
        </span>
      </div>

      {/* Quantified Impact Metrics Banner */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5">
        {/* Metric 1: PM2.5 Inhalation Avoided */}
        <div className="p-4 rounded-xl bg-gradient-to-br from-indigo-50 to-blue-50 border border-indigo-100">
          <div className="flex items-center justify-between text-indigo-800 text-xs font-semibold mb-1">
            <span>Inhaled PM2.5 Averted</span>
            <ShieldCheck className="w-4 h-4 text-indigo-600" />
          </div>
          <div className="text-2xl font-extrabold text-indigo-950 mb-0.5">
            {data.estimatedPM25Avoided}
          </div>
          <p className="text-[11px] text-indigo-700/80 leading-snug">
            Calculated reduction in toxic particulate reaching alveolar membranes
          </p>
        </div>

        {/* Metric 2: Carbon & Exhaust Saved */}
        <div className="p-4 rounded-xl bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-100">
          <div className="flex items-center justify-between text-emerald-800 text-xs font-semibold mb-1">
            <span>Community Emissions Saved</span>
            <Leaf className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-extrabold text-emerald-950 mb-0.5">
            {data.carbonSaved}
          </div>
          <p className="text-[11px] text-emerald-700/80 leading-snug">
            Direct tailpipe $CO_2$ and soot prevented through trip chaining
          </p>
        </div>

        {/* Metric 3: Community Benefit */}
        <div className="p-4 rounded-xl bg-gradient-to-br from-cyan-50 to-sky-50 border border-cyan-100">
          <div className="flex items-center justify-between text-cyan-800 text-xs font-semibold mb-1">
            <span>Neighborhood Impact</span>
            <Users className="w-4 h-4 text-cyan-600" />
          </div>
          <div className="text-xs font-medium text-cyan-950 line-clamp-3 leading-relaxed mt-1">
            {data.communityImpact}
          </div>
        </div>
      </div>

      {/* Medical Justifications Table / Cards */}
      <div>
        <h4 className="text-xs uppercase tracking-wider font-bold text-slate-500 mb-3 flex items-center gap-1.5">
          <HeartPulse className="w-4 h-4 text-rose-500" />
          <span>The Medical &quot;Why&quot; Behind Today&apos;s Prescribed Actions</span>
        </h4>

        <div className="space-y-3">
          {data.healthJustifications.map((just, idx) => (
            <div
              key={idx}
              className="p-3.5 rounded-xl border border-slate-200/90 bg-slate-50/60 hover:bg-slate-50 transition-colors"
            >
              <div className="flex items-start justify-between gap-3 mb-1.5">
                <span className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                  <ArrowUpRight className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
                  <span>Action: {just.action}</span>
                </span>
                <span className="text-[11px] font-bold text-rose-700 bg-rose-50 px-2 py-0.5 rounded-md border border-rose-200/60 shrink-0">
                  Risk Prevented: {just.riskAvoided}
                </span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed pl-5">
                <strong className="text-slate-800">Physiological Rationale:</strong> {just.medicalWhy}
              </p>
            </div>
          ))}
        </div>
      </div>
    </article>
  );
};
