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
        {children}
      </body>
    </html>
  );
}
