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
  const [activeScenarioId, setActiveScenarioId] = useState<string>("delhi-family");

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

  // Request GenAI recommendations across 3 pillars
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

  // Initial load
  useEffect(() => {
    loadAirQuality(profile.city).then((data) => {
      if (data) generatePlan(profile, data);
    });
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Handle Evaluator 1-Click Demo Scenarios
  const handleSelectScenario = async (scenario: (typeof DEMO_SCENARIOS)[number]) => {
    setActiveScenarioId(scenario.id);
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
    const freshAQI = await loadAirQuality(scenario.city);
    if (freshAQI) generatePlan(updatedProfile, freshAQI);
  };

  return (
    <main className="min-h-screen flex flex-col bg-slate-50 text-slate-900 pb-12">
      <Header
        selectedCity={profile.city}
        onCityChange={(city) => {
          setProfile((p) => ({ ...p, city }));
          loadAirQuality(city).then((data) => data && generatePlan({ ...profile, city }, data));
        }}
        selectedLanguage={profile.language}
        onLanguageChange={(lang: LanguageCode) => setProfile((p) => ({ ...p, language: lang }))}
        onRefresh={() => loadAirQuality(profile.city).then((data) => data && generatePlan(profile, data))}
        isLoading={isLoadingAQI}
      />

      <QuickDemoBar onSelectScenario={handleSelectScenario} activeScenarioId={activeScenarioId} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6 space-y-6 flex-1 w-full">
        <LiveTelemetryBar data={airQuality} isLoading={isLoadingAQI} />

        {airQuality?.hourlyForecast && (
          <HourlyForecastBar forecast={airQuality.hourlyForecast} />
        )}

        <PersonaSelector
          profile={profile}
          onChange={(patch) => setProfile((p) => ({ ...p, ...patch }))}
          onGenerate={() => generatePlan(profile, airQuality)}
          isGenerating={isGenerating}
        />

        {recommendation && (
          <section aria-label="Generated Smog Navigation Plan" className="space-y-6 animate-fade-in">
            <RoutinePlanner data={recommendation.dailyRoutines} />
            <IndoorOptimizer data={recommendation.indoorGuidance} />
            <ImpactJustification data={recommendation.impactMetrics} />
            <ActionChecklist
              items={recommendation.actionChecklist}
              city={profile.city}
              aqi={airQuality?.aqi ?? 0}
            />
          </section>
        )}
      </div>
    </main>
  );
}
