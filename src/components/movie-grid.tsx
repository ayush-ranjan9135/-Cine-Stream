"use client";

import React from "react";
import { MovieCard } from "./movie-card";
import { Movie } from "@/types/movie";
import { Film } from "lucide-react";

interface MovieGridProps {
  movies: Movie[];
  isLoading?: boolean;
  skeletonCount?: number;
  emptyMessage?: string;
}

export function MovieGrid({
  movies,
  isLoading = false,
  skeletonCount = 8,
  emptyMessage = "No movies discovered matching your selection.",
}: MovieGridProps) {
  
  if (!isLoading && movies.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 px-4 text-center glass-panel rounded-3xl border border-zinc-900 max-w-xl mx-auto my-8">
        <div className="w-16 h-16 rounded-full bg-zinc-900/50 flex items-center justify-center border border-zinc-800/80 text-zinc-500 mb-5 shadow-inner">
          <Film size={28} />
        </div>
        <h3 className="text-xl font-extrabold text-zinc-200 tracking-tight">Empty Discovery</h3>
        <p className="text-sm text-zinc-400 mt-2 max-w-xs mx-auto">
          {emptyMessage}
        </p>
      </div>
    );
  }

  return (
    <div className="w-full">
      {/* Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
        {/* Render Movies */}
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}

        {/* Render Skeleton Loaders */}
        {isLoading &&
          Array.from({ length: skeletonCount }).map((_, index) => (
            <div
              key={`skeleton-${index}`}
              className="relative aspect-[2/3] w-full rounded-2xl bg-zinc-900/35 border border-zinc-900/50 overflow-hidden animate-pulse"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-zinc-950/80 via-zinc-900/40 to-zinc-950/60" />
              <div className="absolute bottom-4 left-4 right-4 space-y-2.5">
                <div className="h-3.5 bg-zinc-800/80 rounded w-2/3" />
                <div className="flex items-center gap-2">
                  <div className="h-2.5 bg-zinc-800/50 rounded w-1/4" />
                  <div className="h-2.5 bg-zinc-800/50 rounded w-1/4" />
                </div>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}
export default MovieGrid;
