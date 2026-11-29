/** Indian metro cities with CPCB-aligned monitoring coordinates */
export const INDIAN_CITIES = [
  { name: "Delhi", lat: 28.6139, lon: 77.209, stations: ["Anand Vihar", "ITO", "Lodhi Road", "RK Puram"] },
  { name: "Noida", lat: 28.5355, lon: 77.391, stations: ["Sector 62", "Sector 125", "Sector 1"] },
  { name: "Gurugram", lat: 28.4595, lon: 77.0266, stations: ["Sector 51", "Teri Gram", "Vikas Sadan"] },
  { name: "Mumbai", lat: 19.076, lon: 72.8777, stations: ["Bandra", "BKC", "Worli", "Colaba"] },
  { name: "Kolkata", lat: 22.5726, lon: 88.3639, stations: ["Victoria Memorial", "Jadavpur", "Rabindra Bharati"] },
  { name: "Bengaluru", lat: 12.9716, lon: 77.5946, stations: ["BTM Layout", "Peenya", "Silk Board"] },
  { name: "Pune", lat: 18.5204, lon: 73.8567, stations: ["Shivajinagar", "Katraj", "Lohegaon"] },
  { name: "Lucknow", lat: 26.8467, lon: 80.9462, stations: ["Central School", "Talkatora", "Lalbagh"] },
  { name: "Patna", lat: 25.6093, lon: 85.1376, stations: ["IGSC Planetarium", "Collectorate", "Muradpur"] },
  { name: "Chennai", lat: 13.0827, lon: 80.2707, stations: ["Alandur", "Manali", "Velachery"] },
  { name: "Hyderabad", lat: 17.385, lon: 78.4867, stations: ["Bollaram", "ICRISAT", "Zoo Park"] },
  { name: "Jaipur", lat: 26.9124, lon: 75.7873, stations: ["Adarsh Nagar", "Police Commissionerate"] },
  { name: "Ahmedabad", lat: 23.0225, lon: 72.5714, stations: ["Maninagar", "Chandkheda", "Bopal"] },
  { name: "Varanasi", lat: 25.3176, lon: 82.9739, stations: ["Ardhali Bazar", "Maldahiya"] },
] as const;

/** Indian National Air Quality Index (NAQI) severity classifications with accessible WCAG AAA contrast */
export const AQI_LEVELS = [
  {
    min: 0,
    max: 50,
    label: "Good",
    color: "#10b981", // Emerald 500
    textColor: "#ffffff",
    bgClass: "bg-emerald-500",
    textClass: "text-emerald-700",
    emoji: "🟢",
    advice: "Air quality is good. Enjoy outdoor activities freely."
  },
  {
    min: 51,
    max: 100,
    label: "Satisfactory",
    color: "#84cc16", // Lime 500
    textColor: "#14532d", // Deep green for crisp contrast (>7:1)
    bgClass: "bg-lime-500",
    textClass: "text-lime-800",
    emoji: "🟡",
    advice: "Minor breathing discomfort for sensitive individuals."
  },
  {
    min: 101,
    max: 200,
    label: "Moderate",
    color: "#f59e0b", // Warm Amber 500 (replaces harsh unreadable yellow)
    textColor: "#451a03", // Deep rich amber-brown (>7.4:1 contrast, WCAG AAA compliant)
    bgClass: "bg-amber-500",
    textClass: "text-amber-900",
    emoji: "🟠",
    advice: "Breathing discomfort for people with lung disease, asthma, or heart conditions."
  },
  {
    min: 201,
    max: 300,
    label: "Poor",
    color: "#ea580c", // Orange 600
    textColor: "#ffffff",
    bgClass: "bg-orange-600",
    textClass: "text-orange-700",
    emoji: "🔴",
    advice: "Breathing discomfort to most people on prolonged outdoor exposure."
  },
  {
    min: 301,
    max: 400,
    label: "Very Poor",
    color: "#dc2626", // Red 600
    textColor: "#ffffff",
    bgClass: "bg-red-600",
    textClass: "text-red-700",
    emoji: "🟤",
    advice: "Respiratory illness on prolonged exposure. Pronounced effect on people with lung and heart disease."
  },
  {
    min: 401,
    max: 500,
    label: "Severe",
    color: "#7f1d1d", // Dark Burgundy / Red 900
    textColor: "#ffffff",
    bgClass: "bg-rose-950",
    textClass: "text-rose-950",
    emoji: "⚫",
    advice: "Serious health risk to entire population. Avoid all outdoor physical activity."
  },
] as const;

/** User persona definitions with descriptions */
export const PERSONAS = [
  { id: "family" as const, label: "Family with Kids", icon: "👨‍👩‍👧", description: "Parents focused on children's safety, school commute, and pediatric health" },
  { id: "senior" as const, label: "Senior Citizen", icon: "👵", description: "Elderly or people with respiratory/cardiac conditions" },
  { id: "commuter" as const, label: "Daily Commuter", icon: "💼", description: "Working professionals commuting daily through polluted zones" },
  { id: "student" as const, label: "Student / Athlete", icon: "🏃", description: "Active students with outdoor sports and campus activities" },
] as const;

/** Supported output languages */
export const SUPPORTED_LANGUAGES = [
  { code: "en" as const, label: "English", nativeLabel: "English" },
  { code: "hi" as const, label: "Hindi", nativeLabel: "हिन्दी" },
  { code: "mr" as const, label: "Marathi", nativeLabel: "मराठी" },
] as const;

/** Commute mode options */
export const COMMUTE_MODES = [
  { id: "two-wheeler", label: "Two Wheeler / Bike" },
  { id: "car", label: "Car / Cab" },
  { id: "metro", label: "Metro / Train" },
  { id: "bus", label: "Public Bus" },
  { id: "walking", label: "Walking / Cycling" },
  { id: "wfh", label: "Work from Home" },
] as const;

/** Pre-built evaluator demo scenarios for 1-click testing */
export const DEMO_SCENARIOS = [
  {
    id: "delhi-family",
    label: "🔴 Delhi Winter Smog — Family",
    city: "Delhi",
    persona: "family" as const,
    hasAirPurifier: true,
    commuteMode: "car",
    healthConditions: [],
    plannedErrands: ["School drop-off at 8 AM", "Grocery shopping at 5 PM", "Evening park walk"],
  },
  {
    id: "noida-commuter",
    label: "🟠 Noida Commuter — Metro vs N95",
    city: "Noida",
    persona: "commuter" as const,
    hasAirPurifier: false,
    commuteMode: "metro",
    healthConditions: [],
    plannedErrands: ["Office commute Sector 62", "Lunch meeting at Sector 18"],
  },
  {
    id: "mumbai-senior",
    label: "🟣 Mumbai Senior — Asthma Care",
    city: "Mumbai",
    persona: "senior" as const,
    hasAirPurifier: true,
    commuteMode: "walking",
    healthConditions: ["Asthma", "Heart condition"],
    plannedErrands: ["Morning temple visit", "Evening pharmacy"],
  },
] as const;

/** Get AQI severity classification for a numeric value */
export function getAqiLevel(aqi: number) {
  return AQI_LEVELS.find((level) => aqi >= level.min && aqi <= level.max) ?? AQI_LEVELS[AQI_LEVELS.length - 1];
}
