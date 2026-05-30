import { NextRequest, NextResponse } from "next/server";
import { searchMovies } from "@/services/tmdb";

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

// Curated fallbacks for offline or unconfigured API keys
const FALLBACK_RECOMMENDATIONS = [
  { keywords: ["sci-fi", "space", "future", "alien"], title: "Interstellar" },
  { keywords: ["dark", "thriller", "mystery", "crime"], title: "Se7en" },
  { keywords: ["romantic", "love", "heart", "drama"], title: "Before Sunrise" },
  { keywords: ["funny", "comedy", "laugh", "happy"], title: "Superbad" },
  { keywords: ["fantasy", "magic", "spirit", "dream"], title: "Spirited Away" },
  { keywords: ["action", "epic", "fight", "war"], title: "Mad Max: Fury Road" },
  { keywords: ["emotional", "sad", "cry", "touching"], title: "The Green Mile" },
];

export async function POST(req: NextRequest) {
  try {
    const { mood } = await req.json();

    if (!mood || typeof mood !== "string" || !mood.trim()) {
      return NextResponse.json({ error: "Mood prompt is required." }, { status: 400 });
    }

    let recommendedTitle = "";

    // 1. Determine the recommendation
    // Attempt to use Gemini API if a custom key is provided
    if (GEMINI_API_KEY && GEMINI_API_KEY !== "your_gemini_api_key_here") {
      try {
        const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`;
        
        const prompt = `Suggest ONE movie based on this mood. Return ONLY the movie title. Do not write explanations, summaries, or quotes. Just the title itself.
Mood: "${mood}"`;

        const response = await fetch(geminiUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }]
          })
        });

        if (!response.ok) {
          throw new Error(`Gemini API failed with status ${response.status}`);
        }

        const data = await response.json();
        const resultText = data.candidates?.[0]?.content?.parts?.[0]?.text;

        if (resultText) {
          // Clean Gemini output from extra quotes or newlines
          recommendedTitle = resultText.trim().replace(/^["']|["']$/g, "");
        } else {
          throw new Error("Empty response from Gemini");
        }
      } catch (err) {
        console.warn("Gemini API call failed, falling back to heuristics:", err);
        recommendedTitle = ""; // Reset so fallback logic takes over
      }
    }

    // 2. Use Fallback Heuristics if Gemini wasn't configured or failed
    if (!recommendedTitle) {
      console.log("Using curated heuristics fallback for mood matching.");
      const lowerMood = mood.toLowerCase();
      const match = FALLBACK_RECOMMENDATIONS.find((item) =>
        item.keywords.some((keyword) => lowerMood.includes(keyword))
      );
      
      recommendedTitle = match ? match.title : "Inception"; // Default fallback
    }

    // 3. Search TMDB for the recommended title
    const searchData = await searchMovies(recommendedTitle);

    if (!searchData.results || searchData.results.length === 0) {
      return NextResponse.json({
        error: `AI suggested "${recommendedTitle}", but we couldn't find it in our TMDB database.`,
      }, { status: 404 });
    }

    // Take the best matching result (usually index 0)
    const movie = searchData.results[0];

    return NextResponse.json({ movie, mood });
  } catch (error: any) {
    console.error("Error in mood-matching route:", error);
    return NextResponse.json(
      { error: error.message || "Failed to generate recommendation. Please check backend logs." },
      { status: 500 }
    );
  }
}
