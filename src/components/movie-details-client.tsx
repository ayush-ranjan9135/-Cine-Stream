"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, Variants } from "framer-motion";
import { ArrowLeft, Heart, Star, Clock, Calendar, Film, DollarSign, Activity } from "lucide-react";
import { MovieDetails, Movie } from "@/types/movie";
import { getImageUrl } from "@/services/tmdb";
import { useFavorites } from "@/hooks/use-favorites";
import { MovieGrid } from "./movie-grid";
import { cn, formatCurrency, formatRuntime, getReleaseYear } from "@/lib/utils";

interface MovieDetailsClientProps {
  movie: MovieDetails;
  similarMovies: Movie[];
}

export function MovieDetailsClient({ movie, similarMovies }: MovieDetailsClientProps) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorited = isFavorite(movie.id);

  const backdropUrl = getImageUrl(movie.backdrop_path, "backdrop");
  const posterUrl = getImageUrl(movie.poster_path, "poster");
  const releaseYear = getReleaseYear(movie.release_date);
  
  // Extract cast (top 6 actors)
  const cast = movie.credits?.cast ? movie.credits.cast.slice(0, 6) : [];
  
  // Extract official trailer
  const trailer = movie.videos?.results.find(
    (v) => v.site === "YouTube" && (v.type === "Trailer" || v.type === "Teaser") && v.official
  ) || movie.videos?.results.find((v) => v.site === "YouTube");

  const handleFavoriteClick = () => {
    toggleFavorite(movie);
  };

  // Stagger animation helpers
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  return (
    <div className="w-full relative min-h-screen bg-[#040406] pb-24 text-zinc-100">
      
      {/* 1. Immersive Animated Backdrop */}
      <div className="absolute top-0 left-0 right-0 h-[60vh] md:h-[75vh] overflow-hidden z-0">
        <motion.div
          initial={{ scale: 1.08, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.25 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="relative w-full h-full"
        >
          <Image
            src={backdropUrl}
            alt={movie.title}
            fill
            priority
            className="object-cover filter blur-[2px]"
            sizes="100vw"
          />
        </motion.div>
        {/* Dark vignette layers for details blending */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#040406] via-[#040406]/70 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#040406] via-transparent to-[#040406] z-10 opacity-30" />
      </div>

      {/* 2. Page Content wrapper */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 md:pt-12 relative z-20">
        
        {/* Back Link */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-zinc-400 hover:text-white text-sm font-semibold mb-8 md:mb-12 group transition-colors"
        >
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          <span>Back to Discovery</span>
        </Link>

        {/* Main Details Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 lg:gap-16"
        >
          {/* Left Column (Poster + Sidebar Data) */}
          <motion.div variants={itemVariants} className="md:col-span-4 space-y-6">
            <div className="relative aspect-[2/3] w-full max-w-[340px] mx-auto rounded-3xl overflow-hidden bg-zinc-950 shadow-[0_15px_40px_rgba(0,0,0,0.6)] border border-zinc-900 group">
              <Image
                src={posterUrl}
                alt={movie.title}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 350px"
              />
            </div>

            {/* Sidebar Metadata Card */}
            <div className="glass-panel rounded-2xl border-white/5 p-5 space-y-4 text-sm font-medium">
              <div className="flex items-center justify-between py-2 border-b border-zinc-900">
                <span className="text-zinc-400 flex items-center gap-2"><Clock size={16} /> Runtime</span>
                <span className="text-white font-bold">{formatRuntime(movie.runtime)}</span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-zinc-900">
                <span className="text-zinc-400 flex items-center gap-2"><Calendar size={16} /> Release Date</span>
                <span className="text-white font-bold">{movie.release_date || "N/A"}</span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-zinc-900">
                <span className="text-zinc-400 flex items-center gap-2"><Activity size={16} /> Status</span>
                <span className="text-white font-bold">{movie.status}</span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-zinc-900">
                <span className="text-zinc-400 flex items-center gap-2"><DollarSign size={16} /> Budget</span>
                <span className="text-white font-bold">{formatCurrency(movie.budget)}</span>
              </div>
              <div className="flex items-center justify-between py-2">
                <span className="text-zinc-400 flex items-center gap-2"><DollarSign size={16} /> Revenue</span>
                <span className="text-white font-bold">{formatCurrency(movie.revenue)}</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column (Info Panels, Cast, Trailer) */}
          <motion.div variants={itemVariants} className="md:col-span-8 space-y-8 md:space-y-10">
            
            {/* Header info */}
            <div className="space-y-4">
              {movie.tagline && (
                <p className="text-primary font-black tracking-widest text-xs md:text-sm uppercase">
                  {movie.tagline}
                </p>
              )}
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-tight">
                {movie.title}
              </h1>

              {/* Badges */}
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-1 text-amber-500 font-bold bg-amber-500/10 px-2.5 py-1 rounded-md border border-amber-500/20 text-sm">
                  <Star size={15} className="fill-amber-500 text-amber-500" />
                  <span>{movie.vote_average ? movie.vote_average.toFixed(1) : "0.0"}</span>
                </div>

                <span className="w-1.5 h-1.5 rounded-full bg-zinc-800" />

                <span className="text-zinc-400 font-bold text-sm">{releaseYear}</span>

                <span className="w-1.5 h-1.5 rounded-full bg-zinc-800" />

                {/* Genre badges */}
                <div className="flex flex-wrap gap-1.5">
                  {movie.genres.map((g) => (
                    <span
                      key={g.id}
                      className="px-2.5 py-0.5 rounded-full bg-zinc-900 border border-zinc-800 text-xs font-semibold text-zinc-300"
                    >
                      {g.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Favorite toggle and quick CTA */}
            <div className="flex items-center gap-4">
              <button
                onClick={handleFavoriteClick}
                className={cn(
                  "flex items-center gap-2 px-5 py-3 rounded-full border text-sm font-extrabold transition-all duration-300 cursor-pointer shadow-md",
                  favorited
                    ? "bg-primary border-primary text-white hover:bg-rose-600 shadow-[0_4px_15px_rgba(225,29,72,0.35)]"
                    : "bg-zinc-950/60 border-zinc-800 text-zinc-300 hover:text-white hover:border-zinc-700 backdrop-blur-md"
                )}
              >
                <Heart size={16} className={cn("transition-colors", favorited && "fill-white text-white")} />
                <span>{favorited ? "Saved to Library" : "Add to Library"}</span>
              </button>
            </div>

            {/* Overview / Synopsis */}
            <div className="space-y-3">
              <h3 className="text-lg font-extrabold text-white tracking-tight">Synopsis</h3>
              <p className="text-zinc-300 text-base leading-relaxed font-normal">
                {movie.overview || "No overview summary is currently available for this film."}
              </p>
            </div>

            {/* Cast Section */}
            {cast.length > 0 && (
              <div className="space-y-4">
                <h3 className="text-lg font-extrabold text-white tracking-tight">Main Cast</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
                  {cast.map((actor) => {
                    const actorProfile = getImageUrl(actor.profile_path, "profile");
                    return (
                      <div key={actor.id} className="text-center space-y-2 group">
                        <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-zinc-900 border border-zinc-900 shadow-md group-hover:border-zinc-800 transition-colors">
                          <Image
                            src={actorProfile}
                            alt={actor.name}
                            fill
                            sizes="120px"
                            className="object-cover group-hover:scale-105 transition-transform duration-300"
                            loading="lazy"
                          />
                        </div>
                        <div className="space-y-0.5">
                          <h4 className="text-xs font-bold text-zinc-200 truncate">{actor.name}</h4>
                          <p className="text-[10px] text-zinc-500 font-semibold truncate">{actor.character}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Video Trailer Section */}
            {trailer ? (
              <div className="space-y-4">
                <h3 className="text-lg font-extrabold text-white tracking-tight">Official Trailer</h3>
                <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-black border border-zinc-900 shadow-2xl">
                  <iframe
                    src={`https://www.youtube.com/embed/${trailer.key}?autoplay=0&rel=0`}
                    title={`${movie.title} - Official Trailer`}
                    className="absolute inset-0 w-full h-full border-0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>
            ) : (
              <div className="p-6 text-center border border-dashed border-zinc-900 rounded-2xl text-zinc-500 font-semibold text-sm">
                No official trailer has been linked to this listing.
              </div>
            )}

          </motion.div>
        </motion.div>

        {/* 3. Similar Movies Grid section */}
        <section className="mt-24 pt-16 border-t border-zinc-900/60 space-y-8">
          <div className="flex items-center gap-3">
            <div className="w-1.5 h-7 rounded bg-primary" />
            <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
              Recommended Recommendations
            </h2>
          </div>
          <MovieGrid movies={similarMovies.slice(0, 4)} emptyMessage="No similar titles discovered." />
        </section>

      </div>
    </div>
  );
}
export default MovieDetailsClient;
