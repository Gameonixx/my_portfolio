import Image from "next/image";

export default function ArchitectureSection({ content, index, image }: { content: string, index: string, image?: string }) {
  if (!content) return null;

  return (
    <section>
      {/* Architecture Diagram */}
      <div className="w-full aspect-square md:aspect-video bg-white border border-[var(--grid-line)] flex items-center justify-center mb-12 p-4 text-center shadow-sm relative overflow-hidden">
        {image ? (
          <Image 
            src={image} 
            alt="Architecture / Systems Diagram"
            fill
            className="object-contain p-2 md:p-4"
            sizes="100vw"
          />
        ) : (
          <>
            <div className="absolute inset-0 halftone-bg opacity-5 pointer-events-none"></div>
            <span className="font-mono text-[clamp(0.6rem,1vw,0.75rem)] tracking-[0.2em] uppercase text-[var(--accent-red)] border border-[var(--grid-line)] px-6 py-3 bg-white shadow-sm flex items-center gap-3 relative z-10">
              <span className="w-2 h-2 rounded-full bg-[var(--accent-red)] hidden md:block"></span>
              Architecture / Systems Diagram
            </span>
          </>
        )}
      </div>

      <h2 className="font-display text-[clamp(2.5rem,6vw,4.5rem)] uppercase mb-8 pb-4 border-b border-[var(--grid-line)]">
        {index} / Architecture & Tech
      </h2>
      <p className="font-sans font-light text-[clamp(1rem,1.5vw,1.25rem)] leading-relaxed text-[var(--text-secondary)] mb-8 text-balance">
        {content}
      </p>
    </section>
  );
}
