type TimelineItem = { title: string; date?: string; description: string };

export default function TimelineSection({ timeline, index }: { timeline?: TimelineItem[], index: string }) {
  if (!timeline || timeline.length === 0) return null;

  return (
    <section>
      <h2 className="font-display text-[clamp(2.5rem,6vw,4.5rem)] uppercase mb-8 md:mb-12 pb-4 border-b border-[var(--grid-line)]">
        {index} / Timeline
      </h2>
      <div className="flex flex-col gap-10 md:gap-12 border-l-2 border-[var(--text-primary)] pl-6 md:pl-12 ml-2 md:ml-4">
        {timeline.map((item, i) => (
          <div key={i} className="relative">
            {/* Timeline dot */}
            <div className="absolute w-3 h-3 bg-[var(--accent-red)] rounded-full -left-[31px] md:-left-[55px] top-1.5 md:top-2"></div>
            
            {item.date && (
              <div className="font-mono text-[10px] md:text-xs uppercase tracking-widest text-[var(--text-secondary)] mb-2">
                {item.date}
              </div>
            )}
            <h3 className="font-display text-[clamp(1.5rem,4vw,2.25rem)] uppercase mb-3 md:mb-4">{item.title}</h3>
            <p className="font-sans text-[clamp(0.9rem,1.5vw,1rem)] text-[var(--text-secondary)] leading-relaxed text-balance">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
