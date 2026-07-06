export default function ProblemSection({ content, index }: { content: string, index: string }) {
  if (!content) return null;

  return (
    <section>
      <h2 className="font-display text-[clamp(2.5rem,6vw,4.5rem)] uppercase mb-8 pb-4 border-b border-[var(--grid-line)]">
        {index} / Problem
      </h2>
      <p className="font-serif italic text-[clamp(1.25rem,3vw,1.875rem)] leading-relaxed text-[var(--text-primary)] text-balance">
        {content}
      </p>
    </section>
  );
}
