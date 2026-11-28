"use client";

import React from "react";
import { Sparkles, Zap } from "lucide-react";
import { DEMO_SCENARIOS } from "@/lib/constants";
import type { UserProfile } from "@/lib/types";

interface QuickDemoBarProps {
  onSelectScenario: (scenario: (typeof DEMO_SCENARIOS)[number]) => void;
  activeScenarioId?: string;
}

export const QuickDemoBar: React.FC<QuickDemoBarProps> = ({
  onSelectScenario,
  activeScenarioId,
}) => {
  return (
    <div className="bg-gradient-to-r from-emerald-50 via-teal-50 to-cyan-50 border-y border-emerald-100 py-2.5 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-2.5">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-900 shrink-0">
          <Zap className="w-4 h-4 text-emerald-600 fill-emerald-500 animate-bounce" />
          <span>⚡ Evaluator 1-Click Quick Scenarios:</span>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {DEMO_SCENARIOS.map((scenario) => {
            const isActive = activeScenarioId === scenario.id;
            return (
              <button
                key={scenario.id}
                type="button"
                aria-label={`Load demo scenario: ${scenario.label}`}
                onClick={() => onSelectScenario(scenario)}
                className={`text-xs font-medium px-3 py-1.5 rounded-full transition-all border ${
                  isActive
                    ? "bg-emerald-600 text-white border-emerald-600 shadow-sm shadow-emerald-600/30 font-semibold"
                    : "bg-white/80 hover:bg-white text-slate-700 border-slate-200 hover:border-emerald-300 shadow-2xs"
                }`}
              >
                {scenario.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
