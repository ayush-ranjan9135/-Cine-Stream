"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { Search, Loader2, Film } from "lucide-react";
import { Movie } from "@/types/movie";
import { searchMovies, getImageUrl } from "@/services/tmdb";
import { useDebounce } from "@/hooks/use-debounce";
import Link from "next/link";
import Image from "next/image";

export function SearchBar() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Movie[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  
  const debouncedQuery = useDebounce(query, 500);
  const router = useRouter();
  const searchRef = useRef<HTMLDivElement>(null);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Fetch results when query updates
  useEffect(() => {
    const fetchResults = async () => {
      if (!debouncedQuery.trim()) {
        setResults([]);
        setIsLoading(false);
        return;
      }

      setIsLoading(true);
      try {
        const response = await searchMovies(debouncedQuery);
        // Take top 6 results
        setResults(response.results.slice(0, 6));
      } catch (err) {
        console.error("Search failed:", err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchResults();
  }, [debouncedQuery]);

  // Keyboard navigation handler
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!isOpen) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (prev < results.length - 1 ? prev + 1 : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) => (prev > 0 ? prev - 1 : results.length - 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (activeIndex >= 0 && results[activeIndex]) {
        handleSelect(results[activeIndex].id);
      }
    } else if (e.key === "Escape") {
      setIsOpen(false);
    }
  };

  const handleSelect = (movieId: number) => {
    setIsOpen(false);
    setQuery("");
    router.push(`/movie/${movieId}`);
  };

  return (
    <div ref={searchRef} className="relative w-full max-w-sm sm:max-w-md md:max-w-lg z-50">
      <div className="relative group">
        <input
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
            setActiveIndex(-1);
          }}
          onFocus={() => setIsOpen(true)}
          onKeyDown={handleKeyDown}
          placeholder="Search movies, genres, actors..."
          className="w-full bg-zinc-950/60 border border-zinc-800/80 hover:border-zinc-700/80 focus:border-primary/80 text-zinc-100 rounded-full py-2.5 pl-11 pr-10 outline-none transition-all duration-300 backdrop-blur-md text-sm md:text-base focus:shadow-[0_0_20px_rgba(225,29,72,0.15)]"
          aria-label="Search movies"
        />
        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 group-focus-within:text-primary transition-colors duration-300">
          <Search size={18} />
        </div>
        
        {query && (
          <button
            onClick={() => {
              setQuery("");
              setResults([]);
            }}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-zinc-500 hover:text-zinc-300 uppercase transition-colors"
          >
            Clear
          </button>
        )}
      </div>

      {/* Autocomplete suggestions popup */}
      {isOpen && (query.trim() !== "") && (
        <div className="absolute top-full left-0 right-0 mt-2.5 rounded-2xl glass-panel shadow-[0_10px_30px_rgba(0,0,0,0.5)] overflow-hidden border border-zinc-800/40 transform transition-all duration-300 animate-in fade-in slide-in-from-top-2">
          {isLoading ? (
            <div className="flex items-center justify-center py-8 text-zinc-400 gap-3">
              <Loader2 size={18} className="animate-spin text-primary" />
              <span className="text-sm font-medium">Scanning the database...</span>
            </div>
          ) : results.length > 0 ? (
            <ul className="py-1">
              {results.map((movie, idx) => {
                const year = movie.release_date ? movie.release_date.split("-")[0] : "N/A";
                const active = idx === activeIndex;
                const posterUrl = getImageUrl(movie.poster_path, "poster");
                
                return (
                  <li key={movie.id}>
                    <button
                      onClick={() => handleSelect(movie.id)}
                      onMouseEnter={() => setActiveIndex(idx)}
                      className={`w-full flex items-center gap-4 px-4 py-3 text-left transition-colors duration-200 ${
                        active ? "bg-zinc-800/60 border-l-4 border-primary pl-3" : "bg-transparent border-l-4 border-transparent"
                      }`}
                    >
                      <div className="relative w-10 h-14 rounded-md overflow-hidden bg-zinc-900 flex-shrink-0 border border-zinc-800/80">
                        <Image
                          src={posterUrl}
                          alt={movie.title}
                          fill
                          sizes="40px"
                          className="object-cover"
                          loading="lazy"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-sm md:text-base text-zinc-100 truncate">
                          {movie.title}
                        </h4>
                        <div className="flex items-center gap-2.5 mt-1 text-xs text-zinc-400 font-medium">
                          <span>{year}</span>
                          <span className="w-1.5 h-1.5 rounded-full bg-zinc-700" />
                          <span className="text-amber-500 flex items-center gap-1 font-bold">
                            ★ {movie.vote_average ? movie.vote_average.toFixed(1) : "0.0"}
                          </span>
                        </div>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          ) : (
            <div className="flex flex-col items-center justify-center py-10 px-4 text-center">
              <Film size={28} className="text-zinc-600 mb-2.5" />
              <p className="text-sm font-semibold text-zinc-300">No titles match your search</p>
              <p className="text-xs text-zinc-500 mt-1">Try another keyword or search by mood</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
export default SearchBar;
