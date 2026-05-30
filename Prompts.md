# AI Pair-Programming Prompts

During this sprint, I utilized an AI assistant (Google Gemini) as a pair-programmer to accelerate development and understand complex Next.js patterns. Below are the prompts and sessions I engaged in:

### 1. Understanding Next.js App Router Data Fetching
**Prompt:** 
> "I'm transitioning from Vite React to Next.js 15 App Router. I need to fetch Popular Movies from TMDB. Should I fetch this inside a `useEffect` on the client, or is there a better way in Next.js Server Components?"

**AI Insight:** 
The AI explained that Next.js Server Components can await data directly without `useEffect`. This led to the architecture in `src/app/page.tsx` where `getPopularMovies(1)` is awaited directly on the server, significantly improving initial load performance (LCP) and SEO compared to a standard SPA approach.

### 2. Debouncing the Search Input
**Prompt:**
> "I need to implement a debounce utility hook in React so my search input doesn't spam the TMDB API on every keystroke. Can you show me the standard approach using `setTimeout`?"

**AI Insight:**
The AI provided the `useDebounce` hook structure using `useState` and `useEffect` with a cleanup function (`clearTimeout`). I implemented this exact pattern in `src/hooks/use-debounce.ts` to delay the API request by 500ms, effectively throttling network traffic.

### 3. Securing the Gemini API Key
**Prompt:**
> "I want to add a Gemini AI Mood Matcher to my frontend. How can I call the Gemini API securely without exposing my `GEMINI_API_KEY` to the client in Next.js?"

**AI Insight:**
The AI strongly advised against exposing the key via `NEXT_PUBLIC_` variables. It taught me how to create a Next.js Route Handler (`src/app/api/mood-match/route.ts`). The client component (`MoodMatcher`) sends a POST request to this serverless function, which then safely communicates with the Google API backend.

### 4. Constructing the Gemini AI Prompt
**Prompt:**
> "What is the best prompt to give Gemini so it returns exactly one movie title based on a user's mood string, without any extra conversational text?"

**AI Insight:**
The AI suggested the strict prompt template: `"Suggest ONE movie based on this mood. Return ONLY the movie title. Do not write explanations, summaries, or quotes. Just the title itself. Mood: [User Input]"`. I combined this with a regex cleanup `.replace(/^["']|["']$/g, "")` to sanitize the string before passing it into the TMDB Search API.

### 5. Infinite Scroll with IntersectionObserver
**Prompt:**
> "How do I implement an infinite scroll without heavy dependencies, specifically appending new TMDB pages to the existing state?"

**AI Insight:**
The AI provided the pattern for a custom `useInfiniteScroll` hook that leverages the native browser `IntersectionObserver` API. When the invisible element at the bottom of the `HomeFeed` intersects the viewport, it triggers a callback to fetch page `N+1`. The state is then carefully updated using the spread operator: `setMovies(prev => [...prev, ...newFetchedMovies])`.

### 6. Layout clashing with Fixed Navbar
**Prompt:**
> "My hero section text is overlapping with the navbar when scrolling."

**AI Insight:**
The AI explained that changing the Navbar CSS from `sticky` to `fixed` pulls it out of the normal document flow, meaning elements beneath it will slide up. The solution was adding padding-top (`pt-28`) to the `HeroCarousel` text container so the content clears the floating navbar.
