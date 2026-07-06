"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import PrintMarks from "@/components/ui/PrintMarks";
import { EXHIBITIONS } from "@/data/laboratory";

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
            <Link href={`/lab/${EXHIBITIONS[0].slug}`} prefetch={true} className="block group outline-none">
              <motion.div 
                whileHover={{ y: -4, boxShadow: "0 20px 40px -10px rgba(193, 18, 31, 0.15)" }}
                transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
                className="aspect-[3/4] bg-[#111] border border-white/10 relative overflow-hidden flex flex-col justify-end p-6 md:p-8 group-hover:border-[var(--accent-red)] transition-colors duration-500"
              >
                <div className="absolute top-4 left-4 font-mono text-[8px] tracking-widest text-white/30 uppercase group-hover:text-[var(--accent-red)] transition-colors">Exhibit 001</div>
                <div className="absolute inset-0 halftone-bg opacity-20 invert group-hover:scale-105 transition-transform duration-700 ease-out"></div>
                <div className="relative z-10">
                  <h3 className="font-display text-3xl md:text-4xl text-white mb-2">{EXHIBITIONS[0].title}</h3>
                  <p className="font-serif italic text-xs md:text-sm text-white/60 mb-6">{EXHIBITIONS[0].subtitle}</p>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--accent-red)] flex items-center gap-2 opacity-0 -translate-x-2 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-500">
                    Explore Interfaces →
                  </span>
                </div>
              </motion.div>
            </Link>
          </motion.div>

          {/* Column 2 */}
          <motion.div style={{ y: y2 }} className="flex flex-col gap-8 md:gap-12">
            <Link href={`/lab/${EXHIBITIONS[1].slug}`} prefetch={true} className="block group outline-none">
              <motion.div 
                whileHover={{ y: -4, boxShadow: "0 20px 40px -10px rgba(193, 18, 31, 0.15)" }}
                transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
                className="aspect-square bg-[#1a1a1a] border border-white/10 relative overflow-hidden flex flex-col justify-end p-6 md:p-8 group-hover:border-[var(--accent-red)] transition-colors duration-500"
              >
                <div className="absolute top-4 left-4 font-mono text-[8px] tracking-widest text-white/30 uppercase group-hover:text-[var(--accent-red)] transition-colors">Exhibit 002</div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-0"></div>
                <div className="relative z-10">
                  <h3 className="font-display text-3xl md:text-4xl text-white mb-2">{EXHIBITIONS[1].title}</h3>
                  <p className="font-serif italic text-xs md:text-sm text-white/60 mb-6">{EXHIBITIONS[1].subtitle}</p>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--accent-red)] flex items-center gap-2 opacity-0 -translate-x-2 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-500">
                    View Identity →
                  </span>
                </div>
              </motion.div>
            </Link>
            
            <Link href={`/lab/${EXHIBITIONS[2].slug}`} prefetch={true} className="block group outline-none">
              <motion.div 
                whileHover={{ y: -4, boxShadow: "0 20px 40px -10px rgba(193, 18, 31, 0.15)" }}
                transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
                className="aspect-[4/3] bg-white text-black relative overflow-hidden flex flex-col justify-end p-6 md:p-8 group-hover:bg-[var(--accent-red)] transition-colors duration-500"
              >
                <div className="absolute top-4 left-4 font-mono text-[8px] tracking-widest text-black/40 uppercase group-hover:text-white transition-colors">Exhibit 003</div>
                <div className="relative z-10">
                  <h3 className="font-display text-3xl md:text-4xl text-black group-hover:text-white transition-colors mb-2">{EXHIBITIONS[2].title}</h3>
                  <p className="font-serif italic text-xs md:text-sm text-black/60 group-hover:text-white/80 transition-colors mb-6">{EXHIBITIONS[2].subtitle}</p>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-black flex items-center gap-2 opacity-0 -translate-x-2 group-hover:translate-x-0 group-hover:opacity-100 group-hover:text-white transition-all duration-500">
                    Open Archive →
                  </span>
                </div>
              </motion.div>
            </Link>
          </motion.div>

          {/* Column 3 */}
          <motion.div style={{ y: y3 }} className="flex flex-col gap-8 md:gap-12 mt-0 md:mt-48">
            <Link href={`/lab/${EXHIBITIONS[3].slug}`} prefetch={true} className="block group outline-none">
              <motion.div 
                whileHover={{ y: -4, boxShadow: "0 20px 40px -10px rgba(193, 18, 31, 0.15)" }}
                transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
                className="aspect-[3/4] bg-[#0a0a0a] border border-white/5 relative overflow-hidden flex flex-col justify-end p-6 md:p-8 group-hover:border-[var(--accent-red)] transition-colors duration-500"
              >
                <div className="absolute top-4 left-4 font-mono text-[8px] tracking-widest text-white/30 uppercase group-hover:text-[var(--accent-red)] transition-colors">Exhibit 004</div>
                <div className="absolute inset-0 halftone-bg opacity-10 group-hover:scale-105 transition-transform duration-700 ease-out"></div>
                <h3 className="absolute right-0 top-1/2 -translate-y-1/2 font-display text-[6vw] md:text-[4vw] text-white/5 whitespace-nowrap -rotate-90 pointer-events-none group-hover:text-[var(--accent-red)]/5 transition-colors">EXPERIMENTAL</h3>
                
                <div className="relative z-10">
                  <h3 className="font-display text-3xl md:text-4xl text-white mb-2">{EXHIBITIONS[3].title}</h3>
                  <p className="font-serif italic text-xs md:text-sm text-white/60 mb-6">{EXHIBITIONS[3].subtitle}</p>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--accent-red)] flex items-center gap-2 opacity-0 -translate-x-2 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-500">
                    View Experiments →
                  </span>
                </div>
              </motion.div>
            </Link>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
