import React from "react";
import { notFound } from "next/navigation";
import { getMovieDetails, getSimilarMovies } from "@/services/tmdb";
import { MovieDetailsClient } from "@/components/movie-details-client";
import { AlertCircle } from "lucide-react";

interface MoviePageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: MoviePageProps) {
  try {
    const resolvedParams = await params;
    const movie = await getMovieDetails(resolvedParams.id);
    return {
      title: `${movie.title} - CineStream`,
      description: movie.overview || `Learn details, cast, and trailers for ${movie.title} on CineStream.`,
    };
  } catch {
    return {
      title: "Movie Details - CineStream",
    };
  }
}

export default async function MoviePage({ params }: MoviePageProps) {
  const resolvedParams = await params;
  const id = resolvedParams.id;

  let movie;
  let similarMovies = [];

  try {
    const [detailsRes, similarRes] = await Promise.all([
      getMovieDetails(id),
      getSimilarMovies(id),
    ]);
    
    movie = detailsRes;
    similarMovies = similarRes || [];
  } catch (error) {
    console.error(`Error loading details for movie ${id}:`, error);
    
    // Check if API key is not configured
    const key = process.env.NEXT_PUBLIC_TMDB_API_KEY;
    if (!key || key === "your_tmdb_api_key_here") {
      // In onboarding mode, return a helpful notice rather than calling notFound()
      return (
        <main className="w-full min-h-screen bg-[#040406] flex items-center justify-center p-6 text-zinc-100">
          <div className="max-w-md w-full text-center space-y-5 p-8 rounded-3xl glass-panel border border-white/5 shadow-2xl">
            <AlertCircle size={40} className="text-amber-500 mx-auto" />
            <h1 className="text-xl font-bold">Data Unavailable</h1>
            <p className="text-sm text-zinc-400">
              CineStream requires a configured TMDB API Key. Please insert it in <code className="bg-black/45 px-1 rounded text-rose-400">.env.local</code> to browse details for movie ID: <strong className="text-white">{id}</strong>.
            </p>
            <div className="pt-2">
              <a
                href="/"
                className="inline-block px-5 py-2.5 rounded-full bg-zinc-900 border border-zinc-800 text-xs font-bold text-zinc-300 hover:text-white transition-colors"
              >
                Back to Discovery
              </a>
            </div>
          </div>
        </main>
      );
    }
    
    return notFound();
  }

  if (!movie || !movie.title) {
    return notFound();
  }

  return <MovieDetailsClient movie={movie} similarMovies={similarMovies} />;
}
