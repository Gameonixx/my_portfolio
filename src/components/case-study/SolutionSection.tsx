export default function SolutionSection({ content, index }: { content: string, index: string }) {
  if (!content) return null;

  return (
    <section>
      <h2 className="font-display text-[clamp(2.5rem,6vw,4.5rem)] uppercase mb-8 pb-4 border-b border-[var(--grid-line)]">
        {index} / Solution
      </h2>
      <p className="font-serif italic text-[clamp(1.25rem,3vw,1.875rem)] leading-relaxed text-[var(--text-primary)] border-l-4 border-[var(--accent-red)] pl-4 md:pl-6 text-balance">
        {content}
      </p>
    </section>
  );
}
