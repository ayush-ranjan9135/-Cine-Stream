"use client";

import React from "react";
import { Film } from "lucide-react";

export default function Loading() {
  return (
    <div className="w-full min-h-[70vh] flex flex-col items-center justify-center relative bg-[#040406]">
      {/* Glow lights */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 glow-spot-red opacity-50" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 glow-spot-purple opacity-30" />

      <div className="relative flex flex-col items-center space-y-6 z-10">
        {/* Pulsing Logo Circle */}
        <div className="relative flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-tr from-primary to-rose-500 shadow-[0_0_30px_rgba(225,29,72,0.3)] animate-pulse-slow">
          <Film className="w-8 h-8 text-white" />
        </div>
        
        <div className="space-y-1 text-center">
          <h3 className="text-sm font-black tracking-widest text-zinc-400 uppercase">
            Loading Cinematic Feeds
          </h3>
          <p className="text-[10px] text-zinc-600 font-semibold uppercase tracking-wider animate-pulse">
            Connecting TMDB Oracle
          </p>
        </div>
      </div>
    </div>
  );
}
