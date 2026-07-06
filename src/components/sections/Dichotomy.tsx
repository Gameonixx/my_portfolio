"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import PrintMarks from "@/components/ui/PrintMarks";

type HoverState = "none" | "left" | "right";

export default function Dichotomy() {
  const [hovered, setHovered] = useState<HoverState>("none");

  return (
    <section id="about" className="relative w-full h-screen flex flex-col md:flex-row overflow-hidden border-t-2 border-[var(--text-primary)]">
      <PrintMarks />
      
      {/* Editorial Metadata Block */}
      <div className="absolute top-12 left-6 md:left-12 flex flex-col gap-1 font-mono text-[10px] md:text-xs tracking-[0.25em] uppercase text-[var(--text-secondary)] border-l-2 border-current pl-4 z-30 pointer-events-none mix-blend-difference text-white">
        <span>ISSUE 002</span>
        <span>DICHOTOMY</span>
        <span className="font-bold">THE SPLIT MIND</span>
      </div>

      {/* Center Registration Mark */}
      <div className="absolute top-0 bottom-0 left-1/2 w-px bg-[var(--text-primary)] opacity-30 z-20 pointer-events-none hidden md:block">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 border border-current rounded-full flex items-center justify-center">
          <div className="w-1 h-1 bg-current rounded-full"></div>
        </div>
      </div>

      {/* Left Side: ENGINEER */}
      <motion.div 
        className="relative flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-[var(--text-primary)] group flex-1 md:flex-none overflow-hidden"
        initial={{ flex: 1 }}
        animate={{ flex: hovered === "left" ? 2 : hovered === "right" ? 0.6 : 1 }}
        transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        style={{ backgroundColor: "var(--bg-primary)" }}
      >
        {/* Left Area: Logic (Keyboard Accessible) */}
        <div 
          className="w-full h-full flex flex-col items-center justify-center relative cursor-crosshair z-20 focus:outline-none focus:ring-inset focus:ring-4 focus:ring-[var(--accent-red)]"
          onMouseEnter={() => setHovered("left")}
          onMouseLeave={() => setHovered("none")}
          onFocus={() => setHovered("left")}
          onBlur={() => setHovered("none")}
          tabIndex={0}
          aria-label="Explore System Architecture experience"
          role="button"
        >
          {/* Halftone / Duotone Image Simulation */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-700 pointer-events-none z-0 mix-blend-multiply bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPgo8Y2lyY2xlIGN4PSI0IiBjeT0iNCIgcj0iMiIgZmlsbD0iIzExMTExMSIvPgo8L3N2Zz4=')]"></div>
          <div className="absolute inset-0 bg-[var(--accent-red)] opacity-0 group-hover:opacity-[0.03] transition-opacity duration-700 pointer-events-none z-0"></div>
          
          <h2 className="font-display text-5xl md:text-[9vw] leading-none uppercase z-10 transition-transform duration-700 group-hover:scale-105 origin-center text-[var(--text-primary)] mix-blend-difference">
            Engineer
          </h2>
          
          {/* Expanded Content Reveal */}
          <motion.div 
            className="absolute bottom-12 left-8 md:left-12 right-8 md:right-12 flex flex-col items-start gap-4 pointer-events-none z-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: hovered === "left" ? 1 : 0, y: hovered === "left" ? 0 : 20 }}
            transition={{ duration: 0.5, delay: hovered === "left" ? 0.3 : 0 }}
          >
            <div className="font-mono text-[9px] uppercase tracking-[0.25em] text-[var(--accent-red)] bg-white/90 px-3 py-1.5 border border-black/10">
              The Architecture of Logic
            </div>
            <p className="font-serif italic text-lg md:text-2xl text-[var(--text-primary)] tracking-tight max-w-sm leading-snug bg-[var(--bg-primary)]/40 p-2 backdrop-blur-sm">
              Building robust systems that do not break under pressure. Scalability is not a feature; it is the foundation.
            </p>
          </motion.div>
        </div>
      </motion.div>

      {/* Right Side: DESIGNER */}
      <motion.div 
        className="relative flex flex-col items-center justify-center group flex-1 md:flex-none overflow-hidden"
        initial={{ flex: 1 }}
        animate={{ flex: hovered === "right" ? 2 : hovered === "left" ? 0.6 : 1 }}
        transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        style={{ backgroundColor: "var(--paper-warm)" }}
      >
        {/* Right Area: Emotion (Keyboard Accessible) */}
        <div 
          className="w-full h-full flex flex-col items-center justify-center relative cursor-crosshair z-20 focus:outline-none focus:ring-inset focus:ring-4 focus:ring-[var(--text-secondary)]"
          onMouseEnter={() => setHovered("right")}
          onMouseLeave={() => setHovered("none")}
          onFocus={() => setHovered("right")}
          onBlur={() => setHovered("none")}
          tabIndex={0}
          aria-label="Explore Visual Systems experience"
          role="button"
        >
          {/* Halftone / Duotone Image Simulation */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-[0.15] transition-opacity duration-700 pointer-events-none z-0 mix-blend-multiply bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPgo8Y2lyY2xlIGN4PSI0IiBjeT0iNCIgcj0iMyIgZmlsbD0iI0MxMTIxRiIvPgo8L3N2Zz4=')]"></div>

          <h2 className="font-display text-5xl md:text-[9vw] leading-none uppercase z-10 transition-transform duration-700 group-hover:scale-105 origin-center text-[var(--text-primary)]">
            Designer
          </h2>
          
          {/* Expanded Content Reveal */}
          <motion.div 
            className="absolute bottom-12 left-8 md:left-12 right-8 md:right-12 flex flex-col items-start gap-4 pointer-events-none z-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: hovered === "right" ? 1 : 0, y: hovered === "right" ? 0 : 20 }}
            transition={{ duration: 0.5, delay: hovered === "right" ? 0.3 : 0 }}
          >
            <div className="font-mono text-[9px] uppercase tracking-[0.25em] text-[var(--text-secondary)] border border-[var(--text-primary)]/30 px-3 py-1.5">
              The Architecture of Emotion
            </div>
            <p className="font-serif italic text-lg md:text-2xl text-[var(--text-primary)] tracking-tight max-w-sm leading-snug">
              Crafting visual languages that demand attention. Aesthetics driven by typography, motion, and extreme precision.
            </p>
          </motion.div>
        </div>
      </motion.div>

    </section>
  );
}
