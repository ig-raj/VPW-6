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

/** Indian National Air Quality Index (NAQI) severity classifications */
export const AQI_LEVELS = [
  { min: 0, max: 50, label: "Good", color: "#00e400", bgClass: "bg-green-500", textClass: "text-green-700", emoji: "🟢", advice: "Enjoy outdoor activities freely" },
  { min: 51, max: 100, label: "Satisfactory", color: "#92d050", bgClass: "bg-lime-500", textClass: "text-lime-700", emoji: "🟡", advice: "Minor discomfort for sensitive people" },
  { min: 101, max: 200, label: "Moderate", color: "#ffff00", bgClass: "bg-yellow-400", textClass: "text-yellow-700", emoji: "🟠", advice: "Discomfort for people with lung/heart disease" },
  { min: 201, max: 300, label: "Poor", color: "#ff7e00", bgClass: "bg-orange-500", textClass: "text-orange-700", emoji: "🔴", advice: "Breathing discomfort on prolonged exposure" },
  { min: 301, max: 400, label: "Very Poor", color: "#ff0000", bgClass: "bg-red-600", textClass: "text-red-700", emoji: "🟤", advice: "Respiratory illness on prolonged exposure" },
  { min: 401, max: 500, label: "Severe", color: "#7e0023", bgClass: "bg-red-900", textClass: "text-red-900", emoji: "⚫", advice: "Serious health risk — avoid all outdoor activity" },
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
