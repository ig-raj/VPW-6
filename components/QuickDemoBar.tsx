"use client";

import React from "react";
import { Zap } from "lucide-react";
import { DEMO_SCENARIOS } from "@/lib/constants";
import { getTranslations } from "@/lib/translations";
import type { LanguageCode } from "@/lib/types";

interface QuickDemoBarProps {
  onSelectScenario: (scenario: (typeof DEMO_SCENARIOS)[number]) => void;
  activeScenarioId?: string;
  language?: LanguageCode;
}

export const QuickDemoBar: React.FC<QuickDemoBarProps> = ({
  onSelectScenario,
  activeScenarioId,
  language = "en",
}) => {
  const t = getTranslations(language);

  const scenarioLabels: Record<string, string> = {
    "delhi-family": t.demoScenarios.delhi,
    "noida-commuter": t.demoScenarios.noida,
    "mumbai-senior": t.demoScenarios.mumbai,
  };

  return (
    <div className="bg-slate-50 border-b border-slate-200/80 py-2.5 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-2.5">
        <div className="flex items-center gap-2 text-xs font-medium text-slate-700 shrink-0">
          <Zap className="w-3.5 h-3.5 text-amber-500 fill-amber-400" />
          <span>{t.demoScenarios.title}:</span>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {DEMO_SCENARIOS.map((scenario) => {
            const isActive = activeScenarioId === scenario.id;
            const label = scenarioLabels[scenario.id] || scenario.label;
            return (
              <button
                key={scenario.id}
                type="button"
                aria-label={`Load demo scenario: ${label}`}
                onClick={() => onSelectScenario(scenario)}
                className={`min-h-[36px] text-xs px-3.5 py-1.5 rounded-lg transition-all duration-150 ease-out border cursor-pointer active:scale-[0.98] ${
                  isActive
                    ? "bg-slate-900 text-white border-slate-900 shadow-2xs font-semibold"
                    : "bg-white hover:bg-slate-100 text-slate-700 border-slate-200/90 font-medium"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
