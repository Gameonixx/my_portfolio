type Result = { metric: string; value: string };

export default function ResultsSection({ results, outcome, index }: { results?: Result[], outcome?: string, index: string }) {
  if (!results?.length && !outcome) return null;

  return (
    <section>
      <h2 className="font-display text-[clamp(2.5rem,6vw,4.5rem)] uppercase mb-8 md:mb-12 pb-4 border-b border-[var(--grid-line)]">
        {index} / Results
      </h2>
      
      <div className="bg-[var(--text-primary)] text-[var(--bg-primary)] p-6 md:p-12 relative overflow-hidden mb-12">
        <div className="absolute inset-0 halftone-bg opacity-30 invert mix-blend-screen"></div>
        {outcome && (
          <p className="relative z-10 font-serif italic text-[clamp(1.5rem,4vw,2.5rem)] leading-snug text-balance">
            {outcome}
          </p>
        )}
      </div>

      {results && results.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {results.slice(0, 4).map((result, i) => (
            <div key={i} className="flex flex-col justify-center h-full min-h-[140px] border-t-2 border-[var(--text-primary)] pt-6">
              <span className="font-display text-[clamp(1.25rem,2vw,2rem)] leading-tight text-[var(--accent-red)] mb-3 break-words hyphens-auto">
                {result.value}
              </span>
              <span className="font-mono text-[clamp(0.6rem,1vw,0.75rem)] uppercase tracking-widest text-[var(--text-secondary)]">
                {result.metric}
              </span>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
