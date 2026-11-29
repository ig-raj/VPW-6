import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VayuMitra (वायुमित्र) — Urban Air Quality Assistant",
  description:
    "GenAI-powered urban air quality assistant helping Indian families and communities navigate severe winter smog with low-emission routines, indoor air hacks, and medical justifications.",
  keywords: [
    "air quality",
    "CPCB",
    "AQI India",
    "winter smog",
    "Delhi AQI",
    "smog navigation",
    "air purifier optimization",
    "VayuMitra",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen flex flex-col bg-slate-50 text-slate-900 selection:bg-emerald-100 selection:text-emerald-900">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-slate-900 focus:text-white focus:font-semibold focus:text-xs focus:rounded-lg focus:shadow-xl focus:ring-2 focus:ring-emerald-400"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
