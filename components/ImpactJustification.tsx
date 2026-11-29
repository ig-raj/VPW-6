"use client";

import React from "react";
import { HeartPulse, ShieldCheck, Leaf, Users, ArrowUpRight } from "lucide-react";
import type { Recommendation } from "@/lib/schema";
import { getTranslations } from "@/lib/translations";
import type { LanguageCode } from "@/lib/types";

interface ImpactJustificationProps {
  data: Recommendation["impactMetrics"];
  language?: LanguageCode;
}

export const ImpactJustification: React.FC<ImpactJustificationProps> = ({ data, language = "en" }) => {
  const t = getTranslations(language);

  return (
    <article
      aria-label="Pillar 3: Action Justification and Quantified Health Impact"
      className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-xs"
    >
      {/* Title Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-slate-900 text-white flex items-center justify-center font-bold text-xs">
            3
          </div>
          <div>
            <h3 className="text-base font-semibold tracking-tight text-slate-900">
              {t.results.pillar3Title}
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Medical justifications explaining WHY each action is prescribed and personal impact metrics.
            </p>
          </div>
        </div>
        <span className="text-xs font-medium px-2.5 py-1 rounded-md bg-slate-100 text-slate-600 self-start sm:self-auto">
          Medical Grounding
        </span>
      </div>

      {/* Quantified Impact Metrics Banner (60-30-10 palette with tabular-nums) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        {/* Metric 1: PM2.5 Inhalation Avoided */}
        <div className="p-5 rounded-xl bg-slate-50/70 border border-slate-200/80">
          <div className="flex items-center justify-between text-slate-700 text-xs font-semibold uppercase tracking-wider mb-2">
            <span>{t.results.pm25Avoided}</span>
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-bold text-slate-900 mb-1 tabular-nums">
            {data.estimatedPM25Avoided}
          </div>
          <p className="text-xs text-slate-500 leading-relaxed">
            Calculated particulate mass prevented from reaching pulmonary alveoli.
          </p>
        </div>

        {/* Metric 2: Carbon & Exhaust Saved */}
        <div className="p-5 rounded-xl bg-slate-50/70 border border-slate-200/80">
          <div className="flex items-center justify-between text-slate-700 text-xs font-semibold uppercase tracking-wider mb-2">
            <span>{t.results.co2Saved}</span>
            <Leaf className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-bold text-slate-900 mb-1 tabular-nums">
            {data.carbonSaved}
          </div>
          <p className="text-xs text-slate-500 leading-relaxed">
            Direct tailpipe CO₂ and diesel soot prevented via trip consolidation.
          </p>
        </div>

        {/* Metric 3: Community Benefit */}
        <div className="p-5 rounded-xl bg-slate-50/70 border border-slate-200/80">
          <div className="flex items-center justify-between text-slate-700 text-xs font-semibold uppercase tracking-wider mb-2">
            <span>{t.results.communityImpact}</span>
            <Users className="w-4 h-4 text-slate-600" />
          </div>
          <div className="text-xs font-medium text-slate-800 leading-relaxed mt-2">
            {data.communityImpact}
          </div>
        </div>
      </div>

      {/* Medical Justifications Table / Cards */}
      <div>
        <h4 className="text-xs uppercase tracking-wider font-semibold text-slate-500 mb-3 flex items-center gap-1.5">
          <HeartPulse className="w-4 h-4 text-rose-500" />
          <span>{t.results.medicalRationale}</span>
        </h4>

        <div className="space-y-3">
          {data.healthJustifications.map((just, idx) => (
            <div
              key={idx}
              className="p-4 rounded-xl border border-slate-200/80 bg-white hover:border-slate-300 transition-all duration-150 ease-out shadow-2xs"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-2">
                <span className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                  <span>Action: {just.action}</span>
                </span>
                <span className="text-[11px] font-semibold text-rose-700 bg-rose-50 px-2 py-0.5 rounded border border-rose-200/60 shrink-0 self-start sm:self-auto">
                  Risk Prevented: {just.riskAvoided}
                </span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed pl-5 max-w-prose">
                <strong className="text-slate-800 font-medium">Mechanism:</strong> {just.medicalWhy}
              </p>
            </div>
          ))}
        </div>
      </div>
    </article>
  );
};
