"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Film, Heart, Sparkles, Menu, X } from "lucide-react";
import { SearchBar } from "./search-bar";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { label: "Home", href: "/", icon: Film },
  { label: "Favorites", href: "/favorites", icon: Heart },
  { label: "AI Mood Matcher", href: "/#mood-matcher", icon: Sparkles },
];

export function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Monitor scrolling to change glass depth, calculate page progress, and auto-hide
  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Glass background effect toggle
      setIsScrolled(currentScrollY > 20);

      // Auto-hide logic: hide when scrolling down, show when scrolling up
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsHidden(true); // Scrolling down -> hide
      } else if (currentScrollY < lastScrollY) {
        setIsHidden(false); // Scrolling up -> show
      }
      
      lastScrollY = currentScrollY;

      // Scroll progress indicator calculation
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress(currentScrollY / totalScroll);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-40 transition-transform duration-300 w-full",
        isHidden ? "-translate-y-full" : "translate-y-0",
        isScrolled
          ? "bg-[#040406]/90 backdrop-blur-lg border-b border-zinc-900 shadow-[0_4px_30px_rgba(0,0,0,0.5)]"
          : "bg-gradient-to-b from-black/80 to-transparent border-b border-transparent"
      )}
    >
      {/* Scroll Progress Bar */}
      <div className="absolute bottom-0 left-0 h-[2px] bg-primary z-50 transition-all duration-75" style={{ width: `${scrollProgress * 100}%` }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">
          
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 flex-shrink-0 group">
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-primary to-rose-500 shadow-[0_0_15px_rgba(225,29,72,0.4)] group-hover:scale-105 transition-transform duration-300">
              <Film className="w-5.5 h-5.5 text-white" />
            </div>
            <span className="font-extrabold text-xl md:text-2xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-zinc-100 to-zinc-400 group-hover:opacity-90 transition-opacity">
              CINE<span className="text-primary font-black">STREAM</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1.5 relative">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href || (item.href.startsWith("/#") && pathname === "/");
              
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold tracking-wide transition-colors duration-300",
                    isActive ? "text-zinc-50 font-bold" : "text-zinc-400 hover:text-zinc-200"
                  )}
                >
                  <Icon size={15} className={cn(isActive && "text-primary")} />
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.div
                      layoutId="activePill"
                      className="absolute inset-0 bg-zinc-900/60 border border-zinc-800/40 rounded-full -z-10"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Search bar integration */}
          <div className="hidden sm:block flex-1 max-w-xs md:max-w-sm ml-4">
            <SearchBar />
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-3 md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900/50 border border-transparent hover:border-zinc-800/50 transition-all focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-zinc-900 bg-[#07070a]/98 backdrop-blur-lg overflow-hidden shadow-2xl"
          >
            <div className="px-4 py-5 space-y-4 max-w-md mx-auto">
              {/* Mobile Search Bar */}
              <div className="pb-3 border-b border-zinc-900">
                <SearchBar />
              </div>

              {/* Mobile Nav Links */}
              <div className="flex flex-col gap-1">
                {NAV_ITEMS.map((item) => {
                  const Icon = item.icon;
                  const isActive = pathname === item.href || (item.href.startsWith("/#") && pathname === "/");
                  
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={cn(
                        "flex items-center gap-3 px-4 py-3.5 rounded-xl text-base font-semibold transition-all duration-300",
                        isActive
                          ? "bg-gradient-to-r from-primary/10 to-transparent border-l-4 border-primary text-zinc-100 pl-3"
                          : "text-zinc-400 hover:text-zinc-200 border-l-4 border-transparent"
                      )}
                    >
                      <Icon size={18} className={cn(isActive && "text-primary")} />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
export default Navbar;
