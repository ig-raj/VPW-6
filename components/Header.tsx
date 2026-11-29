"use client";

import React from "react";
import { Wind, RefreshCw } from "lucide-react";
import { SUPPORTED_LANGUAGES, INDIAN_CITIES } from "@/lib/constants";
import { getTranslations } from "@/lib/translations";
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
  const t = getTranslations(selectedLanguage);

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-white/95 border-b border-slate-200/80 shadow-2xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-3">
        {/* Logo and Brand Title */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center text-emerald-400 shadow-2xs">
            <Wind className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-bold tracking-tight text-slate-900">
                VayuMitra <span className="text-slate-500 font-normal text-sm">(वायुमित्र)</span>
              </h1>
              <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[11px] font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                {t.header.liveSensorFeed}
              </span>
            </div>
            <p className="text-xs text-slate-500">
              {t.header.brandSubtitle}
            </p>
          </div>
        </div>

        {/* Right Controls: City Selector, Language Selector, Refresh */}
        <div className="flex items-center gap-2 flex-wrap">
          {/* City Selector (44px min touch target) */}
          <div className="relative">
            <label htmlFor="city-select" className="sr-only">{t.header.selectCity}</label>
            <select
              id="city-select"
              aria-label={t.header.selectCity}
              value={selectedCity}
              onChange={(e) => onCityChange(e.target.value)}
              className="min-h-[44px] appearance-none bg-slate-50 border border-slate-200 text-slate-800 text-xs font-semibold rounded-lg px-3.5 pr-8 hover:bg-slate-100 hover:border-slate-300 transition-all duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 cursor-pointer"
            >
              {INDIAN_CITIES.map((city) => (
                <option key={city.name} value={city.name}>
                  📍 {city.name}
                </option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2.5 text-slate-400">
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 20 20">
                <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
              </svg>
            </div>
          </div>

          {/* Language Selector (44px min touch target) */}
          <div className="flex items-center bg-slate-100/90 p-1 rounded-lg border border-slate-200 min-h-[44px]">
            {SUPPORTED_LANGUAGES.map((lang) => (
              <button
                key={lang.code}
                type="button"
                aria-label={`Switch language to ${lang.label}`}
                onClick={() => onLanguageChange(lang.code)}
                className={`min-h-[36px] px-3 py-1 text-xs font-medium rounded-md transition-all duration-150 ease-out cursor-pointer ${
                  selectedLanguage === lang.code
                    ? "bg-white text-slate-900 shadow-2xs font-semibold"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {lang.nativeLabel}
              </button>
            ))}
          </div>

          {/* Refresh Sensor Data Button (44px min touch target) */}
          <button
            type="button"
            aria-label={t.header.refresh}
            onClick={onRefresh}
            disabled={isLoading}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center p-2.5 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-all duration-150 ease-out border border-slate-200 active:scale-[0.98] disabled:opacity-50 cursor-pointer"
            title={t.header.refresh}
          >
            <RefreshCw className={`w-4 h-4 ${isLoading ? "animate-spin text-emerald-600" : ""}`} />
          </button>
        </div>
      </div>
    </header>
  );
};
