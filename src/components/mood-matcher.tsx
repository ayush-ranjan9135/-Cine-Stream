"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Loader2, ArrowRight, Play, RefreshCw, Star } from "lucide-react";
import { Movie } from "@/types/movie";
import { getImageUrl } from "@/services/tmdb";
import { getReleaseYear } from "@/lib/utils";

const LOADING_PHASES = [
  "Reading your vibe...",
  "Translating mood to cinema...",
  "Consulting the cinematic archives...",
  "Retrieving movie posters...",
];

export function MoodMatcher() {
  const [mood, setMood] = useState("");
  const [result, setResult] = useState<Movie | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [loadingPhase, setLoadingPhase] = useState("");
  const [error, setError] = useState<string | null>(null);

  const startLoadingCycle = () => {
    let index = 0;
    setLoadingPhase(LOADING_PHASES[0]);
    const timer = setInterval(() => {
      index = (index + 1) % LOADING_PHASES.length;
      setLoadingPhase(LOADING_PHASES[index]);
    }, 1500);
    return timer;
  };

  const handleMatch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!mood.trim()) return;

    setIsLoading(true);
    setError(null);
    setResult(null);

    const loaderTimer = startLoadingCycle();

    try {
      const res = await fetch("/api/mood-match", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mood }),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || "The AI encountered an error matching your mood.");
      }

      const data = await res.json();
      setResult(data.movie);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Failed to find a match. Please try again.");
    } finally {
      clearInterval(loaderTimer);
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setMood("");
    setResult(null);
    setError(null);
  };

  return (
    <section id="mood-matcher" className="relative py-20 overflow-hidden border-t border-zinc-900/60 scroll-mt-20">
      
      {/* Background glow filters */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 glow-spot-red" />
      <div className="absolute top-1/3 right-1/4 -translate-y-1/2 glow-spot-purple" />

      <div className="max-w-4xl mx-auto px-4 relative z-10">
        
        {/* Title Block */}
        <div className="text-center space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/25 text-indigo-400 font-extrabold text-xs tracking-wider uppercase shadow-[0_0_15px_rgba(99,102,241,0.15)]">
            <Sparkles size={13} className="animate-pulse" />
            <span>AI recommendation engine</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white">
            What should I watch <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-rose-400 to-indigo-400">tonight?</span>
          </h2>
          <p className="text-sm md:text-base text-zinc-400 max-w-xl mx-auto">
            Describe the vibe, context, emotional weight, or specific concepts you are craving. Let the intelligence match your next obsession.
          </p>
        </div>

        <AnimatePresence mode="wait">
          {!isLoading && !result ? (
            /* Input Form Screen */
            <motion.form
              key="input-form"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              onSubmit={handleMatch}
              className="space-y-4"
            >
              <div className="relative group">
                <textarea
                  value={mood}
                  onChange={(e) => setMood(e.target.value)}
                  placeholder="Example: 'A dark, mind-bending sci-fi mystery with breathtaking visuals and existential themes...'"
                  className="w-full h-32 bg-zinc-950/65 border border-zinc-800/80 hover:border-zinc-700/80 focus:border-indigo-500/80 text-zinc-100 rounded-2xl p-5 outline-none transition-all duration-300 backdrop-blur-md text-base resize-none focus:shadow-[0_0_30px_rgba(99,102,241,0.15)]"
                  required
                />
              </div>

              {error && (
                <div className="p-4 rounded-xl bg-primary/10 border border-primary/20 text-primary text-sm font-semibold">
                  {error}
                </div>
              )}

              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={!mood.trim()}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-indigo-600 via-rose-600 to-primary text-white font-extrabold text-sm md:text-base transition-all hover:scale-[1.03] disabled:opacity-50 disabled:scale-100 shadow-[0_10px_20px_rgba(99,102,241,0.25)] hover:shadow-[0_10px_35px_rgba(225,29,72,0.3)] group"
                >
                  <span>Match My Vibe</span>
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.form>
          ) : isLoading ? (
            /* Loading State Screen */
            <motion.div
              key="loading-state"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-16 text-center space-y-6"
            >
              <div className="relative flex items-center justify-center">
                <div className="absolute w-24 h-24 rounded-full border-4 border-indigo-500/10 border-t-indigo-500 animate-spin" />
                <div className="absolute w-16 h-16 rounded-full border-4 border-rose-500/15 border-b-rose-500 animate-spin animate-reverse" />
                <Sparkles size={28} className="text-indigo-400 animate-pulse" />
              </div>
              <div className="space-y-1.5">
                <h4 className="text-lg font-bold text-zinc-100 animate-pulse-slow">
                  {loadingPhase}
                </h4>
                <p className="text-xs text-zinc-500 font-medium">Scanning metadata databases...</p>
              </div>
            </motion.div>
          ) : (
            /* Match Reveal Screen */
            <motion.div
              key="match-reveal"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ type: "spring", stiffness: 100, damping: 15 }}
              className="glass-panel border-white/5 rounded-3xl p-6 md:p-8 shadow-2xl relative"
            >
              {/* Reset/Search Again button (Top-Right) */}
              <button
                onClick={handleReset}
                className="absolute top-4 right-4 z-10 w-9 h-9 flex items-center justify-center rounded-full glass-panel hover:bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white transition-all"
                title="Search another mood"
              >
                <RefreshCw size={15} />
              </button>

              <div className="grid md:grid-cols-5 gap-6 md:gap-8 items-center">
                
                {/* Poster */}
                <div className="md:col-span-2 relative aspect-[2/3] w-full max-w-[280px] mx-auto rounded-2xl overflow-hidden bg-zinc-900 shadow-xl border border-zinc-800">
                  <Image
                    src={getImageUrl(result!.poster_path, "poster")}
                    alt={result!.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 300px"
                    className="object-cover"
                  />
                </div>

                {/* Movie Details */}
                <div className="md:col-span-3 space-y-4 text-left">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-bold">
                    <span>99% Vibe Match</span>
                  </div>

                  <h3 className="text-2xl md:text-3xl font-extrabold text-white leading-tight">
                    {result!.title}
                  </h3>

                  <div className="flex items-center gap-3.5 text-sm text-zinc-400 font-semibold">
                    <span className="text-amber-500 flex items-center gap-1">
                      <Star size={14} className="fill-amber-500 text-amber-500" />
                      {result!.vote_average ? result!.vote_average.toFixed(1) : "0.0"}
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-zinc-800" />
                    <span>{getReleaseYear(result!.release_date)}</span>
                  </div>

                  <p className="text-zinc-300 text-sm md:text-base leading-relaxed line-clamp-4">
                    {result!.overview}
                  </p>

                  <div className="flex flex-wrap items-center gap-3 pt-3">
                    <Link
                      href={`/movie/${result!.id}`}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary hover:bg-rose-600 text-white font-extrabold text-sm transition-all shadow-[0_5px_15px_rgba(225,29,72,0.3)] hover:scale-[1.02]"
                    >
                      <Play size={13} className="fill-white text-white" />
                      <span>Full Details</span>
                    </Link>
                    <button
                      onClick={handleReset}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-800 text-sm font-semibold transition-all hover:scale-[1.02]"
                    >
                      <RefreshCw size={13} />
                      <span>Match another vibe</span>
                    </button>
                  </div>
                </div>

              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
export default MoodMatcher;
