"use client";

import React, { useState, useEffect, useCallback } from "react";
import { Header } from "@/components/Header";
import { QuickDemoBar } from "@/components/QuickDemoBar";
import { LiveTelemetryBar } from "@/components/LiveTelemetryBar";
import { HourlyForecastBar } from "@/components/HourlyForecastBar";
import { PersonaSelector } from "@/components/PersonaSelector";
import { RoutinePlanner } from "@/components/RoutinePlanner";
import { IndoorOptimizer } from "@/components/IndoorOptimizer";
import { ImpactJustification } from "@/components/ImpactJustification";
import { ActionChecklist } from "@/components/ActionChecklist";
import { DEMO_SCENARIOS } from "@/lib/constants";
import type { AirQualityData, UserProfile, LanguageCode } from "@/lib/types";
import type { Recommendation } from "@/lib/schema";
import { ArrowUpCircle, CheckCircle } from "lucide-react";

export default function Home() {
  const [profile, setProfile] = useState<UserProfile>({
    persona: "family",
    city: "Delhi",
    hasAirPurifier: true,
    commuteMode: "car",
    healthConditions: [],
    plannedErrands: ["School drop-off at 8 AM", "Evening grocery run at 5 PM"],
    language: "en",
  });

  const [airQuality, setAirQuality] = useState<AirQualityData | null>(null);
  const [recommendation, setRecommendation] = useState<Recommendation | null>(null);
  const [isLoadingAQI, setIsLoadingAQI] = useState<boolean>(false);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [activeScenarioId, setActiveScenarioId] = useState<string>("");

  // Fetch real-time environmental telemetry for selected city
  const loadAirQuality = useCallback(async (cityName: string) => {
    setIsLoadingAQI(true);
    try {
      const res = await fetch(`/api/air-quality?city=${encodeURIComponent(cityName)}`);
      if (!res.ok) throw new Error("Failed to retrieve telemetry");
      const data: AirQualityData = await res.json();
      setAirQuality(data);
      return data;
    } catch (err) {
      console.error("Telemetry fetch error:", err);
      return null;
    } finally {
      setIsLoadingAQI(false);
    }
  }, []);

  // Request GenAI recommendations across 3 pillars (ONLY triggered on user button click)
  const generatePlan = useCallback(async (currentProfile = profile, currentAQI = airQuality) => {
    if (!currentAQI) return;
    setIsGenerating(true);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ profile: currentProfile, airQuality: currentAQI }),
      });
      if (!res.ok) throw new Error("Generation failed");
      const plan: Recommendation = await res.json();
      setRecommendation(plan);
    } catch (err) {
      console.error("Plan generation error:", err);
    } finally {
      setIsGenerating(false);
    }
  }, [profile, airQuality]);

  // Initial load: ONLY load live sensor data, do NOT auto-generate AI plan
  useEffect(() => {
    loadAirQuality(profile.city);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Handle Evaluator 1-Click Demo Scenarios (Pre-fills inputs without auto-submitting)
  const handleSelectScenario = async (scenario: (typeof DEMO_SCENARIOS)[number]) => {
    setActiveScenarioId(scenario.id);
    setRecommendation(null); // Clear previous plan
    const updatedProfile: UserProfile = {
      ...profile,
      city: scenario.city,
      persona: scenario.persona,
      hasAirPurifier: scenario.hasAirPurifier,
      commuteMode: scenario.commuteMode,
      healthConditions: [...scenario.healthConditions],
      plannedErrands: [...scenario.plannedErrands],
    };
    setProfile(updatedProfile);
    await loadAirQuality(scenario.city);
  };

  return (
    <main className="min-h-screen flex flex-col bg-slate-50 text-slate-900 pb-16">
      <Header
        selectedCity={profile.city}
        onCityChange={(city) => {
          setProfile((p) => ({ ...p, city }));
          setRecommendation(null);
          loadAirQuality(city);
        }}
        selectedLanguage={profile.language}
        onLanguageChange={(lang: LanguageCode) => setProfile((p) => ({ ...p, language: lang }))}
        onRefresh={() => loadAirQuality(profile.city)}
        isLoading={isLoadingAQI}
      />

      <QuickDemoBar onSelectScenario={handleSelectScenario} activeScenarioId={activeScenarioId} />

      {/* Primary Workspace Container (Enforcing 8pt rhythm & max-w-5xl for scannability) */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-8 flex-1 w-full">
        {/* Section 1: Real-Time Environmental Situation */}
        <section aria-label="Current Air Quality Situation" className="space-y-4">
          <LiveTelemetryBar data={airQuality} isLoading={isLoadingAQI} />

          {airQuality?.hourlyForecast && (
            <HourlyForecastBar forecast={airQuality.hourlyForecast} />
          )}
        </section>

        {/* Section 2: User Persona & Routine Config */}
        <PersonaSelector
          profile={profile}
          onChange={(patch) => {
            setProfile((p) => ({ ...p, ...patch }));
            setActiveScenarioId("");
          }}
          onGenerate={() => generatePlan(profile, airQuality)}
          isGenerating={isGenerating}
        />

        {/* Section 3: Generated 3-Pillar Plan */}
        {recommendation ? (
          <section aria-label="Generated Smog Navigation Plan" className="space-y-8 animate-fade-in pt-4">
            <div className="flex items-center justify-between p-4 rounded-xl bg-slate-900 text-white">
              <div className="flex items-center gap-2.5">
                <CheckCircle className="w-5 h-5 text-emerald-400" />
                <span className="text-sm font-semibold tracking-tight">
                  Personalized 3-Pillar Smog Navigation Plan for {profile.city}
                </span>
              </div>
              <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-slate-800 text-emerald-400 border border-slate-700">
                Grounded Telemetry
              </span>
            </div>

            <RoutinePlanner data={recommendation.dailyRoutines} />
            <IndoorOptimizer data={recommendation.indoorGuidance} />
            <ImpactJustification data={recommendation.impactMetrics} />
            <ActionChecklist
              items={recommendation.actionChecklist}
              city={profile.city}
              aqi={airQuality?.aqi ?? 0}
            />
          </section>
        ) : !isGenerating ? (
          <div className="p-8 rounded-2xl border border-dashed border-slate-300/80 bg-white/60 text-center">
            <ArrowUpCircle className="w-8 h-8 text-slate-400 mx-auto mb-2 opacity-70" />
            <h4 className="text-sm font-semibold text-slate-800 mb-1">
              Ready to generate your personalized navigation plan?
            </h4>
            <p className="text-xs text-slate-500 max-w-prose mx-auto">
              Select or review your household profile above, then click <strong>&quot;Generate My Smog Navigation Plan&quot;</strong> to receive actionable daily routines, purifier guidance, and health justifications.
            </p>
          </div>
        ) : null}
      </div>
    </main>
  );
}
