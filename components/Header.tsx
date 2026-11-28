"use client";

import React from "react";
import { Wind, ShieldAlert, Sparkles, Globe, RefreshCw } from "lucide-react";
import { SUPPORTED_LANGUAGES, INDIAN_CITIES } from "@/lib/constants";
import type { LanguageCode } from "@/lib/types";

interface HeaderProps {
  selectedCity: string;
  onCityChange: (city: string) => void;
  selectedLanguage: LanguageCode;
  onLanguageChange: (lang: LanguageCode) => void;
  onRefresh: () => void;
  isLoading: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  selectedCity,
  onCityChange,
  selectedLanguage,
  onLanguageChange,
  onRefresh,
  isLoading,
}) => {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-white/90 border-b border-slate-200 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-3">
        {/* Logo and Brand Title */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 via-teal-600 to-cyan-500 flex items-center justify-center text-white shadow-md shadow-emerald-500/20">
            <Wind className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold tracking-tight text-slate-900">
                VayuMitra <span className="text-emerald-600 font-medium text-base">(वायुमित्र)</span>
              </h1>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                Live Sensor Sync
              </span>
            </div>
            <p className="text-xs text-slate-500">
              Urban Air Quality & Smog Navigation Assistant • Hack2Skill Challenge 6
            </p>
          </div>
        </div>

        {/* Right Controls: City Selector, Language Selector, Refresh */}
        <div className="flex items-center gap-2.5 flex-wrap">
          {/* City Selector */}
          <div className="relative">
            <label htmlFor="city-select" className="sr-only">Select Indian City</label>
            <select
              id="city-select"
              aria-label="Select City"
              value={selectedCity}
              onChange={(e) => onCityChange(e.target.value)}
              className="appearance-none bg-slate-50 border border-slate-200 text-slate-800 text-sm font-medium rounded-lg px-3 py-1.5 pr-8 hover:bg-slate-100 transition-colors focus:outline-hidden focus:ring-2 focus:ring-emerald-500 cursor-pointer"
            >
              {INDIAN_CITIES.map((city) => (
                <option key={city.name} value={city.name}>
                  📍 {city.name}
                </option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-slate-500">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
              </svg>
            </div>
          </div>

          {/* Language Selector */}
          <div className="flex items-center bg-slate-100 p-0.5 rounded-lg border border-slate-200">
            {SUPPORTED_LANGUAGES.map((lang) => (
              <button
                key={lang.code}
                type="button"
                aria-label={`Switch language to ${lang.label}`}
                onClick={() => onLanguageChange(lang.code)}
                className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-all ${
                  selectedLanguage === lang.code
                    ? "bg-white text-slate-900 shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {lang.nativeLabel}
              </button>
            ))}
          </div>

          {/* Refresh Sensor Data Button */}
          <button
            type="button"
            aria-label="Refresh real-time air quality data"
            onClick={onRefresh}
            disabled={isLoading}
            className="p-1.5 text-slate-600 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors border border-slate-200 disabled:opacity-50"
            title="Refresh Live Sensor Data"
          >
            <RefreshCw className={`w-4 h-4 ${isLoading ? "animate-spin text-emerald-600" : ""}`} />
          </button>
        </div>
      </div>
    </header>
  );
};
