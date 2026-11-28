"use client";

import React, { useState } from "react";
import { CheckSquare, Square, Share2, Check, Copy } from "lucide-react";
import type { Recommendation } from "@/lib/schema";

interface ActionChecklistProps {
  items: Recommendation["actionChecklist"];
  city: string;
  aqi: number;
}

export const ActionChecklist: React.FC<ActionChecklistProps> = ({ items, city, aqi }) => {
  const [completed, setCompleted] = useState<Record<number, boolean>>({});
  const [copied, setCopied] = useState(false);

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
      className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 border-b border-slate-100 pb-3">
        <div>
          <h3 className="text-base font-bold text-slate-900">
            Daily Action Checklist
          </h3>
          <p className="text-xs text-slate-500">
            Chronological step-by-step tasks to navigate today&apos;s smog safely
          </p>
        </div>

        {/* Share Advisory to WhatsApp / Copy */}
        <button
          type="button"
          aria-label="Copy family advisory message to clipboard"
          onClick={handleCopyAdvisory}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-semibold border border-emerald-200 transition-colors"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-600" />
              <span>Copied to Clipboard!</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5 text-emerald-600" />
              <span>Copy Family Advisory</span>
            </>
          )}
        </button>
      </div>

      {/* Checklist items */}
      <div className="space-y-2">
        {items.map((item, idx) => {
          const isDone = completed[idx] ?? false;
          return (
            <div
              key={idx}
              onClick={() => toggleItem(idx)}
              className={`flex items-start gap-3 p-3 rounded-xl border transition-all cursor-pointer ${
                isDone
                  ? "bg-slate-50 border-slate-200 opacity-60 line-through"
                  : "bg-white hover:bg-slate-50/80 border-slate-200/90 shadow-2xs"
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

              <div className="flex-1 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <span className="text-xs font-medium text-slate-800">
                  {item.action}
                </span>

                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-[11px] font-bold text-slate-500">
                    {item.time}
                  </span>
                  <span
                    className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-md ${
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
