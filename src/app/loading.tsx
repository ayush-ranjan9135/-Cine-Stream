"use client";

import React from "react";
import { motion } from "framer-motion";
import { Film } from "lucide-react";

export default function Loading() {
  return (
    <div className="w-full min-h-[70vh] flex flex-col items-center justify-center relative bg-[#040406] overflow-hidden">
      {/* Dynamic Animated Background Glows */}
      <motion.div 
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 glow-spot-red w-[300px] h-[300px] blur-[100px]" 
      />
      <motion.div 
        animate={{ scale: [1.2, 1, 1.2], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 glow-spot-purple w-[250px] h-[250px] blur-[80px]" 
      />

      <div className="relative flex flex-col items-center space-y-8 z-10">
        
        {/* Intricate Animated Logo Sequence */}
        <div className="relative">
          {/* Outer rotating ring */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            className="absolute -inset-4 rounded-[2rem] border border-primary/20 border-t-primary/80"
          />
          
          {/* Inner pulsing container */}
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="relative flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-tr from-primary to-rose-500 shadow-[0_0_40px_rgba(225,29,72,0.4)] overflow-hidden"
          >
            {/* Shimmer effect across the logo */}
            <motion.div 
              animate={{ x: ["-100%", "200%"] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut", repeatDelay: 1 }}
              className="absolute inset-0 w-1/2 bg-white/30 skew-x-12 blur-sm"
            />
            
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              <Film className="w-10 h-10 text-white drop-shadow-md" />
            </motion.div>
          </motion.div>
        </div>
        
        {/* Staggered Text Animations */}
        <div className="space-y-2 text-center flex flex-col items-center">
          <motion.div className="flex gap-1 overflow-hidden">
            {/* Split text letter by letter animation */}
            {"CINEMATIC FEEDS".split("").map((char, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ 
                  duration: 0.4, 
                  delay: index * 0.05, 
                  ease: "easeOut" 
                }}
                className={`text-sm font-black tracking-widest uppercase ${char === " " ? "w-2" : "text-zinc-200"}`}
              >
                {char}
              </motion.span>
            ))}
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0.5, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="flex items-center gap-2"
          >
            <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-[0.3em]">
              Connecting TMDB Oracle
            </p>
            <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
          </motion.div>
        </div>

      </div>
    </div>
  );
}
