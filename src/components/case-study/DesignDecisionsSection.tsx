type Decision = { title: string; decision: string; reason: string };

export default function DesignDecisionsSection({ decisions, index }: { decisions?: Decision[], index: string }) {
  if (!decisions || decisions.length === 0) return null;

  return (
    <section>
      <h2 className="font-display text-[clamp(2.5rem,6vw,4.5rem)] uppercase mb-8 md:mb-12 pb-4 border-b border-[var(--grid-line)]">
        {index} / Engineering Decisions
      </h2>
      <div className="flex flex-col gap-10 md:gap-16">
        {decisions.map((item, i) => (
          <div key={i} className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 border-l-4 border-[var(--accent-red)] pl-4 md:pl-8">
            <div className="md:col-span-4">
              <h3 className="font-mono text-[clamp(0.75rem,1vw,0.875rem)] uppercase tracking-widest text-[var(--text-secondary)] mb-2">Decision</h3>
              <p className="font-display text-[clamp(1.5rem,3vw,2.5rem)] uppercase leading-tight text-[var(--text-primary)]">
                {item.title}
              </p>
            </div>
            <div className="md:col-span-8 flex flex-col gap-4">
              <div>
                <h4 className="font-mono text-[clamp(0.6rem,1vw,0.75rem)] uppercase tracking-[0.2em] text-[var(--text-secondary)] mb-1">Architecture Choice</h4>
                <p className="font-sans text-[clamp(1rem,1.5vw,1.125rem)] text-[var(--text-primary)] font-medium">
                  {item.decision}
                </p>
              </div>
              <div>
                <h4 className="font-mono text-[clamp(0.6rem,1vw,0.75rem)] uppercase tracking-[0.2em] text-[var(--text-secondary)] mb-1">Trade-off / Reason</h4>
                <p className="font-serif italic text-[clamp(1rem,1.5vw,1.125rem)] text-[var(--text-secondary)] leading-relaxed text-balance">
                  {item.reason}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
