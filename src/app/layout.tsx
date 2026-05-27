import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { FavoritesProvider } from "@/hooks/use-favorites";
import { Navbar } from "@/components/navbar";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "CineStream — Discover Cinematic Masterpieces",
  description: "A premium movie discovery platform inspired by Netflix, Letterboxd, and Apple TV. Real-time debounced search, personal watchlist library, and AI mood recommendations.",
  keywords: ["movies", "streaming", "watchlist", "cinema", "gemini ai", "tmdb", "discovery"],
  authors: [{ name: "CineStream Product Team" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://cinestream.app",
    title: "CineStream — Discover Cinematic Masterpieces",
    description: "Curated cinematic recommendations, advanced search suggestions, and AI mood matching.",
    siteName: "CineStream",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#040406",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
      style={{ colorScheme: "dark" }}
    >
      <body className="min-h-full flex flex-col bg-[#040406] text-zinc-100 selection:bg-primary selection:text-white">
        <FavoritesProvider>
          <Navbar />
          <div className="flex-1 flex flex-col">
            {children}
          </div>
        </FavoritesProvider>
      </body>
    </html>
  );
}
