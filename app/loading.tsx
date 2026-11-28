import React from "react";
import { Wind } from "lucide-react";

export default function Loading() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-slate-50">
      <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-emerald-600 via-teal-600 to-cyan-500 flex items-center justify-center text-white shadow-xl shadow-emerald-500/20 mb-4 animate-bounce">
        <Wind className="w-7 h-7" />
      </div>
      <h2 className="text-base font-bold text-slate-800 mb-1">
        Loading VayuMitra...
      </h2>
      <p className="text-xs text-slate-500">
        Connecting to CPCB environmental monitoring stations...
      </p>
    </div>
  );
}
