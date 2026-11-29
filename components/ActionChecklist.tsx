"use client";

import React, { useState } from "react";
import { CheckSquare, Square, Check, Copy } from "lucide-react";
import type { Recommendation } from "@/lib/schema";
import { getTranslations } from "@/lib/translations";
import type { LanguageCode } from "@/lib/types";

interface ActionChecklistProps {
  items: Recommendation["actionChecklist"];
  city: string;
  aqi: number;
  language?: LanguageCode;
}

export const ActionChecklist: React.FC<ActionChecklistProps> = ({ items, city, aqi, language = "en" }) => {
  const [completed, setCompleted] = useState<Record<number, boolean>>({});
  const [copied, setCopied] = useState(false);
  const t = getTranslations(language);

  const toggleItem = (idx: number) => {
    setCompleted((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const handleCopyAdvisory = () => {
    const text = `🚨 *VayuMitra Smog Advisory for ${city} (AQI: ${aqi})* 🚨\n\n` +
      `Here is our household action plan for today:\n` +
      items.map((it) => `• [${it.time}] (${it.priority.toUpperCase()}): ${it.action}`).join("\n") +
      `\n\nStay protected with certified N95 masks and clean indoor air.`;

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <article
      aria-label="Chronological Smog Action Checklist"
      className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-xs"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 border-b border-slate-100 pb-4">
        <div>
          <h3 className="text-base font-semibold tracking-tight text-slate-900">
            {t.results.checklistTitle}
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            {t.results.checklistSubtitle}
          </p>
        </div>

        {/* Secondary Action: Copy WhatsApp Advisory (44px min touch target) */}
        <button
          type="button"
          aria-label="Copy family advisory message to clipboard"
          onClick={handleCopyAdvisory}
          className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200/80 text-slate-800 text-xs font-semibold border border-slate-200 transition-all duration-150 ease-out cursor-pointer active:scale-[0.98] self-start sm:self-auto"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-600" />
              <span>Copied to Clipboard!</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5 text-slate-600" />
              <span>Copy Family Advisory</span>
            </>
          )}
        </button>
      </div>

      {/* Checklist items with 44px min touch target rows */}
      <div className="space-y-2.5">
        {items.map((item, idx) => {
          const isDone = completed[idx] ?? false;
          return (
            <div
              key={idx}
              onClick={() => toggleItem(idx)}
              className={`min-h-[48px] flex items-start gap-3 p-3.5 rounded-xl border transition-all duration-150 ease-out cursor-pointer select-none ${
                isDone
                  ? "bg-slate-50 border-slate-200 opacity-60"
                  : "bg-white hover:bg-slate-50 hover:border-slate-300 border-slate-200/80 shadow-2xs"
              }`}
            >
              <button
                type="button"
                aria-label={`Mark task ${item.action} as ${isDone ? "incomplete" : "complete"}`}
                className="mt-0.5 text-slate-400 hover:text-emerald-600 transition-colors"
              >
                {isDone ? (
                  <CheckSquare className="w-4 h-4 text-emerald-600 fill-emerald-100" />
                ) : (
                  <Square className="w-4 h-4" />
                )}
              </button>

              <div className="flex-1 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
                <span className={`text-xs font-medium text-slate-800 ${isDone ? "line-through text-slate-500" : ""}`}>
                  {item.action}
                </span>

                <div className="flex items-center gap-2.5 shrink-0 self-start sm:self-auto">
                  <span className="text-[11px] font-semibold text-slate-500 tabular-nums">
                    {item.time}
                  </span>
                  <span
                    className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${
                      item.priority === "critical"
                        ? "bg-rose-100 text-rose-800"
                        : item.priority === "recommended"
                        ? "bg-amber-100 text-amber-800"
                        : "bg-slate-100 text-slate-700"
                    }`}
                  >
                    {item.priority}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </article>
  );
};
