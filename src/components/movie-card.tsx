"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Heart, Play, Calendar } from "lucide-react";
import { Movie } from "@/types/movie";
import { getImageUrl } from "@/services/tmdb";
import { useFavorites } from "@/hooks/use-favorites";
import { cn, getReleaseYear } from "@/lib/utils";

interface MovieCardProps {
  movie: Movie;
  priority?: boolean;
}

// Static TMDB genre mapping dictionary for instant client-side resolution
const GENRE_MAP: Record<number, string> = {
  28: "Action",
  12: "Adventure",
  16: "Animation",
  35: "Comedy",
  80: "Crime",
  99: "Documentary",
  18: "Drama",
  10751: "Family",
  14: "Fantasy",
  36: "History",
  27: "Horror",
  10402: "Music",
  9648: "Mystery",
  10749: "Romance",
  878: "Sci-Fi",
  10770: "TV Movie",
  53: "Thriller",
  10752: "War",
  37: "Western",
};

export function MovieCard({ movie, priority = false }: MovieCardProps) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorited = isFavorite(movie.id);

  const posterUrl = getImageUrl(movie.poster_path, "poster");
  const releaseYear = getReleaseYear(movie.release_date);

  // Map genre IDs to names (max 2 for cleaner UI spacing)
  const genres = (movie.genre_ids || [])
    .slice(0, 2)
    .map((id) => GENRE_MAP[id] || "")
    .filter(Boolean);

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent navigating to details page
    e.stopPropagation();
    toggleFavorite(movie);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.4 }}
      className="group relative rounded-2xl bg-zinc-950/40 border border-zinc-900 overflow-hidden hover:shadow-[0_0_30px_rgba(225,29,72,0.15)] transition-shadow duration-300"
    >
      <Link href={`/movie/${movie.id}`} className="block relative aspect-[2/3] w-full overflow-hidden">
        
        {/* Poster Image */}
        <Image
          src={posterUrl}
          alt={movie.title}
          fill
          priority={priority}
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          loading={priority ? "eager" : "lazy"}
        />

        {/* Backdrop Dark Vignette Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Favorite Button (Top-Right) */}
        <button
          onClick={handleFavoriteClick}
          className="absolute top-3.5 right-3.5 z-20 w-9 h-9 flex items-center justify-center rounded-full glass-panel hover:bg-zinc-900 border border-zinc-800/80 text-zinc-300 hover:text-white transition-all group/fav"
          aria-label={favorited ? "Remove from favorites" : "Add to favorites"}
        >
          <motion.div
            whileTap={{ scale: 0.8 }}
            animate={favorited ? { scale: [1, 1.25, 1] } : {}}
            transition={{ duration: 0.3 }}
          >
            <Heart
              size={17}
              className={cn(
                "transition-colors",
                favorited
                  ? "fill-primary text-primary drop-shadow-[0_0_8px_rgba(225,29,72,0.6)]"
                  : "text-zinc-300 group-hover/fav:text-primary"
              )}
            />
          </motion.div>
        </button>

        {/* Persistent Bottom Details */}
        <div className="absolute inset-x-0 bottom-0 p-4 md:p-5 flex flex-col justify-end z-10 bg-gradient-to-t from-zinc-950 via-zinc-950/80 to-transparent pt-12">
          
          <div className="transform translate-y-8 group-hover:translate-y-0 transition-transform duration-300 ease-out">
            {/* Title */}
            <h3 className="font-black text-base md:text-lg text-white line-clamp-1 mb-1.5 drop-shadow-md tracking-tight">
              {movie.title}
            </h3>

            {/* Rating and Year */}
            <div className="flex items-center gap-3 text-xs md:text-sm font-bold text-zinc-300 mb-3 opacity-90 group-hover:opacity-100 transition-opacity">
              <span className="flex items-center gap-1 text-amber-500 bg-amber-500/10 px-1.5 py-0.5 rounded border border-amber-500/20">
                ★ {movie.vote_average ? movie.vote_average.toFixed(1) : "0.0"}
              </span>
              <span className="flex items-center gap-1">
                <Calendar size={12} />
                {releaseYear}
              </span>
            </div>

            {/* Hover Revealed Button */}
            <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="w-full flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg bg-primary hover:bg-rose-600 text-white text-xs font-extrabold transition-all shadow-[0_4px_15px_rgba(225,29,72,0.4)]">
                <Play size={14} className="fill-white" />
                <span>Explore Details</span>
              </div>
            </div>
          </div>
        </div>

      </Link>
    </motion.div>
  );
}
export default MovieCard;
