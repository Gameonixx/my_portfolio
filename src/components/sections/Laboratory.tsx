"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import PrintMarks from "@/components/ui/PrintMarks";

export default function Laboratory() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const y2 = useTransform(scrollYProgress, [0, 1], ["0%", "-40%"]);
  const y3 = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  return (
    <section ref={containerRef} className="relative min-h-[150vh] bg-[#050505] text-[#F8F4EE] overflow-hidden py-24 md:py-48 border-t-2 border-[var(--text-primary)]">
      <PrintMarks />
      
      {/* Editorial Metadata Block */}
      <div className="absolute top-12 left-6 md:left-12 flex flex-col gap-1 font-mono text-[10px] md:text-xs tracking-[0.25em] uppercase text-white/50 border-l-2 border-white/20 pl-4 z-30 pointer-events-none">
        <span>ISSUE 004</span>
        <span>ENGINEERING</span>
        <span className="font-bold text-white">THE LABORATORY</span>
      </div>

      {/* Subtle Halftone inverted */}
      <div className="absolute inset-0 halftone-bg opacity-10 pointer-events-none invert mix-blend-screen"></div>

      <div className="max-w-[1440px] mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header Overlapping Imagery Area */}
        <div className="flex flex-col items-start mb-24 md:mb-48 border-b border-white/10 pb-12 relative">
          <h2 className="font-display text-[18vw] md:text-[14vw] leading-[0.75] uppercase m-0 tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-white/20 z-10 mix-blend-difference">
            The<br/>Lab
          </h2>
          {/* Overlapping element */}
          <div className="absolute right-0 top-12 md:top-24 w-1/2 md:w-1/3 aspect-video bg-[var(--accent-red)]/80 mix-blend-multiply flex items-center justify-center -z-0">
             <span className="font-mono text-[10px] tracking-widest text-black/50 rotate-90">CHROMATIC ABERRATION</span>
          </div>
          
          <p className="font-serif italic text-xl md:text-4xl mt-12 max-w-3xl text-white/80 leading-relaxed z-10">
            A pitch-black exhibition of visual systems, motion experiments, and unconstrained creative exploration.
          </p>
        </div>

        {/* Masonry / Parallax Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 relative">
          
          {/* Column 1 */}
          <motion.div style={{ y: y1 }} className="flex flex-col gap-8 md:gap-12 mt-0 md:mt-24">
            <div className="aspect-[3/4] bg-[#111] border border-white/10 relative group overflow-hidden flex flex-col items-center justify-center p-8">
              <div className="absolute top-4 left-4 font-mono text-[8px] tracking-widest text-white/30 uppercase">EXHIBIT: 004-A</div>
              <div className="absolute inset-0 halftone-bg opacity-20 invert"></div>
              <h4 className="font-display text-6xl md:text-8xl absolute -left-12 opacity-10 group-hover:opacity-50 transition-opacity">01</h4>
              <span className="font-mono text-[10px] md:text-xs uppercase tracking-[0.2em] text-white/50 z-10">Generative Geometry</span>
            </div>
          </motion.div>

          {/* Column 2 */}
          <motion.div style={{ y: y2 }} className="flex flex-col gap-8 md:gap-12">
             <div className="aspect-square bg-[var(--accent-red)] border border-red-500 relative group overflow-hidden flex flex-col items-center justify-center p-8 mix-blend-screen">
               <div className="absolute top-4 left-4 font-mono text-[8px] tracking-widest text-black/50 uppercase">SPEC: HEX #C1121F</div>
               <span className="font-mono text-[10px] md:text-xs uppercase tracking-[0.2em] text-black text-center mix-blend-difference font-bold">Noir Print Simulation</span>
            </div>
            
            <div className="aspect-[4/3] bg-white text-black relative group overflow-hidden flex flex-col items-center justify-center p-8">
               <div className="absolute top-4 left-4 font-mono text-[8px] tracking-widest text-black/40 uppercase">REF: LUMINANCE</div>
               <span className="font-mono text-[10px] md:text-xs uppercase tracking-[0.2em] text-black/50 text-center font-bold">High Contrast Film</span>
            </div>
          </motion.div>

          {/* Column 3 */}
          <motion.div style={{ y: y3 }} className="flex flex-col gap-8 md:gap-12 mt-0 md:mt-48">
             <div className="aspect-[3/4] bg-[#1a1a1a] border border-white/5 relative group overflow-hidden flex flex-col items-center justify-center p-8 grayscale group-hover:grayscale-0 transition-all duration-700">
               <div className="absolute top-4 left-4 font-mono text-[8px] tracking-widest text-white/30 uppercase">EXHIBIT: 004-C</div>
               <span className="font-mono text-[10px] md:text-xs uppercase tracking-[0.2em] text-white/50 text-center z-10">Editorial Typography Overlay</span>
               {/* Massive overlapping text inside card */}
               <h3 className="absolute font-display text-[8vw] text-white/5 whitespace-nowrap -rotate-90 pointer-events-none">EXPERIMENTAL</h3>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
