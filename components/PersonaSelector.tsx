"use client";

import React, { useState } from "react";
import { Users, User, Briefcase, GraduationCap, Wind, Car, HeartPulse, Plus, X } from "lucide-react";
import { PERSONAS, COMMUTE_MODES } from "@/lib/constants";
import type { PersonaId, UserProfile } from "@/lib/types";

interface PersonaSelectorProps {
  profile: UserProfile;
  onChange: (updated: Partial<UserProfile>) => void;
  onGenerate: () => void;
  isGenerating: boolean;
}

export const PersonaSelector: React.FC<PersonaSelectorProps> = ({
  profile,
  onChange,
  onGenerate,
  isGenerating,
}) => {
  const [newErrand, setNewErrand] = useState("");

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
      className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs"
    >
      <div className="flex items-center justify-between gap-3 mb-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900">
            Step 1: Your Lifestyle & Vulnerability Profile
          </h2>
          <p className="text-xs text-slate-500">
            Recommendations adjust dynamically to protect your specific household
          </p>
        </div>
        <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-100 text-slate-700">
          Personalized AI Logic
        </span>
      </div>

      {/* 4 Persona Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
        {PERSONAS.map((persona) => {
          const isSelected = profile.persona === persona.id;
          return (
            <button
              key={persona.id}
              type="button"
              aria-label={`Select persona: ${persona.label}`}
              onClick={() => onChange({ persona: persona.id })}
              className={`p-4 rounded-xl text-left transition-all border ${
                isSelected
                  ? "bg-emerald-50/70 border-emerald-500 ring-2 ring-emerald-500/20 shadow-xs"
                  : "bg-slate-50/50 hover:bg-slate-50 border-slate-200/80 hover:border-slate-300"
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-2xl">{persona.icon}</span>
                {isSelected && (
                  <span className="w-2 h-2 rounded-full bg-emerald-600" />
                )}
              </div>
              <h3 className="text-sm font-bold text-slate-900 mb-1">
                {persona.label}
              </h3>
              <p className="text-xs text-slate-500 leading-snug line-clamp-2">
                {persona.description}
              </p>
            </button>
          );
        })}
      </div>

      {/* Household & Commute Attributes */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200/70 mb-5">
        {/* Air Purifier Toggle */}
        <div className="flex flex-col justify-between">
          <label className="text-xs font-semibold text-slate-700 mb-1.5 flex items-center gap-1.5">
            <Wind className="w-3.5 h-3.5 text-slate-500" />
            <span>Air Purifier at Home</span>
          </label>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              aria-label="Have Air Purifier: Yes"
              onClick={() => onChange({ hasAirPurifier: true })}
              className={`py-1.5 px-3 text-xs font-semibold rounded-lg border transition-all ${
                profile.hasAirPurifier
                  ? "bg-emerald-600 text-white border-emerald-600 shadow-2xs"
                  : "bg-white text-slate-700 border-slate-200 hover:bg-slate-100"
              }`}
            >
              Yes, Active
            </button>
            <button
              type="button"
              aria-label="Have Air Purifier: No"
              onClick={() => onChange({ hasAirPurifier: false })}
              className={`py-1.5 px-3 text-xs font-semibold rounded-lg border transition-all ${
                !profile.hasAirPurifier
                  ? "bg-emerald-600 text-white border-emerald-600 shadow-2xs"
                  : "bg-white text-slate-700 border-slate-200 hover:bg-slate-100"
              }`}
            >
              No (DIY Hacks)
            </button>
          </div>
        </div>

        {/* Primary Commute Mode */}
        <div>
          <label htmlFor="commute-select" className="text-xs font-semibold text-slate-700 mb-1.5 flex items-center gap-1.5">
            <Car className="w-3.5 h-3.5 text-slate-500" />
            <span>Daily Commute Mode</span>
          </label>
          <select
            id="commute-select"
            aria-label="Select Commute Mode"
            value={profile.commuteMode}
            onChange={(e) => onChange({ commuteMode: e.target.value })}
            className="w-full bg-white border border-slate-200 text-slate-800 text-xs font-medium rounded-lg px-3 py-2 hover:border-slate-300 focus:outline-hidden focus:ring-2 focus:ring-emerald-500 cursor-pointer"
          >
            {COMMUTE_MODES.map((mode) => (
              <option key={mode.id} value={mode.id}>
                {mode.label}
              </option>
            ))}
          </select>
        </div>

        {/* Health Risk Quick Add */}
        <div>
          <label className="text-xs font-semibold text-slate-700 mb-1.5 flex items-center gap-1.5">
            <HeartPulse className="w-3.5 h-3.5 text-slate-500" />
            <span>Health Preconditions</span>
          </label>
          <div className="flex flex-wrap gap-1.5">
            {["Asthma", "Heart Condition", "Infant / Toddler"].map((cond) => {
              const isAdded = profile.healthConditions.includes(cond);
              return (
                <button
                  key={cond}
                  type="button"
                  aria-label={`Toggle health condition: ${cond}`}
                  onClick={() => {
                    const updated = isAdded
                      ? profile.healthConditions.filter((c) => c !== cond)
                      : [...profile.healthConditions, cond];
                    onChange({ healthConditions: updated });
                  }}
                  className={`text-[11px] px-2 py-1 rounded-md font-medium border transition-colors ${
                    isAdded
                      ? "bg-rose-100 text-rose-800 border-rose-300 font-semibold"
                      : "bg-white text-slate-600 border-slate-200 hover:bg-slate-100"
                  }`}
                >
                  {isAdded ? "✓ " : "+ "}
                  {cond}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Planned Errands (Pillar 1 Trip Chaining Input) */}
      <div className="mb-5">
        <label className="text-xs font-semibold text-slate-700 mb-1.5 block">
          Today&apos;s Planned Trips &amp; Errands (for AI Trip Chaining &amp; Emission Optimization)
        </label>
        <div className="flex items-center gap-2 mb-2">
          <input
            type="text"
            value={newErrand}
            onChange={(e) => setNewErrand(e.target.value)}
            placeholder="e.g. School drop at 8 AM, Evening grocery pickup, Pharmacy run..."
            className="flex-1 bg-slate-50 border border-slate-200 text-slate-800 text-xs rounded-lg px-3 py-2 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-emerald-500"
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
            className="px-3 py-2 bg-slate-800 hover:bg-slate-900 text-white text-xs font-semibold rounded-lg flex items-center gap-1 transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Trip</span>
          </button>
        </div>

        {profile.plannedErrands.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-2">
            {profile.plannedErrands.map((errand, idx) => (
              <span
                key={idx}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs bg-emerald-50 text-emerald-800 border border-emerald-200"
              >
                <span>{errand}</span>
                <button
                  type="button"
                  aria-label={`Remove errand: ${errand}`}
                  onClick={() => handleRemoveErrand(idx)}
                  className="hover:text-rose-600 transition-colors"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Main Action Call to Action Button */}
      <button
        type="button"
        aria-label="Generate personalized smog navigation plan"
        onClick={onGenerate}
        disabled={isGenerating}
        className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 hover:from-emerald-700 hover:to-cyan-700 text-white font-bold text-sm shadow-md shadow-emerald-600/20 flex items-center justify-center gap-2 transition-all disabled:opacity-50 cursor-pointer"
      >
        <Wind className={`w-4 h-4 ${isGenerating ? "animate-spin" : ""}`} />
        <span>
          {isGenerating
            ? "Analyzing Live Telemetry & Generating Navigation Plan..."
            : "Generate My Smog Navigation Plan"}
        </span>
      </button>
    </section>
  );
};
