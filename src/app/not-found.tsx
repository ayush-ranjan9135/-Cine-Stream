"use client";

import React from "react";
import Link from "next/link";
import { Compass, Film, AlertCircle } from "lucide-react";

export default function NotFound() {
  return (
    <div className="w-full min-h-screen bg-[#040406] flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 glow-spot-red opacity-45" />

      <div className="max-w-md w-full text-center space-y-6 p-8 md:p-10 rounded-3xl glass-panel border border-white/5 shadow-2xl relative z-10">
        <div className="w-20 h-20 mx-auto rounded-3xl bg-zinc-950 border border-zinc-900 flex items-center justify-center text-primary shadow-[0_0_30px_rgba(225,29,72,0.15)] relative">
          <Film size={32} className="text-zinc-700" />
          <AlertCircle size={20} className="absolute -top-1 -right-1 text-primary animate-pulse" />
        </div>

        <div className="space-y-2">
          <h1 className="text-4xl font-black text-white tracking-tight leading-none">404</h1>
          <h2 className="text-xl font-extrabold text-zinc-200">Lost in the Archives</h2>
          <p className="text-sm text-zinc-400 leading-relaxed max-w-xs mx-auto">
            The page you are looking for has been cut from the final reel. It may have moved or no longer exists.
          </p>
        </div>

        <div className="pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-primary hover:bg-rose-600 text-white font-extrabold text-sm transition-all shadow-[0_5px_15px_rgba(225,29,72,0.3)] hover:scale-[1.02] group"
          >
            <Compass size={15} className="group-hover:rotate-45 transition-transform duration-300" />
            <span>Return to Discovery</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
