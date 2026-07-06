"use client";

import { PROJECTS } from "@/data/projects";
import { notFound } from "next/navigation";
import { motion, useScroll, useSpring } from "framer-motion";
import Link from "next/link";
import PrintMarks from "@/components/ui/PrintMarks";
import { use } from "react";

// Case Study Components
import CaseStudyHero from "@/components/case-study/CaseStudyHero";
import ProblemSection from "@/components/case-study/ProblemSection";
import SolutionSection from "@/components/case-study/SolutionSection";
import ArchitectureSection from "@/components/case-study/ArchitectureSection";
import TimelineSection from "@/components/case-study/TimelineSection";
import FeatureGrid from "@/components/case-study/FeatureGrid";
import ChallengeSection from "@/components/case-study/ChallengeSection";
import ResultsSection from "@/components/case-study/ResultsSection";
import TechStackSection from "@/components/case-study/TechStackSection";
import GallerySection from "@/components/case-study/GallerySection";
import ProjectNavigation from "@/components/case-study/ProjectNavigation";
import ResearchSection from "@/components/case-study/ResearchSection";
import DesignDecisionsSection from "@/components/case-study/DesignDecisionsSection";
import LessonsLearnedSection from "@/components/case-study/LessonsLearnedSection";
import ResourcesSection from "@/components/case-study/ResourcesSection";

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

  // Dynamically build sections based on data presence to handle numbering sequentially
  const formatIndex = (i: number) => i < 10 ? `0${i}` : `${i}`;
  const sections: { id: string; label: string; render: React.ReactNode }[] = [];

  if (project.details.problem) {
    sections.push({
      id: "problem",
      label: "Problem",
      render: <ProblemSection content={project.details.problem} index={formatIndex(sections.length + 1)} key="problem" />
    });
  }
  
  if (project.details.research) {
    sections.push({
      id: "research",
      label: "Research",
      render: <ResearchSection content={project.details.research} index={formatIndex(sections.length + 1)} key="research" />
    });
  }

  if (project.details.solution) {
    sections.push({
      id: "solution",
      label: "Solution",
      render: <SolutionSection content={project.details.solution} index={formatIndex(sections.length + 1)} key="solution" />
    });
  }

  if (project.details.architecture) {
    sections.push({
      id: "architecture",
      label: "Architecture",
      render: <ArchitectureSection content={project.details.architecture} image={project.architectureImage} index={formatIndex(sections.length + 1)} key="architecture" />
    });
  }

  if (project.designDecisions && project.designDecisions.length > 0) {
    sections.push({
      id: "design-decisions",
      label: "Design Decisions",
      render: <DesignDecisionsSection decisions={project.designDecisions} index={formatIndex(sections.length + 1)} key="design-decisions" />
    });
  }

  if (project.timeline && project.timeline.length > 0) {
    sections.push({
      id: "timeline",
      label: "Timeline",
      render: <TimelineSection timeline={project.timeline} index={formatIndex(sections.length + 1)} key="timeline" />
    });
  }

  if (project.features && project.features.length > 0) {
    sections.push({
      id: "features",
      label: "Features",
      render: <FeatureGrid features={project.features} index={formatIndex(sections.length + 1)} key="features" />
    });
  }

  if (project.challenges && project.challenges.length > 0) {
    sections.push({
      id: "challenges",
      label: "Challenges",
      render: <ChallengeSection challenges={project.challenges} index={formatIndex(sections.length + 1)} key="challenges" />
    });
  }

  if ((project.results && project.results.length > 0) || project.details.outcome) {
    sections.push({
      id: "results",
      label: "Results",
      render: <ResultsSection results={project.results} outcome={project.details.outcome} index={formatIndex(sections.length + 1)} key="results" />
    });
  }

  if (project.gallery && project.gallery.length > 0) {
    sections.push({
      id: "gallery",
      label: "Gallery",
      render: <GallerySection gallery={project.gallery} index={formatIndex(sections.length + 1)} key="gallery" />
    });
  }

  if (project.techStack && project.techStack.length > 0) {
    sections.push({
      id: "tech-stack",
      label: "Tech Stack",
      render: <TechStackSection techStack={project.techStack} index={formatIndex(sections.length + 1)} key="tech-stack" />
    });
  }

  if (project.lessonsLearned && project.lessonsLearned.length > 0) {
    sections.push({
      id: "lessons-learned",
      label: "Lessons Learned",
      render: <LessonsLearnedSection lessons={project.lessonsLearned} index={formatIndex(sections.length + 1)} key="lessons-learned" />
    });
  }

  if (project.githubUrl || project.demoUrl || project.techDocUrl || project.architecturePdfUrl || project.presentationUrl) {
    sections.push({
      id: "resources",
      label: "Resources",
      render: <ResourcesSection project={project} index={formatIndex(sections.length + 1)} key="resources" />
    });
  }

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
        
        <CaseStudyHero project={project} />

        {/* Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-24 items-start">
          
          <div className="md:col-span-4 sticky top-12 md:top-32 hidden md:block border-l-2 border-[var(--text-primary)] pl-6">
            <h2 className="font-display text-[clamp(1.5rem,3vw,2.25rem)] uppercase mb-6">Index</h2>
            <ul className="flex flex-col gap-4 font-mono text-[clamp(0.6rem,1vw,0.75rem)] uppercase tracking-widest text-[var(--text-secondary)]">
              {sections.map((section, i) => (
                <li key={section.id}>
                  {formatIndex(i + 1)} / {section.label}
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-8 flex flex-col gap-16 md:gap-24">
            {sections.map((section) => section.render)}
          </div>
        </div>

        <ProjectNavigation currentSlug={project.slug} />

      </main>
    </div>
  );
}
