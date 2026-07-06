"use client";

import { PROJECTS } from "@/data/projects";
import { notFound } from "next/navigation";
import { motion, useScroll, useSpring } from "framer-motion";
import Link from "next/link";
import PrintMarks from "@/components/ui/PrintMarks";
import { use } from "react";

export default function ProjectCaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = use(params);
  const project = PROJECTS.find((p) => p.slug === resolvedParams.slug);

  if (!project) {
    notFound();
  }

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] pb-32">
      {/* Reading Progress Indicator */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-[var(--accent-red)] z-50 origin-left"
        style={{ scaleX }}
      />
      <PrintMarks />

      {/* Navigation */}
      <nav className="w-full max-w-[1440px] mx-auto px-6 md:px-12 py-8 flex justify-between items-center relative z-20 mix-blend-difference text-white">
        <Link href="/" className="font-mono text-xs tracking-widest uppercase hover:text-[var(--accent-red)] transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--accent-red)] focus:ring-offset-4 focus:ring-offset-black">
          ← Back to Portfolio
        </Link>
        <div className="font-mono text-[10px] tracking-[0.2em] uppercase opacity-50">
          CASE STUDY / {project.year}
        </div>
      </nav>

      <main className="w-full max-w-[1440px] mx-auto px-6 md:px-12 mt-12 md:mt-24">
        
        {/* Header Section */}
        <header className="mb-24 md:mb-32">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="flex gap-4 font-mono text-xs uppercase tracking-widest text-[var(--text-secondary)] items-center mb-8"
          >
            <span>{project.year}</span>
            <div className="w-12 h-px bg-current"></div>
            <span style={{ color: project.accent }}>{project.roles.join(" / ")}</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.1, ease: [0.76, 0, 0.24, 1] }}
            className="font-display text-[15vw] md:text-[10vw] leading-[0.8] uppercase tracking-tighter mb-12"
          >
            {project.title}
          </motion.h1>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="flex flex-wrap gap-6"
          >
            <motion.a 
              href={project.demoUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              aria-label="View Live Demo"
              className="bg-[var(--text-primary)] text-[var(--bg-primary)] px-8 py-4 font-mono text-sm tracking-[0.2em] uppercase focus:outline-none focus:ring-4 focus:ring-[var(--accent-red)]/50 transition-all hover:bg-[var(--accent-red)]"
            >
              Live Demo
            </motion.a>
            <motion.a 
              href={project.githubUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              aria-label="View GitHub Repository"
              className="border-2 border-[var(--text-primary)] text-[var(--text-primary)] px-8 py-4 font-mono text-sm tracking-[0.2em] uppercase focus:outline-none focus:ring-4 focus:ring-[var(--accent-red)]/50 transition-all hover:text-[var(--accent-red)] hover:border-[var(--accent-red)]"
            >
              GitHub Repo
            </motion.a>
          </motion.div>
        </header>

        {/* Hero Image Block */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.4, ease: [0.76, 0, 0.24, 1] }}
          className="w-full h-[60vh] md:h-[80vh] bg-[#111] mb-32 relative overflow-hidden flex items-center justify-center border border-[var(--text-primary)]"
        >
          <div className="absolute inset-0 halftone-bg opacity-20 invert mix-blend-screen pointer-events-none"></div>
          <span className="font-mono text-sm tracking-[0.3em] uppercase text-white/50 border border-white/20 px-6 py-3">
            Cinematic Hero Asset Placeholder
          </span>
        </motion.div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-24 items-start">
          
          <div className="md:col-span-4 sticky top-12 md:top-32 hidden md:block border-l-2 border-[var(--text-primary)] pl-6">
            <h2 className="font-display text-4xl uppercase mb-6">Index</h2>
            <ul className="flex flex-col gap-4 font-mono text-xs uppercase tracking-widest text-[var(--text-secondary)]">
              <li>01 / Problem</li>
              <li>02 / Research</li>
              <li>03 / Solution</li>
              <li>04 / Architecture</li>
              <li>05 / Outcome</li>
            </ul>
          </div>

          <div className="md:col-span-8 flex flex-col gap-24">
            
            <section>
              <h2 className="font-display text-5xl md:text-7xl uppercase mb-8 pb-4 border-b border-black/10">01 / Problem</h2>
              <p className="font-serif italic text-xl md:text-3xl leading-relaxed text-[var(--text-primary)]">
                {project.details.problem}
              </p>
            </section>

            <section>
              <h2 className="font-display text-5xl md:text-7xl uppercase mb-8 pb-4 border-b border-black/10">02 / Research</h2>
              <p className="font-sans font-light text-lg md:text-xl leading-relaxed text-[var(--text-secondary)]">
                {project.details.research}
              </p>
            </section>

            <section>
              <h2 className="font-display text-5xl md:text-7xl uppercase mb-8 pb-4 border-b border-black/10">03 / Solution</h2>
              <p className="font-serif italic text-xl md:text-3xl leading-relaxed text-[var(--text-primary)] border-l-4 border-[var(--accent-red)] pl-6">
                {project.details.solution}
              </p>
            </section>

            {/* Architecture Diagram Placeholder */}
            <div className="w-full h-[50vh] bg-[var(--paper-warm)] border-2 border-[var(--text-primary)] border-dashed flex items-center justify-center mix-blend-multiply my-12">
               <span className="font-mono text-xs tracking-[0.2em] uppercase text-[var(--text-primary)]">
                 Architecture / Systems Diagram Placeholder
               </span>
            </div>

            <section>
              <h2 className="font-display text-5xl md:text-7xl uppercase mb-8 pb-4 border-b border-black/10">04 / Architecture & Tech</h2>
              <p className="font-sans font-light text-lg md:text-xl leading-relaxed text-[var(--text-secondary)] mb-8">
                {project.details.architecture}
              </p>
            </section>

            <section>
              <h2 className="font-display text-5xl md:text-7xl uppercase mb-8 pb-4 border-b border-black/10">05 / Outcome</h2>
              <div className="bg-[var(--text-primary)] text-[var(--bg-primary)] p-8 md:p-12 relative overflow-hidden">
                <div className="absolute inset-0 halftone-bg opacity-30 invert mix-blend-screen"></div>
                <p className="relative z-10 font-serif italic text-2xl md:text-4xl leading-snug">
                  {project.details.outcome}
                </p>
              </div>
            </section>

          </div>
        </div>

      </main>
    </div>
  );
}
