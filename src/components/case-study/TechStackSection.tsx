export default function TechStackSection({ techStack, index }: { techStack?: string[], index: string }) {
  if (!techStack || techStack.length === 0) return null;

  return (
    <section>
      <h2 className="font-display text-[clamp(2.5rem,6vw,4.5rem)] uppercase mb-8 md:mb-12 pb-4 border-b border-[var(--grid-line)]">
        {index} / Tech Stack
      </h2>
      <div className="flex flex-wrap gap-3 md:gap-4">
        {techStack.map((tech, i) => (
          <div 
            key={i} 
            className="border border-[var(--text-primary)] px-4 py-2 md:px-6 md:py-3 font-mono text-[clamp(0.7rem,1.2vw,0.875rem)] uppercase tracking-widest hover:bg-[var(--text-primary)] hover:text-[var(--bg-primary)] transition-colors"
          >
            {tech}
          </div>
        ))}
      </div>
    </section>
  );
}
