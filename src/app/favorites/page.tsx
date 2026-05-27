"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Heart, Compass, Sparkles } from "lucide-react";
import { useFavorites } from "@/hooks/use-favorites";
import { MovieGrid } from "@/components/movie-grid";

export default function FavoritesPage() {
  const { favorites } = useFavorites();

  return (
    <main className="w-full min-h-screen bg-[#040406] py-16 md:py-24 relative overflow-hidden">
      
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 glow-spot-red" />
      <div className="absolute bottom-1/4 right-1/4 glow-spot-purple opacity-40" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10 md:space-y-12">
        
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-zinc-900 pb-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-wider">
              <Heart size={14} className="fill-primary" />
              <span>Personal library</span>
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-black text-white tracking-tight">
              My Watchlist
            </h1>
          </div>
          
          <div className="flex items-center gap-2 bg-zinc-950 border border-zinc-900 px-4 py-2 rounded-full text-zinc-400 font-semibold text-xs md:text-sm shadow-md">
            <span className="text-white font-extrabold">{favorites.length}</span>
            <span>{favorites.length === 1 ? "film saved" : "films saved"}</span>
          </div>
        </div>

        {/* Watchlist Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          {favorites.length > 0 ? (
            <MovieGrid movies={favorites} />
          ) : (
            <div className="flex flex-col items-center justify-center py-24 text-center glass-panel rounded-3xl border border-zinc-900/60 max-w-xl mx-auto space-y-6">
              <div className="w-20 h-20 rounded-full bg-zinc-950 border border-zinc-900 flex items-center justify-center text-zinc-600 shadow-inner relative">
                <Heart size={32} className="text-zinc-600 animate-pulse" />
                <Sparkles size={14} className="absolute top-3.5 right-3.5 text-zinc-500" />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-extrabold text-zinc-200 tracking-tight">Your watchlist is pristine</h3>
                <p className="text-sm text-zinc-400 max-w-xs mx-auto leading-relaxed">
                  Start exploring titles and tap the heart icon on any poster to curate your personal vault of cinematic gems.
                </p>
              </div>
              <div className="pt-2">
                <Link
                  href="/"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-primary hover:bg-rose-600 text-white font-extrabold text-sm transition-all shadow-[0_5px_15px_rgba(225,29,72,0.3)] hover:scale-[1.02] group"
                >
                  <Compass size={15} className="group-hover:rotate-45 transition-transform duration-300" />
                  <span>Go Discover Movies</span>
                </Link>
              </div>
            </div>
          )}
        </motion.div>

      </div>
    </main>
  );
}
