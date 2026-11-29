"use client";

import React, { useState } from "react";
import { Wind, Car, HeartPulse, Plus, X, ArrowRight } from "lucide-react";
import { PERSONAS, COMMUTE_MODES } from "@/lib/constants";
import { getTranslations } from "@/lib/translations";
import type { PersonaId, UserProfile, LanguageCode } from "@/lib/types";

interface PersonaSelectorProps {
  profile: UserProfile;
  onChange: (updated: Partial<UserProfile>) => void;
  onGenerate: () => void;
  isGenerating: boolean;
  language?: LanguageCode;
}

export const PersonaSelector: React.FC<PersonaSelectorProps> = ({
  profile,
  onChange,
  onGenerate,
  isGenerating,
  language = "en",
}) => {
  const [newErrand, setNewErrand] = useState("");
  const t = getTranslations(language);

  const handleAddErrand = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newErrand.trim();
    if (trimmed && profile.plannedErrands.length < 6) {
      onChange({ plannedErrands: [...profile.plannedErrands, trimmed] });
      setNewErrand("");
    }
  };

  const handleRemoveErrand = (index: number) => {
    const updated = profile.plannedErrands.filter((_, i) => i !== index);
    onChange({ plannedErrands: updated });
  };

  return (
    <section
      aria-label="User Lifestyle & Household Profile Setup"
      className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-xs"
    >
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6 border-b border-slate-100 pb-4">
        <div>
          <h2 className="text-base font-semibold tracking-tight text-slate-900">
            {t.profile.stepTitle}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            {t.profile.stepSubtitle}
          </p>
        </div>
        <span className="text-xs font-medium px-2.5 py-1 rounded-md bg-slate-100 text-slate-600 self-start sm:self-auto">
          {t.profile.badge}
        </span>
      </div>

      {/* 4 Persona Cards (44px+ touch targets, clean selection borders) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {PERSONAS.map((persona) => {
          const isSelected = profile.persona === persona.id;
          const personaTrans = t.profile.personas[persona.id];
          const label = personaTrans?.label || persona.label;
          const description = personaTrans?.description || persona.description;

          return (
            <button
              key={persona.id}
              type="button"
              aria-label={`Select persona: ${label}`}
              onClick={() => onChange({ persona: persona.id })}
              className={`min-h-[104px] p-4 rounded-xl text-left transition-all duration-150 ease-out border cursor-pointer active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
                isSelected
                  ? "bg-emerald-50/70 border-emerald-500 ring-2 ring-emerald-500/20 shadow-xs"
                  : "bg-slate-50/50 hover:bg-slate-50 hover:border-slate-300 border-slate-200/80"
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-2xl">{persona.icon}</span>
                {isSelected && (
                  <span className="w-2 h-2 rounded-full bg-emerald-600" />
                )}
              </div>
              <h3 className="text-xs font-bold text-slate-900 mb-0.5">
                {label}
              </h3>
              <p className="text-[11px] text-slate-500 leading-snug line-clamp-2">
                {description}
              </p>
            </button>
          );
        })}
      </div>

      {/* Secondary Household Setup: Air Purifier, Commute Mode, Health Risks */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-5 rounded-xl bg-slate-50/80 border border-slate-200/70 mb-6">
        {/* Air Purifier Toggle */}
        <div className="flex flex-col justify-between">
          <label className="text-xs font-medium text-slate-700 mb-2 flex items-center gap-1.5">
            <Wind className="w-3.5 h-3.5 text-slate-500" />
            <span>{t.profile.purifierLabel}</span>
          </label>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              aria-label="Have Air Purifier: Yes"
              onClick={() => onChange({ hasAirPurifier: true })}
              className={`min-h-[44px] px-3 text-xs font-medium rounded-lg border transition-all duration-150 ease-out cursor-pointer active:scale-[0.98] ${
                profile.hasAirPurifier
                  ? "bg-slate-900 text-white border-slate-900 shadow-2xs font-semibold"
                  : "bg-white text-slate-700 border-slate-200 hover:bg-slate-100"
              }`}
            >
              {t.profile.purifierYes}
            </button>
            <button
              type="button"
              aria-label="Have Air Purifier: No"
              onClick={() => onChange({ hasAirPurifier: false })}
              className={`min-h-[44px] px-3 text-xs font-medium rounded-lg border transition-all duration-150 ease-out cursor-pointer active:scale-[0.98] ${
                !profile.hasAirPurifier
                  ? "bg-slate-900 text-white border-slate-900 shadow-2xs font-semibold"
                  : "bg-white text-slate-700 border-slate-200 hover:bg-slate-100"
              }`}
            >
              {t.profile.purifierNo}
            </button>
          </div>
        </div>

        {/* Primary Commute Mode (44px min touch target) */}
        <div className="flex flex-col justify-between">
          <label htmlFor="commute-select" className="text-xs font-medium text-slate-700 mb-2 flex items-center gap-1.5">
            <Car className="w-3.5 h-3.5 text-slate-500" />
            <span>{t.profile.commuteLabel}</span>
          </label>
          <div className="relative">
            <select
              id="commute-select"
              aria-label={t.profile.commuteLabel}
              value={profile.commuteMode}
              onChange={(e) => onChange({ commuteMode: e.target.value })}
              className="w-full min-h-[44px] appearance-none bg-white border border-slate-200 text-slate-800 text-xs font-medium rounded-lg px-3.5 pr-8 hover:border-slate-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 cursor-pointer"
            >
              {COMMUTE_MODES.map((mode) => (
                <option key={mode.id} value={mode.id}>
                  {t.profile.commuteModes[mode.id] || mode.label}
                </option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2.5 text-slate-400">
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 20 20">
                <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
              </svg>
            </div>
          </div>
        </div>

        {/* Health Risk Quick Add (44px min touch targets) */}
        <div>
          <label className="text-xs font-medium text-slate-700 mb-2 flex items-center gap-1.5">
            <HeartPulse className="w-3.5 h-3.5 text-slate-500" />
            <span>{t.profile.healthLabel}</span>
          </label>
          <div className="flex flex-wrap gap-2">
            {[
              { id: "Asthma", label: t.profile.healthOptions["Asthma"] || "Asthma" },
              { id: "Heart condition", label: t.profile.healthOptions["Heart condition"] || "Heart Condition" },
              { id: "Dust allergy", label: t.profile.healthOptions["Dust allergy"] || "Dust Allergy" },
            ].map(({ id, label }) => {
              const isAdded = profile.healthConditions.includes(id);
              return (
                <button
                  key={id}
                  type="button"
                  aria-label={`Toggle health condition: ${label}`}
                  onClick={() => {
                    const updated = isAdded
                      ? profile.healthConditions.filter((c) => c !== id)
                      : [...profile.healthConditions, id];
                    onChange({ healthConditions: updated });
                  }}
                  className={`min-h-[44px] text-xs px-3 py-2 rounded-lg font-medium border transition-all duration-150 ease-out cursor-pointer active:scale-[0.98] ${
                    isAdded
                      ? "bg-rose-50 text-rose-800 border-rose-300 font-semibold"
                      : "bg-white text-slate-600 border-slate-200 hover:bg-slate-100"
                  }`}
                >
                  {isAdded ? "✓ " : "+ "}
                  {label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Planned Errands & Trip Chaining */}
      <div className="mb-6">
        <label className="text-xs font-medium text-slate-700 mb-1.5 block">
          {t.profile.errandsLabel}
        </label>
        <div className="flex items-center gap-2 mb-2">
          <input
            type="text"
            value={newErrand}
            onChange={(e) => setNewErrand(e.target.value)}
            placeholder={t.profile.errandPlaceholder}
            className="flex-1 min-h-[44px] bg-slate-50 border border-slate-200 text-slate-800 text-xs rounded-lg px-3.5 focus:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                handleAddErrand(e);
              }
            }}
          />
          <button
            type="button"
            aria-label="Add planned errand"
            onClick={handleAddErrand}
            className="min-h-[44px] px-4 bg-slate-800 hover:bg-slate-900 text-white text-xs font-medium rounded-lg flex items-center gap-1.5 transition-all duration-150 ease-out cursor-pointer active:scale-[0.98]"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{t.profile.addBtn}</span>
          </button>
        </div>

        {profile.plannedErrands.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-2">
            {profile.plannedErrands.map((errand, idx) => (
              <span
                key={idx}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs bg-slate-100 text-slate-800 border border-slate-200"
              >
                <span>{errand}</span>
                <button
                  type="button"
                  aria-label={`Remove errand: ${errand}`}
                  onClick={() => handleRemoveErrand(idx)}
                  className="hover:text-rose-600 transition-colors cursor-pointer"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>
        )}
      </div>

      {/* SINGLE PRIMARY CTA (Tactile, high contrast, WCAG AA, 44px+ height) */}
      <button
        type="button"
        aria-label="Generate personalized smog navigation plan"
        onClick={onGenerate}
        disabled={isGenerating}
        className="w-full min-h-[48px] py-3.5 px-6 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm shadow-sm flex items-center justify-center gap-2 transition-all duration-150 ease-out active:scale-[0.98] disabled:opacity-50 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2"
      >
        <Wind className={`w-4 h-4 text-emerald-400 ${isGenerating ? "animate-spin" : ""}`} />
        <span>
          {isGenerating
            ? t.profile.generatingBtn
            : t.profile.generateBtn}
        </span>
        {!isGenerating && <ArrowRight className="w-4 h-4 opacity-70" />}
      </button>
    </section>
  );
};
