"use client";

import { motion } from "framer-motion";
import { ProjectData } from "@/data/projects";
import Image from "next/image";

export default function CaseStudyHero({ project }: { project: ProjectData }) {
  return (
    <header className="mb-24 md:mb-32">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        className="flex flex-wrap gap-2 md:gap-4 font-mono text-[clamp(0.6rem,1vw,0.75rem)] uppercase tracking-widest text-[var(--text-secondary)] items-center mb-6 md:mb-8"
      >
        <span>{project.year}</span>
        <div className="w-8 md:w-12 h-px bg-current"></div>
        <span style={{ color: project.accent }}>{project.roles.join(" / ")}</span>
      </motion.div>

      <motion.h1 
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.1, ease: [0.76, 0, 0.24, 1] }}
        className="font-display text-[clamp(4rem,10vw,12rem)] leading-[0.8] uppercase tracking-tighter mb-8 md:mb-12 text-balance text-[var(--text-primary)]"
      >
        {project.title}
      </motion.h1>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.3 }}
        className="flex flex-wrap gap-6"
      >
        {project.demoUrl && project.demoUrl !== "#" && (
          <motion.a 
            href={project.demoUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="bg-[var(--text-primary)] text-white px-8 py-4 font-mono text-sm tracking-[0.2em] uppercase transition-all hover:bg-[var(--accent-red)] focus:outline-none focus:ring-4 focus:ring-[var(--accent-red)]/50"
          >
            Live Demo
          </motion.a>
        )}
        {project.githubUrl && project.githubUrl !== "#" && (
          <motion.a 
            href={project.githubUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="border-2 border-[var(--text-primary)] text-[var(--text-primary)] px-8 py-4 font-mono text-sm tracking-[0.2em] uppercase transition-all hover:bg-[var(--text-primary)] hover:text-white focus:outline-none focus:ring-4 focus:ring-[var(--accent-red)]/50"
          >
            GitHub Repo
          </motion.a>
        )}
        <motion.a 
          href={project.architecturePdfUrl || "#architecture"} 
          target={project.architecturePdfUrl ? "_blank" : undefined}
          rel={project.architecturePdfUrl ? "noopener noreferrer" : undefined}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="border-2 border-[var(--text-primary)] text-[var(--text-primary)] px-8 py-4 font-mono text-sm tracking-[0.2em] uppercase transition-all hover:bg-[var(--text-primary)] hover:text-white focus:outline-none focus:ring-4 focus:ring-[var(--accent-red)]/50"
        >
          View Architecture
        </motion.a>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, delay: 0.4, ease: [0.76, 0, 0.24, 1] }}
        className="w-full h-[60vh] md:h-[80vh] bg-white mt-16 md:mt-24 relative overflow-hidden flex items-center justify-center border border-[var(--grid-line)] shadow-sm"
      >
        {project.heroImage ? (
          <Image 
            src={project.heroImage} 
            alt={`${project.title} Hero Image`}
            fill
            className="object-contain p-4 md:p-8"
            sizes="100vw"
            priority
          />
        ) : (
          <>
            <div className="absolute inset-0 halftone-bg opacity-5 pointer-events-none"></div>
            <span className="font-mono text-sm tracking-[0.3em] uppercase text-[var(--accent-red)] border border-[var(--grid-line)] px-6 py-3 bg-white shadow-sm flex items-center gap-3 relative z-10">
              <span className="w-2 h-2 rounded-full bg-[var(--accent-red)]"></span>
              Hero Asset Placeholder
            </span>
          </>
        )}
      </motion.div>
    </header>
  );
}
