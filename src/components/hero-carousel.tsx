"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { Play, ChevronLeft, ChevronRight, Star, Calendar } from "lucide-react";
import { Movie } from "@/types/movie";
import { getImageUrl } from "@/services/tmdb";
import { formatRuntime, getReleaseYear } from "@/lib/utils";

interface HeroCarouselProps {
  movies: Movie[];
}

export function HeroCarousel({ movies }: HeroCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right

  const activeMovies = movies.slice(0, 5); // Take top 5 for hero

  const handleNext = useCallback(() => {
    setDirection(1);
    setCurrentIndex((prev) => (prev === activeMovies.length - 1 ? 0 : prev + 1));
  }, [activeMovies.length]);

  const handlePrev = useCallback(() => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev === 0 ? activeMovies.length - 1 : prev - 1));
  }, [activeMovies.length]);

  // Autoplay functionality
  useEffect(() => {
    if (activeMovies.length === 0) return;
    const timer = setInterval(() => {
      handleNext();
    }, 8000); // Rotate every 8 seconds

    return () => clearInterval(timer);
  }, [handleNext, activeMovies.length]);

  if (activeMovies.length === 0) {
    // Return a cinematic skeleton placeholder while loading
    return (
      <div className="relative w-full h-[60vh] md:h-[75vh] lg:h-[85vh] bg-zinc-950 flex items-center justify-center animate-pulse border-b border-zinc-900">
        <div className="absolute inset-0 bg-gradient-to-t from-[#040406] via-transparent to-transparent z-10" />
        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 z-20 space-y-6">
          <div className="h-4 bg-zinc-800 rounded w-1/6" />
          <div className="h-10 bg-zinc-800 rounded w-1/2" />
          <div className="h-6 bg-zinc-800 rounded w-1/3" />
          <div className="h-4 bg-zinc-800 rounded w-2/3" />
          <div className="h-12 bg-zinc-800 rounded w-40" />
        </div>
      </div>
    );
  }

  const currentMovie = activeMovies[currentIndex];
  const backdropUrl = getImageUrl(currentMovie.backdrop_path, "backdrop");
  const releaseYear = getReleaseYear(currentMovie.release_date);

  // Variant for slide transitions
  const slideVariants: Variants = {
    enter: (dir: number) => ({
      opacity: 0,
      scale: 1.03,
    }),
    center: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
    exit: (dir: number) => ({
      opacity: 0,
      scale: 0.98,
      transition: {
        duration: 0.6,
        ease: "easeIn",
      },
    }),
  };

  return (
    <section className="relative w-full h-[70vh] md:h-[80vh] lg:h-[90vh] bg-zinc-950 overflow-hidden border-b border-zinc-900/60">
      
      {/* Background slide transitions */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence initial={false} custom={direction} mode="popLayout">
          <motion.div
            key={currentIndex}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            className="relative w-full h-full"
          >
            <Image
              src={backdropUrl}
              alt={currentMovie.title}
              fill
              priority
              className="object-cover"
              sizes="100vw"
            />
            {/* Vignette Gradients */}
            <div className="absolute inset-0 hero-vignette z-10" />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Hero Content Overlays */}
      <div className="absolute inset-0 flex items-center z-20 pointer-events-none pt-20 md:pt-28">
        <div className="max-w-7xl mx-auto w-full px-5 sm:px-20 md:px-24 lg:px-32 pb-16 md:pb-24 flex flex-col justify-center md:justify-end h-full pointer-events-auto">
          <div className="max-w-[85%] sm:max-w-xl md:max-w-2xl lg:max-w-3xl space-y-3 md:space-y-6">
            
            {/* Tagline / Spotlight Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              key={`badge-${currentIndex}`}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/25 border border-primary/45 backdrop-blur-md"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              <span className="text-[10px] md:text-xs font-black tracking-widest text-primary uppercase">
                Trending Spotlight
              </span>
            </motion.div>

            {/* Movie Title */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              key={`title-${currentIndex}`}
              transition={{ delay: 0.3 }}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black tracking-tight text-white leading-tight md:leading-none capitalize"
            >
              {currentMovie.title}
            </motion.h1>

            {/* Movie Metadata */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              key={`meta-${currentIndex}`}
              transition={{ delay: 0.4 }}
              className="flex flex-wrap items-center gap-3 md:gap-5 text-sm md:text-base font-semibold"
            >
              <div className="flex items-center gap-1 text-amber-500 font-bold bg-amber-500/10 px-2.5 py-1 rounded-md border border-amber-500/20">
                <Star size={16} className="fill-amber-500 text-amber-500" />
                <span>{currentMovie.vote_average ? currentMovie.vote_average.toFixed(1) : "0.0"} Rating</span>
              </div>

              <div className="flex items-center gap-1.5 text-zinc-300">
                <Calendar size={16} />
                <span>{releaseYear}</span>
              </div>
            </motion.div>

            {/* Synopsis */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              key={`desc-${currentIndex}`}
              transition={{ delay: 0.5 }}
              className="text-sm md:text-base text-zinc-300/90 leading-relaxed font-normal line-clamp-3 md:line-clamp-4"
            >
              {currentMovie.overview}
            </motion.p>

            {/* Actions Button */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              key={`btns-${currentIndex}`}
              transition={{ delay: 0.6 }}
              className="pt-2 md:pt-4"
            >
              <Link
                href={`/movie/${currentMovie.id}`}
                className="inline-flex items-center gap-2.5 px-6 md:px-8 py-3.5 rounded-full bg-white hover:bg-zinc-200 text-black font-extrabold text-sm md:text-base tracking-wide transition-all hover:scale-[1.03] shadow-[0_10px_30px_rgba(255,255,255,0.15)] group"
              >
                <Play size={16} className="fill-black text-black group-hover:scale-110 transition-transform" />
                <span>Watch details</span>
              </Link>
            </motion.div>

          </div>
        </div>
      </div>

      {/* Manual Slide Toggles (Chevron Left / Right) */}
      <div className="absolute top-1/2 -translate-y-1/2 left-4 md:left-8 z-30 hidden sm:block">
        <button
          onClick={handlePrev}
          className="w-12 h-12 rounded-full flex items-center justify-center bg-black/40 hover:bg-primary border border-zinc-800/40 hover:border-primary text-zinc-300 hover:text-white transition-all backdrop-blur-md"
          aria-label="Previous Slide"
        >
          <ChevronLeft size={24} />
        </button>
      </div>

      <div className="absolute top-1/2 -translate-y-1/2 right-4 md:right-8 z-30 hidden sm:block">
        <button
          onClick={handleNext}
          className="w-12 h-12 rounded-full flex items-center justify-center bg-black/40 hover:bg-primary border border-zinc-800/40 hover:border-primary text-zinc-300 hover:text-white transition-all backdrop-blur-md"
          aria-label="Next Slide"
        >
          <ChevronRight size={24} />
        </button>
      </div>

      {/* Slide Indicators (Pagination dots) */}
      <div className="absolute bottom-8 right-4 md:right-8 lg:right-12 z-30 flex gap-2">
        {activeMovies.map((_, idx) => (
          <button
            key={idx}
            onClick={() => {
              setDirection(idx > currentIndex ? 1 : -1);
              setCurrentIndex(idx);
            }}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              idx === currentIndex ? "w-8 bg-primary" : "w-2 bg-zinc-600 hover:bg-zinc-400"
            }`}
            aria-label={`Slide ${idx + 1}`}
          />
        ))}
      </div>

    </section>
  );
}
export default HeroCarousel;
