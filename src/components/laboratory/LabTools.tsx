export default function LabTools() {
  return (
    <section className="mb-24 md:mb-32">
       <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
        <div className="md:col-span-4 lg:col-span-3">
          <h2 className="font-mono text-sm tracking-[0.2em] uppercase text-[var(--text-secondary)] border-t border-[var(--text-primary)]/20 pt-4">
            Core Toolkit
          </h2>
        </div>
        <div className="md:col-span-8 lg:col-span-9 flex flex-wrap gap-4">
           {/* Elegant Placeholder Tools */}
           {["Figma", "Illustrator", "Photoshop", "After Effects", "InDesign", "Cinema 4D"].map((tool, i) => (
             <span 
                key={i} 
                className="px-6 py-3 border border-[var(--text-primary)]/20 font-mono text-xs uppercase tracking-widest text-[var(--text-primary)] hover:border-[var(--accent-red)] hover:text-[var(--accent-red)] transition-colors cursor-default"
             >
               {tool}
             </span>
           ))}
        </div>
      </div>
    </section>
  );
}
