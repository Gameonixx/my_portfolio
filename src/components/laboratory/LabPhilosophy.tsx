export default function LabPhilosophy({ content }: { content?: string }) {
  if (!content) return null;
  
  return (
    <section className="mb-24 md:mb-32">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 bg-[var(--text-primary)] text-[var(--bg-primary)] p-8 md:p-16 relative overflow-hidden">
        <div className="absolute inset-0 halftone-bg opacity-30 invert mix-blend-screen pointer-events-none"></div>
        
        <div className="md:col-span-4 lg:col-span-3 relative z-10">
          <h2 className="font-mono text-sm tracking-[0.2em] uppercase text-[var(--bg-primary)]/50 border-t border-[var(--bg-primary)]/30 pt-4">
            Design Philosophy
          </h2>
        </div>
        <div className="md:col-span-8 lg:col-span-9 relative z-10">
          <p className="font-serif italic text-xl md:text-3xl leading-relaxed text-[var(--bg-primary)] text-balance">
            "{content}"
          </p>
        </div>
      </div>
    </section>
  );
}
