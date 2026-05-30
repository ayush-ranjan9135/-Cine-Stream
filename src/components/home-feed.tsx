"use client";

import React, { useState } from "react";
import { Movie } from "@/types/movie";
import { HeroCarousel } from "./hero-carousel";
import { MovieGrid } from "./movie-grid";
import { MoodMatcher } from "./mood-matcher";
import { getPopularMovies } from "@/services/tmdb";
import { useInfiniteScroll } from "@/hooks/use-infinite-scroll";
import { Sparkles, Film, Loader2 } from "lucide-react";

interface HomeFeedProps {
  initialPopularMovies: Movie[];
  initialTrendingMovies: Movie[];
  hindiMovies?: Movie[];
  koreanMovies?: Movie[];
  frenchMovies?: Movie[];
}

export function HomeFeed({ 
  initialPopularMovies, 
  initialTrendingMovies,
  hindiMovies = [],
  koreanMovies = [],
  frenchMovies = []
}: HomeFeedProps) {
  const [movies, setMovies] = useState<Movie[]>(initialPopularMovies);
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [hasNextPage, setHasNextPage] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Define loading function for infinite scrolling (loads page N+1)
  const loadNextPage = async () => {
    if (isLoading || !hasNextPage) return;

    setIsLoading(true);
    setError(null);

    const nextPage = page + 1;

    try {
      const response = await getPopularMovies(nextPage);
      
      if (response.results && response.results.length > 0) {
        setMovies((prev) => {
          // Prevent duplicates by checking movie IDs
          const existingIds = new Set(prev.map((m) => m.id));
          const filteredNewMovies = response.results.filter((m) => !existingIds.has(m.id));
          return [...prev, ...filteredNewMovies];
        });
        setPage(nextPage);
        
        // If results are less than expected size, we reached the end
        if (response.results.length < 20 || nextPage >= response.total_pages) {
          setHasNextPage(false);
        }
      } else {
        setHasNextPage(false);
      }
    } catch (err) {
      console.error("Failed to load more movies for page:", nextPage, err);
      setError("Unable to retrieve additional movies. Please check your connection.");
    } finally {
      setIsLoading(false);
    }
  };

  // Bind intersection hook
  const { targetRef } = useInfiniteScroll(loadNextPage, {
    isLoading,
    hasNextPage,
  });

  return (
    <div className="w-full space-y-16 pb-24">
      {/* 1. Immersive Hero Carousel */}
      <HeroCarousel movies={initialTrendingMovies} />

      {/* Main Page Layout Wrapper */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        
        {/* 2. AI Mood Matcher section */}
        <MoodMatcher />

        {/* 3. Bollywood Hits */}
        {hindiMovies.length > 0 && (
          <section className="space-y-8">
            <div className="flex items-center gap-3">
              <div className="w-1.5 h-7 rounded bg-rose-500" />
              <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
                Bollywood Hits
              </h2>
            </div>
            {/* Slice to 10 so it's a digestible row, or use a custom horizontal scroller. We'll stick to a grid for now */}
            <MovieGrid movies={hindiMovies.slice(0, 10)} isLoading={false} />
          </section>
        )}

        {/* 4. Asian Cinema */}
        {koreanMovies.length > 0 && (
          <section className="space-y-8">
            <div className="flex items-center gap-3">
              <div className="w-1.5 h-7 rounded bg-indigo-500" />
              <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
                Asian Cinema
              </h2>
            </div>
            <MovieGrid movies={koreanMovies.slice(0, 10)} isLoading={false} />
          </section>
        )}

        {/* 5. European Masterpieces */}
        {frenchMovies.length > 0 && (
          <section className="space-y-8">
            <div className="flex items-center gap-3">
              <div className="w-1.5 h-7 rounded bg-amber-500" />
              <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
                European Masterpieces
              </h2>
            </div>
            <MovieGrid movies={frenchMovies.slice(0, 10)} isLoading={false} />
          </section>
        )}

        {/* 6. Infinite Grid Popular Feed */}
        <section className="space-y-8">
          <div className="flex items-center gap-3">
            <div className="w-1.5 h-7 rounded bg-primary" />
            <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
              Popular Discovery
            </h2>
          </div>

          <MovieGrid movies={movies} isLoading={isLoading && page === 1} />

          {/* Infinite Scroll target observer node */}
          <div ref={targetRef} className="pt-8 flex flex-col items-center justify-center min-h-[100px] w-full">
            {isLoading && page > 1 && (
              <div className="flex items-center gap-3 text-zinc-400 font-semibold py-4">
                <Loader2 className="animate-spin text-primary" size={20} />
                <span>Loading more popular movies...</span>
              </div>
            )}
            
            {!hasNextPage && (
              <div className="text-zinc-500 text-sm font-semibold py-6 text-center select-none">
                You have reached the horizon. No more movies to load.
              </div>
            )}

            {error && (
              <div className="flex flex-col items-center gap-3 py-6">
                <p className="text-primary text-sm font-semibold">{error}</p>
                <button
                  onClick={loadNextPage}
                  className="px-4 py-2 rounded-full bg-zinc-900 border border-zinc-800 text-xs font-bold text-zinc-300 hover:text-white transition-colors"
                >
                  Retry Load
                </button>
              </div>
            )}
          </div>
        </section>

      </div>
    </div>
  );
}
export default HomeFeed;
