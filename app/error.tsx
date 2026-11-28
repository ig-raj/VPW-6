"use client";

import React, { useEffect } from "react";
import { AlertTriangle, RefreshCw } from "lucide-react";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("VayuMitra caught an error:", error);
  }, [error]);

  return (
    <div
      role="alert"
      className="min-h-screen flex flex-col items-center justify-center p-6 bg-slate-50 text-center"
    >
      <div className="w-14 h-14 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center mb-4">
        <AlertTriangle className="w-7 h-7" />
      </div>
      <h2 className="text-lg font-bold text-slate-900 mb-1">
        Environmental Telemetry Sync Interrupted
      </h2>
      <p className="text-xs text-slate-500 max-w-md mb-4">
        {error.message || "An unexpected error occurred while fetching air quality data."}
      </p>
      <button
        type="button"
        onClick={() => reset()}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition-colors"
      >
        <RefreshCw className="w-3.5 h-3.5" />
        <span>Try Again</span>
      </button>
    </div>
  );
}
