"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import PrintMarks from "@/components/ui/PrintMarks";
import { EXHIBITIONS } from "@/data/laboratory";

export default function Laboratory() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(true);

  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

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
      
      {/* Editorial Metadata Block (Desktop) */}
      <div className="absolute top-12 left-6 md:left-12 hidden md:flex flex-col gap-1 font-mono text-[10px] md:text-xs tracking-[0.25em] uppercase text-white/50 border-l-2 border-white/20 pl-4 z-30 pointer-events-none">
        <span>ISSUE 004</span>
        <span>ENGINEERING</span>
        <span className="font-bold text-white">THE LABORATORY</span>
      </div>

      {/* Subtle Halftone inverted */}
      <div className="absolute inset-0 halftone-bg opacity-10 pointer-events-none invert mix-blend-screen"></div>

      <div className="max-w-[1440px] mx-auto px-6 md:px-12 relative z-10 pt-8 md:pt-0">
        
        {/* Editorial Metadata Block (Mobile) */}
        <div className="flex md:hidden flex-col gap-2 font-mono text-[10px] tracking-[0.25em] uppercase text-white/50 border-l-2 border-white/20 pl-4 z-30 pointer-events-none mb-12">
          <span>ISSUE 004</span>
          <span>ENGINEERING</span>
          <span className="font-bold text-white">THE LABORATORY</span>
        </div>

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
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-12 relative">
          
          {/* Column 1 */}
          <motion.div style={{ y: isMobile ? 0 : y1 }} className="flex flex-col gap-12 md:gap-12 mt-0 md:mt-24">
            <Link href={`/lab/${EXHIBITIONS[0].slug}`} prefetch={true} className="block group outline-none">
              <motion.div 
                whileHover={{ y: -4, boxShadow: "0 20px 40px -10px rgba(193, 18, 31, 0.15)" }}
                transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
                className="max-md:h-auto max-md:min-h-[420px] md:aspect-[3/4] bg-black border border-white/10 relative overflow-hidden flex flex-col justify-between p-6 md:p-8 group-hover:border-white/30 transition-colors duration-500 items-center md:items-start text-center md:text-left"
              >
                {/* Decorative element: Blueprint Grid */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none group-hover:bg-[linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] transition-colors duration-500 z-0"></div>

                {/* Background Number */}
                <div className="absolute -top-12 -right-8 font-display text-[16rem] md:text-[20rem] text-white/[0.03] leading-none pointer-events-none group-hover:text-white/[0.06] transition-colors duration-500 z-0">
                  01
                </div>
                
                {/* Top: Exhibit Label */}
                <div className="relative z-10 font-mono text-[10px] tracking-[0.3em] text-white/40 uppercase">
                  EXHIBIT 001
                </div>

                {/* Center Content */}
                <div className="relative z-10 flex flex-col justify-center h-full gap-4 mt-8 group-hover:-translate-y-1 transition-transform duration-500">
                  <h3 className="font-display text-4xl md:text-5xl text-white uppercase leading-[0.85] tracking-tight">
                    UI / UX<br/>DESIGN
                  </h3>
                  <p className="font-serif italic text-sm text-gray-400 mb-2">
                    Dashboards<br/>SaaS Platforms<br/>Mobile Apps
                  </p>
                  <div className="w-12 h-px bg-[var(--accent-red)] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-700 ease-out"></div>
                  
                  <div className="flex flex-col gap-1 font-mono text-[8px] uppercase tracking-widest text-gray-500 mt-4">
                    <span>DESIGN SYSTEMS</span>
                    <span>COMPONENTS</span>
                    <span>UX</span>
                    <span>INTERACTIONS</span>
                  </div>
                </div>

                {/* Bottom CTA */}
                <div className="relative z-10 mt-auto pt-8">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--accent-red)] flex items-center gap-2">
                    VIEW EXHIBITION <span className="group-hover:translate-x-1.5 transition-transform duration-500">→</span>
                  </span>
                </div>
              </motion.div>
            </Link>
          </motion.div>

          {/* Column 2 */}
          <motion.div style={{ y: isMobile ? 0 : y2 }} className="flex flex-col gap-12 md:gap-12">
            
            {/* Card 2: Brand Identity */}
            <Link href={`/lab/${EXHIBITIONS[1].slug}`} prefetch={true} className="block group outline-none">
              <motion.div 
                whileHover={{ y: -4, boxShadow: "0 20px 40px -10px rgba(193, 18, 31, 0.15)" }}
                transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
                className="max-md:h-auto max-md:min-h-[420px] md:aspect-[4/5] bg-black border border-white/10 relative overflow-hidden flex flex-col justify-between p-6 md:p-8 group-hover:border-white/30 transition-colors duration-500 items-center md:items-start text-center md:text-left"
              >
                {/* Decorative element: Large Square */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70%] aspect-square border border-white/5 pointer-events-none group-hover:border-white/10 transition-colors duration-500 z-0"></div>

                {/* Background Number */}
                <div className="absolute bottom-4 right-4 font-display text-[12rem] md:text-[14rem] text-white/[0.03] leading-none pointer-events-none group-hover:text-white/[0.06] transition-colors duration-500 z-0">
                  02
                </div>
                
                {/* Top: Exhibit Label */}
                <div className="relative z-10 font-mono text-[10px] tracking-[0.3em] text-white/40 uppercase">
                  EXHIBIT 002
                </div>

                {/* Center Content */}
                <div className="relative z-10 flex flex-col justify-center h-full gap-4 mt-8 group-hover:-translate-y-1 transition-transform duration-500">
                  <h3 className="font-display text-4xl md:text-5xl text-white uppercase leading-[0.85] tracking-tight">
                    BRAND<br/>IDENTITY
                  </h3>
                  <p className="font-serif italic text-sm text-gray-400 mb-2">
                    Logos<br/>Identity Systems<br/>Brand Guidelines
                  </p>
                  <div className="w-12 h-px bg-[var(--accent-red)] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-700 ease-out"></div>
                  
                  <div className="flex flex-col gap-1 font-mono text-[8px] uppercase tracking-widest text-gray-500 mt-4">
                    <span>TYPOGRAPHY</span>
                    <span>COLOR</span>
                    <span>VISUAL SYSTEM</span>
                  </div>
                </div>

                {/* Bottom CTA */}
                <div className="relative z-10 mt-auto pt-8">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--accent-red)] flex items-center gap-2">
                    VIEW IDENTITY <span className="group-hover:translate-x-1.5 transition-transform duration-500">→</span>
                  </span>
                </div>
              </motion.div>
            </Link>
            
            {/* Card 3: Graphic Design */}
            <Link href={`/lab/${EXHIBITIONS[2].slug}`} prefetch={true} className="block group outline-none">
              <motion.div 
                whileHover={{ y: -4, boxShadow: "0 20px 40px -10px rgba(193, 18, 31, 0.15)" }}
                transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
                className="max-md:h-auto max-md:min-h-[420px] md:aspect-[3/4] bg-black border border-white/10 relative overflow-hidden flex flex-col justify-between p-6 md:p-8 group-hover:border-white/30 transition-colors duration-500 items-center md:items-start text-center md:text-left"
              >
                {/* Decorative element: Crossing Lines */}
                <div className="absolute top-1/3 left-0 w-full h-[1px] bg-white/5 pointer-events-none group-hover:bg-white/10 transition-colors duration-500 z-0"></div>
                <div className="absolute top-0 left-1/3 w-[1px] h-full bg-white/5 pointer-events-none group-hover:bg-white/10 transition-colors duration-500 z-0"></div>

                {/* Background Number */}
                <div className="absolute -top-8 -right-4 font-display text-[14rem] text-white/[0.03] leading-none pointer-events-none group-hover:text-white/[0.06] transition-colors duration-500 z-0">
                  03
                </div>
                
                {/* Top: Exhibit Label */}
                <div className="relative z-10 font-mono text-[10px] tracking-[0.3em] text-white/40 uppercase">
                  EXHIBIT 003
                </div>

                {/* Center Content */}
                <div className="relative z-10 flex flex-col justify-center h-full gap-4 mt-8 group-hover:-translate-y-1 transition-transform duration-500">
                  <h3 className="font-display text-4xl md:text-5xl text-white uppercase leading-[0.85] tracking-tight">
                    GRAPHIC<br/>DESIGN
                  </h3>
                  <p className="font-serif italic text-sm text-gray-400 mb-2">
                    Editorial<br/>Posters<br/>Marketing
                  </p>
                  <div className="w-12 h-px bg-[var(--accent-red)] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-700 ease-out"></div>
                  
                  <div className="flex flex-col gap-1 font-mono text-[8px] uppercase tracking-widest text-gray-500 mt-4">
                    <span>GRID</span>
                    <span>TYPE</span>
                    <span>PRINT</span>
                    <span>LAYOUT</span>
                  </div>
                </div>

                {/* Bottom CTA */}
                <div className="relative z-10 mt-auto pt-8">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--accent-red)] flex items-center gap-2">
                    VIEW GRAPHICS <span className="group-hover:translate-x-1.5 transition-transform duration-500">→</span>
                  </span>
                </div>
              </motion.div>
            </Link>
          </motion.div>

          {/* Column 3 */}
          <motion.div style={{ y: isMobile ? 0 : y3 }} className="flex flex-col gap-12 md:gap-12 mt-0 md:mt-48">
            <Link href={`/lab/${EXHIBITIONS[3].slug}`} prefetch={true} className="block group outline-none">
              <motion.div 
                whileHover={{ y: -4, boxShadow: "0 20px 40px -10px rgba(193, 18, 31, 0.15)" }}
                transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
                className="max-md:h-auto max-md:min-h-[420px] md:aspect-[3/4] bg-black border border-white/10 relative overflow-hidden flex flex-col justify-between p-6 md:p-8 group-hover:border-white/30 transition-colors duration-500 items-center md:items-start text-center md:text-left"
              >
                {/* Decorative element: Concentric Circles */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] aspect-square rounded-full border border-white/5 pointer-events-none group-hover:border-white/10 transition-colors duration-500 z-0"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[45%] aspect-square rounded-full border border-white/5 pointer-events-none group-hover:border-white/10 transition-colors duration-500 z-0"></div>

                {/* Background Number */}
                <div className="absolute bottom-8 -right-8 font-display text-[16rem] text-white/[0.03] leading-none pointer-events-none group-hover:text-white/[0.06] transition-colors duration-500 z-0">
                  04
                </div>
                
                {/* Top: Exhibit Label */}
                <div className="relative z-10 font-mono text-[10px] tracking-[0.3em] text-white/40 uppercase">
                  EXHIBIT 004
                </div>

                {/* Center Content */}
                <div className="relative z-10 flex flex-col justify-center h-full gap-4 mt-8 group-hover:-translate-y-1 transition-transform duration-500">
                  <h3 className="font-display text-4xl md:text-5xl text-white uppercase leading-[0.85] tracking-tight">
                    CREATIVE<br/>EXPERIMENTS
                  </h3>
                  <p className="font-serif italic text-sm text-gray-400 mb-2">
                    Motion<br/>Generative<br/>Visual Systems
                  </p>
                  <div className="w-12 h-px bg-[var(--accent-red)] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-700 ease-out"></div>
                  
                  <div className="flex flex-col gap-1 font-mono text-[8px] uppercase tracking-widest text-gray-500 mt-4">
                    <span>PLAYGROUND</span>
                    <span>GENERATIVE</span>
                    <span>EXPLORATION</span>
                  </div>
                </div>

                {/* Bottom CTA */}
                <div className="relative z-10 mt-auto pt-8">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--accent-red)] flex items-center gap-2">
                    ENTER LAB <span className="group-hover:translate-x-1.5 transition-transform duration-500">→</span>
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
