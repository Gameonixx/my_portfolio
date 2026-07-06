export default function ArchitectureSection({ content, index }: { content: string, index: string }) {
  if (!content) return null;

  return (
    <section>
      {/* Architecture Diagram Placeholder */}
      <div className="w-full aspect-square md:aspect-video bg-[var(--paper-warm)] border-2 border-[var(--text-primary)] border-dashed flex items-center justify-center mix-blend-multiply mb-12 p-4 text-center">
        <span className="font-mono text-[clamp(0.6rem,1vw,0.75rem)] tracking-[0.2em] uppercase text-[var(--text-primary)]">
          Architecture / Systems Diagram Placeholder
        </span>
      </div>

      <h2 className="font-display text-[clamp(2.5rem,6vw,4.5rem)] uppercase mb-8 pb-4 border-b border-black/10">
        {index} / Architecture & Tech
      </h2>
      <p className="font-sans font-light text-[clamp(1rem,1.5vw,1.25rem)] leading-relaxed text-[var(--text-secondary)] mb-8 text-balance">
        {content}
      </p>
    </section>
  );
}
