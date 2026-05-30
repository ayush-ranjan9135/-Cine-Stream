import React from "react";
import { HomeFeed } from "@/components/home-feed";
import { getPopularMovies, getTrendingMovies, getMoviesByLanguage } from "@/services/tmdb";
import { Movie } from "@/types/movie";
import { Sparkles, AlertCircle, Terminal } from "lucide-react";

export const revalidate = 3600; // Revalidate every hour

export default async function HomePage() {
  let popularMovies: Movie[] = [];
  let trendingMovies: Movie[] = [];
  let hindiMovies: Movie[] = [];
  let koreanMovies: Movie[] = [];
  let frenchMovies: Movie[] = [];
  let apiKeyMissing = false;
  let apiErrorMessage = "";

  try {
    const [popularRes, trendingRes, hindiRes, koreanRes, frenchRes] = await Promise.all([
      getPopularMovies(1),
      getTrendingMovies(1, "week"),
      getMoviesByLanguage("hi", 1),
      getMoviesByLanguage("ko", 1),
      getMoviesByLanguage("fr", 1),
    ]);

    popularMovies = popularRes.results || [];
    trendingMovies = trendingRes.results || [];
    hindiMovies = hindiRes.results || [];
    koreanMovies = koreanRes.results || [];
    frenchMovies = frenchRes.results || [];

    // Double check if we got actual data or empty results
    const key = process.env.NEXT_PUBLIC_TMDB_API_KEY;
    if (popularMovies.length === 0 && (!key || key === "your_tmdb_api_key_here")) {
      apiKeyMissing = true;
    }
  } catch (error: any) {
    console.error("Home Page Data Fetching Error:", error);
    apiErrorMessage = error.message || "Failed to load movie data.";
    
    // Check if it's likely a missing API key issue
    const key = process.env.NEXT_PUBLIC_TMDB_API_KEY;
    if (!key || key === "your_tmdb_api_key_here") {
      apiKeyMissing = true;
    }
  }

  return (
    <main className="w-full min-h-screen bg-[#040406]">
      {/* Onboarding Notice for developers if API Key is not set */}
      {apiKeyMissing && (
        <div className="bg-gradient-to-r from-amber-500/10 via-rose-500/10 to-indigo-500/10 border-b border-amber-500/20 backdrop-blur-md">
          <div className="max-w-7xl mx-auto px-4 py-3 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs md:text-sm text-zinc-300 font-semibold">
            <div className="flex items-center gap-2.5">
              <AlertCircle size={16} className="text-amber-500 flex-shrink-0" />
              <span>
                <strong className="text-white">TMDB API Key missing:</strong> Please set <code className="bg-black/45 px-1.5 py-0.5 rounded text-rose-400">NEXT_PUBLIC_TMDB_API_KEY</code> and <code className="bg-black/45 px-1.5 py-0.5 rounded text-rose-400">GEMINI_API_KEY</code> in <code className="text-white bg-black/45 px-1.5 py-0.5 rounded">.env.local</code> to fetch live databases.
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Terminal size={14} className="text-zinc-500" />
              <span className="text-[10px] text-zinc-500 uppercase tracking-wider">Onboarding Mode</span>
            </div>
          </div>
        </div>
      )}

      {/* Main feed */}
      {apiKeyMissing && popularMovies.length === 0 ? (
        <div className="max-w-7xl mx-auto px-4 py-32 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="w-20 h-20 mx-auto rounded-3xl bg-zinc-950 border border-zinc-900 flex items-center justify-center text-primary shadow-[0_0_30px_rgba(225,29,72,0.15)]">
            <Sparkles size={36} className="animate-pulse" />
          </div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-black text-white tracking-tight">
            Welcome to <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-indigo-400">CineStream</span>
          </h1>
          <p className="text-zinc-400 text-sm md:text-base max-w-xl mx-auto leading-relaxed">
            The platform relies on TMDB (The Movie Database) for covers, data, and trailers, and Gemini for the AI Mood Matcher recommendation engine.
          </p>
          <div className="max-w-md mx-auto p-6 rounded-2xl bg-zinc-950 border border-zinc-900 space-y-4 text-left">
            <h3 className="text-white font-bold text-sm uppercase tracking-wider">Quick Start Instructions:</h3>
            <ol className="text-zinc-400 text-xs space-y-2.5 list-decimal pl-4 font-medium">
              <li>Open <code className="text-rose-400">.env.local</code> at the root of the project.</li>
              <li>Insert your TMDB V3 API Key into <code className="text-rose-400">NEXT_PUBLIC_TMDB_API_KEY</code>.</li>
              <li>Insert your Gemini API Key into <code className="text-rose-400">GEMINI_API_KEY</code>.</li>
              <li>Save and restart the dev server to explore CineStream.</li>
            </ol>
          </div>
        </div>
      ) : (
        <HomeFeed
          initialPopularMovies={popularMovies}
          initialTrendingMovies={trendingMovies.length > 0 ? trendingMovies : popularMovies}
          hindiMovies={hindiMovies}
          koreanMovies={koreanMovies}
          frenchMovies={frenchMovies}
        />
      )}
    </main>
  );
}
