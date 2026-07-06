export default function LabOverview({ content }: { content?: string }) {
  if (!content) return null;
  
  return (
    <section className="mb-24 md:mb-32">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
        <div className="md:col-span-4 lg:col-span-3">
          <h2 className="font-mono text-sm tracking-[0.2em] uppercase text-[var(--text-secondary)] border-t border-[var(--text-primary)] pt-4">
            Overview
          </h2>
        </div>
        <div className="md:col-span-8 lg:col-span-9">
          <p className="font-serif italic text-xl md:text-3xl leading-relaxed text-[var(--text-primary)]">
            {content}
          </p>
        </div>
      </div>
    </section>
  );
}
