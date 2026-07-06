"use client";

import Link from "next/link";
import { ProjectData, PROJECTS } from "@/data/projects";

export default function ProjectNavigation({ currentSlug }: { currentSlug: string }) {
  const currentIndex = PROJECTS.findIndex(p => p.slug === currentSlug);
  
  if (currentIndex === -1) return null;

  const prevProject = currentIndex > 0 ? PROJECTS[currentIndex - 1] : PROJECTS[PROJECTS.length - 1];
  const nextProject = currentIndex < PROJECTS.length - 1 ? PROJECTS[currentIndex + 1] : PROJECTS[0];

  return (
    <section className="mt-32 pt-16 border-t-2 border-[var(--text-primary)] flex flex-col md:flex-row justify-between items-center gap-12">
      <Link 
        href={prevProject.caseStudyUrl}
        className="group flex flex-col items-start w-full md:w-1/2 focus:outline-none focus:ring-4 focus:ring-[var(--accent-red)]/50 p-4 transition-all"
      >
        <span className="font-mono text-[clamp(0.6rem,1vw,0.75rem)] tracking-[0.2em] uppercase text-[var(--text-secondary)] mb-4 group-hover:text-[var(--accent-red)] transition-colors">
          Previous Project
        </span>
        <span className="font-display text-[clamp(2rem,5vw,3.75rem)] uppercase group-hover:pl-4 transition-all duration-300">
          ← {prevProject.title}
        </span>
      </Link>

      <div className="hidden md:block w-px h-24 bg-[var(--text-primary)]"></div>

      <Link 
        href={nextProject.caseStudyUrl}
        className="group flex flex-col items-end w-full md:w-1/2 text-right focus:outline-none focus:ring-4 focus:ring-[var(--accent-red)]/50 p-4 transition-all"
      >
        <span className="font-mono text-[clamp(0.6rem,1vw,0.75rem)] tracking-[0.2em] uppercase text-[var(--text-secondary)] mb-4 group-hover:text-[var(--accent-red)] transition-colors">
          Next Project
        </span>
        <span className="font-display text-[clamp(2rem,5vw,3.75rem)] uppercase group-hover:pr-4 transition-all duration-300">
          {nextProject.title} →
        </span>
      </Link>
    </section>
  );
}
