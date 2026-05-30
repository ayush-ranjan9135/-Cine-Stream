import { Movie, MovieDetails, CastMember, Video, Genre, TMDBResponse } from "@/types/movie";

const API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY;
const BASE_URL = process.env.NEXT_PUBLIC_TMDB_BASE_URL || "https://api.themoviedb.org/3";

/**
 * Generic TMDB fetch wrapper
 */
import { MOCK_TMDB_RESPONSE } from "@/lib/mock-data";

export async function fetchTMDB<T>(endpoint: string, queryParams: Record<string, string | number | undefined> = {}, init?: RequestInit): Promise<T> {
  if (!API_KEY || API_KEY === "your_tmdb_api_key_here") {
    console.warn("TMDB API key is not configured. Returning empty structure.");
    return {
      page: 1,
      results: [],
      total_pages: 0,
      total_results: 0,
    } as unknown as T;
  }

  const url = new URL(`${BASE_URL}${endpoint.startsWith("/") ? endpoint : `/${endpoint}`}`);
  url.searchParams.append("api_key", API_KEY || "");
  
  Object.entries(queryParams).forEach(([key, value]) => {
    if (value !== undefined) {
      url.searchParams.append(key, String(value));
    }
  });

  try {
    const res = await fetch(url.toString(), {
      ...init,
      headers: {
        "Content-Type": "application/json",
        ...init?.headers,
      },
    });

    if (!res.ok) {
      const errBody = await res.text().catch(() => "");
      throw new Error(`TMDB API call failed: ${res.status} - ${res.statusText} (${errBody})`);
    }

    return await res.json() as T;
  } catch (error) {
    console.warn(`Network error fetching from TMDB endpoint ${endpoint}. Using offline mock data.`, error);
    // If the network fails (ISP block), return mock data
    return MOCK_TMDB_RESPONSE as unknown as T;
  }
}

/**
 * Get popular movies list
 */
export async function getPopularMovies(page = 1): Promise<TMDBResponse<Movie>> {
  return fetchTMDB<TMDBResponse<Movie>>("/movie/popular", { page, language: "en-US" }, {
    next: { revalidate: 3600 } // Cache for 1 hour
  });
}

/**
 * Get trending movies list (daily/weekly)
 */
export async function getTrendingMovies(page = 1, timeframe: "day" | "week" = "week"): Promise<TMDBResponse<Movie>> {
  return fetchTMDB<TMDBResponse<Movie>>(`/trending/movie/${timeframe}`, { page, language: "en-US" }, {
    next: { revalidate: 3600 } // Cache for 1 hour
  });
}

/**
 * Get movies by original language
 */
export async function getMoviesByLanguage(languageCode: string, page = 1): Promise<TMDBResponse<Movie>> {
  return fetchTMDB<TMDBResponse<Movie>>("/discover/movie", {
    with_original_language: languageCode,
    page,
    sort_by: "popularity.desc",
    "vote_count.gte": 100 // Ensure some minimum quality/popularity
  }, {
    next: { revalidate: 3600 }
  });
}

export async function searchMovies(query: string, page = 1): Promise<TMDBResponse<Movie>> {
  const data = await fetchTMDB<TMDBResponse<Movie>>("/search/movie", {
    query,
    page,
    language: "en-US",
    include_adult: "false",
  });

  // If the system fell back to the offline mock data (identified by Dune having ID 1), 
  // manually filter the results so the search bar doesn't blindly display trending movies.
  if (data.results && data.results.length > 0 && data.results[0].id === 1) {
    const lowerQuery = query.toLowerCase();
    data.results = data.results.filter(movie => 
      movie.title.toLowerCase().includes(lowerQuery) || 
      movie.overview.toLowerCase().includes(lowerQuery)
    );
  }

  return data;
}

/**
 * Get detailed movie info (genres, runtime, cast, trailer, etc. combined or separate)
 */
export async function getMovieDetails(id: number | string): Promise<MovieDetails> {
  return fetchTMDB<MovieDetails>(`/movie/${id}`, {
    append_to_response: "videos,credits",
    language: "en-US",
  });
}

/**
 * Get movie credits (cast & crew)
 */
export async function getMovieCast(id: number | string): Promise<CastMember[]> {
  const data = await fetchTMDB<{ cast: CastMember[] }>(`/movie/${id}/credits`, { language: "en-US" });
  return data.cast.sort((a, b) => a.order - b.order);
}

/**
 * Get movie trailers and clips
 */
export async function getMovieVideos(id: number | string): Promise<Video[]> {
  const data = await fetchTMDB<{ results: Video[] }>(`/movie/${id}/videos`, { language: "en-US" });
  return data.results;
}

/**
 * Get similar movies recommendations
 */
export async function getSimilarMovies(id: number | string, page = 1): Promise<Movie[]> {
  const data = await fetchTMDB<TMDBResponse<Movie>>(`/movie/${id}/similar`, { page, language: "en-US" });
  return data.results;
}

/**
 * Get list of movie genres
 */
export async function getMovieGenres(): Promise<Genre[]> {
  const data = await fetchTMDB<{ genres: Genre[] }>("/genre/movie/list", { language: "en-US" }, {
    next: { revalidate: 86400 } // Cache for 24 hours
  });
  return data.genres;
}

/**
 * Helper to build poster, backdrop, profile image path with optimized sizes
 */
export function getImageUrl(
  path: string | null,
  size: "poster" | "backdrop" | "profile" | "original" = "poster"
): string {
  if (!path) {
    if (size === "backdrop") {
      return "https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=1280&auto=format&fit=crop"; // Cinematic placeholder
    }
    return "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?q=80&w=500&auto=format&fit=crop"; // Vintage camera placeholder
  }
  if (path.startsWith("http")) return path;

  const baseImageHost = "https://image.tmdb.org/t/p";
  const sizeMap = {
    poster: "w500",
    backdrop: "w1280",
    profile: "h632",
    original: "original",
  };

  return `${baseImageHost}/${sizeMap[size]}/${path.replace(/^\//, "")}`;
}
