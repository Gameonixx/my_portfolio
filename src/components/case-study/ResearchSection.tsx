export default function ResearchSection({ content, index }: { content: string, index: string }) {
  if (!content) return null;

  return (
    <section>
      <h2 className="font-display text-[clamp(2.5rem,6vw,4.5rem)] uppercase mb-8 pb-4 border-b border-[var(--grid-line)]">
        {index} / Research
      </h2>
      <p className="font-sans font-light text-[clamp(1.125rem,2vw,1.5rem)] leading-relaxed text-[var(--text-secondary)] text-balance">
        {content}
      </p>
    </section>
  );
}
