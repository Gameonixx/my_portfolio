"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import PrintMarks from "@/components/ui/PrintMarks";
import Image from "next/image";

import Link from "next/link";
import { PROJECTS } from "@/data/projects";

export default function Archives() {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: targetRef });

  // 4 projects = 400vw total width. Scroll from 0 to -75% (3/4th)
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-75%"]);

  return (
    <section id="work" ref={targetRef} className="relative h-[400vh] bg-[var(--bg-primary)] border-t-2 border-[var(--text-primary)]">
      <div className="sticky top-0 h-screen flex items-center overflow-hidden">
        
        {/* Editorial Metadata Block */}
        <div className="absolute top-2 md:top-12 left-6 md:left-12 flex flex-col gap-1 font-mono text-[10px] md:text-xs tracking-[0.25em] uppercase text-[var(--text-secondary)] border-l-2 border-[var(--text-primary)] pl-4 z-30 pointer-events-none mix-blend-difference text-white">
          <span>ISSUE 003</span>
          <span>ARCHIVES</span>
          <span className="font-bold">THE CASE STUDIES</span>
        </div>

        {/* Global Progress Affordance */}
        <div className="absolute bottom-12 left-6 md:left-12 w-[150px] md:w-[200px] h-px bg-[var(--text-primary)]/20 z-30 mix-blend-difference">
          <motion.div 
            className="h-full bg-white origin-left"
            style={{ scaleX: scrollYProgress }}
          />
          <span className="absolute -top-4 left-0 font-mono text-[8px] tracking-widest uppercase text-white/50">Progression</span>
        </div>

        <motion.div style={{ x }} className="flex h-full w-[400vw]">
          {PROJECTS.map((project, index) => {
            const layoutType = index % 3;

            return (
              <Link key={project.slug} href={project.caseStudyUrl} className="block w-[100vw] h-full flex-shrink-0 focus:outline-none focus:ring-4 focus:ring-inset focus:ring-[var(--accent-red)]">
                <motion.div 
                  className="h-full w-full relative max-md:overflow-y-auto md:overflow-hidden border-r-4 border-black group cursor-pointer transition-all duration-500 max-md:pb-12"
                  style={{ backgroundColor: project.bgColor }}
                  whileHover={{ 
                    y: -5,
                    boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
                    borderColor: "var(--accent-red)"
                  }}
                  transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
                >
                  <PrintMarks />
                
                {/* Grid Reference Metadata */}
                <div className="absolute bottom-6 right-6 font-mono text-[8px] uppercase tracking-widest text-[var(--text-primary)]/40 pointer-events-none z-20">
                  {project.gridRef} / VOL. 1
                </div>

                {/* Halftone texture overlay */}
                <div className="absolute inset-0 halftone-bg opacity-30 pointer-events-none"></div>

                <div className="relative h-full w-full max-w-[1440px] mx-auto px-6 md:px-24 flex flex-col justify-center">
                  
                  {/* Shared Index */}
                  <div className="absolute right-6 md:right-24 top-24 font-display text-[15vw] md:text-[10vw] leading-none opacity-5 text-black pointer-events-none mix-blend-multiply">
                    0{index + 1}
                  </div>

                  {layoutType === 0 && (
                    /* Layout A: Text Left, Print Block Right */
                    <div className="flex flex-col md:flex-row gap-6 md:gap-24 w-full min-h-full max-md:justify-start md:justify-center items-center pt-20 pb-20 md:pt-0 md:pb-0">
                      <div className="w-full md:w-1/2 flex flex-col gap-4 md:gap-12 z-10">
                        <div className="font-mono text-[10px] md:text-xs uppercase tracking-widest text-[var(--text-secondary)] flex items-center gap-2 md:gap-4">
                          <span>{project.year}</span>
                          <div className="w-8 h-px bg-current"></div>
                          <span style={{ color: project.accent }}>Feature</span>
                        </div>
                        <h3 className="font-display text-4xl sm:text-5xl md:text-8xl leading-[0.8] uppercase text-[var(--text-primary)] text-balance group-hover:translate-x-4 transition-transform duration-500 mt-2 md:mt-0">
                          {project.title}
                        </h3>
                        <p className="font-serif italic text-sm sm:text-base md:text-3xl text-[var(--text-primary)] max-w-lg leading-relaxed border-l-2 border-[var(--text-primary)]/20 pl-4 md:pl-6">
                          {project.description}
                        </p>
                        <div className="flex flex-wrap gap-2 md:gap-4 border-t border-[var(--text-primary)]/30 pt-4 md:pt-6 mt-2 md:mt-4">
                          {project.roles.map((r, i) => (
                            <span key={i} className="font-mono text-[8px] md:text-[9px] uppercase tracking-[0.2em]">{r}</span>
                          ))}
                        </div>
                      </div>
                      <div className="w-[95%] mx-auto md:w-1/2 border border-[var(--text-primary)] flex items-center justify-center overflow-hidden bg-black/5 relative mix-blend-multiply p-3 md:p-4 mt-6 md:mt-0 max-md:h-auto max-md:flex-shrink-0">
                        <div className="relative w-full h-auto flex items-center justify-center group-hover:scale-105 transition-transform duration-700">
                          {project.homeHeroImage ? (
                            <img 
                              src={project.homeHeroImage} 
                              alt={project.title} 
                              className="w-full h-auto object-contain object-center block" 
                            />
                          ) : (
                            <div className="w-full py-24 flex items-center justify-center relative">
                              <div className="absolute inset-4 border border-[var(--text-primary)]/20 border-dashed"></div>
                              <span className="font-mono text-[10px] tracking-[0.2em] uppercase bg-[var(--bg-primary)] px-4 py-2 border border-[var(--text-primary)] rotate-90 md:rotate-0 z-10 text-center">
                                Duotone Asset Placeholder
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                  {layoutType === 1 && (
                    /* Layout B: Center Stacked, Bleeding Image */
                    <div className="flex flex-col w-full min-h-full max-md:justify-start md:justify-start pt-20 md:pt-48 relative pb-20 md:pb-0">
                      <div className="w-full flex flex-col md:flex-row md:justify-between md:items-end border-b border-[var(--text-primary)] pb-4 md:pb-8 mb-4 md:mb-8 z-10 gap-2 md:gap-0">
                        <h3 className="font-display text-4xl sm:text-5xl md:text-[8vw] leading-[0.8] uppercase text-[var(--text-primary)] m-0 group-hover:translate-x-4 transition-transform duration-500">
                          {project.title}
                        </h3>
                        <div className="flex flex-wrap gap-2 md:gap-4 font-mono text-[8px] md:text-[9px] uppercase tracking-[0.2em]">
                          {project.roles.map((r, i) => <span key={i}>{r}</span>)}
                        </div>
                      </div>
                      <div className="flex justify-start w-full z-10 mb-6 md:mb-12">
                         <p className="font-serif italic text-sm sm:text-base md:text-3xl max-w-2xl border-l-2 md:border-l-4 border-black pl-4 md:pl-6 py-1 md:py-2">
                          {project.description}
                        </p>
                      </div>
                      <div className="w-[95%] mx-auto bg-[#0a0a0a] relative overflow-hidden flex items-center justify-center border border-black mix-blend-multiply p-3 md:p-4 mt-6 md:mt-0 max-md:h-auto max-md:flex-shrink-0">
                        <div className="relative w-full h-auto flex items-center justify-center group-hover:scale-105 transition-transform duration-700">
                          <div className="absolute inset-0 opacity-40 halftone-bg invert pointer-events-none"></div>
                          {project.homeHeroImage ? (
                            <img 
                              src={project.homeHeroImage} 
                              alt={project.title} 
                              className="w-full h-auto object-contain object-center relative z-10 block" 
                            />
                          ) : (
                            <div className="w-full py-24 flex items-center justify-center relative z-10">
                              <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-white/50 border border-white/20 px-4 py-2 text-center">
                                Cinematic Crop Placeholder
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                  {layoutType === 2 && (
                    /* Layout C: Image Left, Indented Text Right */
                    <div className="flex flex-col md:flex-row-reverse gap-6 md:gap-24 w-full min-h-full max-md:justify-start md:justify-center items-center pt-20 pb-20 md:pt-0 md:pb-0">
                      <div className="w-full md:w-[40%] flex flex-col gap-4 md:gap-8 z-10 pl-0 md:pl-12 md:border-l border-[var(--text-primary)]/30 mt-2 md:mt-0">
                        <h3 className="font-display text-4xl sm:text-5xl md:text-7xl leading-[0.8] uppercase text-[var(--text-primary)] group-hover:translate-x-4 transition-transform duration-500 break-words">
                          {project.title}
                        </h3>
                        <p className="font-sans font-light text-sm sm:text-base md:text-xl text-[var(--text-primary)]/80 leading-relaxed bg-white/20 p-3 md:p-4 border border-black/5">
                          {project.description}
                        </p>
                        <div className="flex flex-wrap gap-2 mt-2 md:mt-4">
                          {project.roles.map((r, i) => (
                            <span key={i} className="font-mono text-[8px] md:text-[9px] uppercase tracking-[0.2em] bg-[var(--text-primary)] text-[var(--bg-primary)] px-2 py-1">
                              {r}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="w-[95%] mx-auto md:w-[60%] bg-[#111111] flex items-center justify-center relative grayscale contrast-150 mix-blend-multiply border border-black overflow-hidden p-3 md:p-4 mt-6 md:mt-0 max-md:h-auto max-md:flex-shrink-0">
                        <div className="relative w-full h-auto flex items-center justify-center group-hover:scale-105 transition-transform duration-700">
                          <div className="absolute inset-0 halftone-bg opacity-30 invert pointer-events-none"></div>
                          {project.homeHeroImage ? (
                            <img 
                              src={project.homeHeroImage} 
                              alt={project.title} 
                              className="w-full h-auto object-contain object-center relative z-10 block" 
                            />
                          ) : (
                            <div className="w-full py-24 flex items-center justify-center relative z-10">
                              <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-white bg-black px-4 py-2 border border-white/20 text-center">
                                High Contrast B&W Asset
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                </div>
                </motion.div>
              </Link>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
