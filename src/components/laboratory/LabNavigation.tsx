import Link from "next/link";
import { EXHIBITIONS } from "@/data/laboratory";

export default function LabNavigation({ currentSlug }: { currentSlug: string }) {
  const currentIndex = EXHIBITIONS.findIndex(e => e.slug === currentSlug);
  
  if (currentIndex === -1) return null;
  
  const prevExhibition = currentIndex > 0 ? EXHIBITIONS[currentIndex - 1] : EXHIBITIONS[EXHIBITIONS.length - 1];
  const nextExhibition = currentIndex < EXHIBITIONS.length - 1 ? EXHIBITIONS[currentIndex + 1] : EXHIBITIONS[0];

  return (
    <nav className="border-t border-[var(--text-primary)]/20 mt-24 md:mt-48 pt-12 md:pt-24 mb-24">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-0">
        
        {/* Previous */}
        <Link href={`/lab/${prevExhibition.slug}`} className="group flex flex-col items-start gap-4 md:border-r border-[var(--text-primary)]/20 md:pr-12 outline-none">
          <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--text-secondary)] group-hover:text-[var(--text-primary)] transition-colors">
            Previous Exhibition
          </span>
          <h3 className="font-display text-4xl md:text-5xl text-[var(--text-primary)] group-hover:text-[var(--accent-red)] transition-colors">
            {prevExhibition.title}
          </h3>
        </Link>
        
        {/* Next */}
        <Link href={`/lab/${nextExhibition.slug}`} className="group flex flex-col items-start md:items-end gap-4 md:pl-12 outline-none text-left md:text-right">
          <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--text-secondary)] group-hover:text-[var(--text-primary)] transition-colors">
            Next Exhibition
          </span>
          <h3 className="font-display text-4xl md:text-5xl text-[var(--text-primary)] group-hover:text-[var(--accent-red)] transition-colors">
            {nextExhibition.title}
          </h3>
        </Link>
        
      </div>
    </nav>
  );
}
