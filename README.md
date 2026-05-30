<div align="center">
  <img src="https://img.icons8.com/color/96/000000/netflix-desktop-app.png" alt="CineStream Logo" width="80" />
  
  # 🎬 CineStream: Premium Media Discovery Platform
  
  **A Netflix-lite Single Page Application engineered for massive scale, performance, and seamless media discovery.**

  [![Next.js](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
  [![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://reactjs.org/)
  [![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
  [![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
  [![Framer Motion](https://img.shields.io/badge/Framer_Motion-11-0055FF?style=for-the-badge&logo=framer&logoColor=white)](https://www.framer.com/motion/)

  ---
</div>

## 📌 Problem Statement

In the modern web, fetching a static array of 20 movies is trivial. However, building an immersive media platform that scales to thousands of items often leads to:
1. **Severe Memory Leaks & DOM Bloat:** Scrolling through massive grids crashes unoptimized browsers.
2. **API Rate-Limiting & High Compute Costs:** Unrestricted search inputs spam servers with useless HTTP requests on every keystroke.
3. **Choice Paralysis:** Users often struggle to find movies that match their highly specific, nuanced emotional states using traditional genre filters.

## 💡 The Solution

CineStream is an enterprise-grade solution that tackles these engineering bottlenecks head-on:
- **Performance Mastery (Infinite Scroll):** Replaces legacy pagination with a highly optimized `IntersectionObserver`. It selectively hydrates the DOM with `Page N+1` only when the user reaches the absolute bottom of the viewport.
- **Network Throttling (Debouncing):** Features a custom `useDebounce` hook that intercepts keystrokes, forcing a 500ms timeout before executing an API call. A search for "Batman" results in 1 targeted request, not 6.
- **AI-Powered "Mood Matcher":** Integrates the Google Gemini AI. Users submit contextual strings (e.g., *"I am feeling sad but want an action movie"*), which the LLM translates into a single precise movie title, bypassing choice paralysis.

---

## 🏗️ System Architecture & Data Flow

```mermaid
graph TD
    A[Client User Interface] -->|Types Query| B(Debounce Hook)
    B -->|Waits 500ms| C{Next.js App Router}
    C -->|GET /search/movie| D[(TMDB REST API)]
    D -->|JSON Payload| C
    
    A -->|Scrolls to Bottom| E(Intersection Observer)
    E -->|Triggers Page N+1| C
    
    A -->|Types Mood| F[Gemini Mood Matcher]
    F -->|POST /api/mood-match| G[Next.js Serverless Route]
    G -->|Prompt| H[(Google Gemini API)]
    H -->|Single Movie Title| G
    G -->|Passes String| D
    D -->|Movie Payload| A
```

---

## ⚙️ Tech Stack & Tooling

| Category | Technology |
| :--- | :--- |
| **Framework** | ⚡ Next.js 15 (App Router) |
| **Library** | ⚛️ React 19 |
| **Language** | 📘 TypeScript |
| **Styling** | 🎨 Tailwind CSS (Glassmorphism UI) |
| **Animations** | 🎥 Framer Motion |
| **Data Sources**| 🎬 TMDB API, 🧠 Google Gemini AI |
| **State** | 💾 LocalStorage (Favorites Persistence) |

---

## 🚀 Key Features

- **🌐 Global Cinema Integration:** Fetches and categorizes blockbusters natively by language (Bollywood, Asian Cinema, European Masterpieces).
- **⏳ Native Asset Lazy Loading:** All high-resolution posters utilize `loading="lazy"` to defer off-screen image decoding until they intersect the viewport.
- **❤️ Persistent Watchlist:** A globally accessible context provider syncs favorited media directly to `localStorage`, surviving browser reloads.
- **🛡️ Graceful Offline Fallbacks:** Wrap-around `try/catch` handlers serve curated mock databases instantly if API network timeouts (like ISP blocks) occur.

---

## 📞 Connect with Me

I'm Ayush Ranjan, a passionate Software Engineer building scalable, responsive, and highly optimized web applications. Let's connect!

- 🌐 **Portfolio:** [alpha-portfolio-five.vercel.app](https://alpha-portfolio-five.vercel.app/)
- 💼 **LinkedIn:** [ayush-ranjan-9135d3](https://www.linkedin.com/in/ayush-ranjan-9135d3/)
- 🐙 **GitHub:** [ayush-ranjan9135](https://github.com/ayush-ranjan9135)
- 📸 **Instagram:** [ayush.__.srivastava](https://www.instagram.com/ayush.__.srivastava?igsh=dW1zdHFjcTZnenV2)
- 📘 **Facebook:** [Ayush Ranjan](https://www.facebook.com/share/1AhB4q1WeW/)

<div align="center">
  <br/>
  <i>Engineered with ❤️ for the Sprint 08 Common Engineering Cohort</i>
</div>
