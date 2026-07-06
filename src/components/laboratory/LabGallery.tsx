"use client";

import { motion } from "framer-motion";
import { GalleryItem } from "@/data/laboratory";

export default function LabGallery({ items }: { items: GalleryItem[] }) {
  if (!items || items.length === 0) return null;

  return (
    <section className="mb-24 md:mb-48">
      <h2 className="font-display text-[clamp(2.5rem,6vw,4.5rem)] uppercase mb-8 md:mb-12 pb-4 border-b border-[var(--grid-line)]">
        Selected Works
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24">
        {items.map((item, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: index % 2 === 0 ? 0 : 0.2 }}
            className={`flex flex-col group ${item.featured ? 'md:col-span-2' : ''}`}
          >
            {/* Elegant Placeholder Frame */}
            <div className={`w-full ${item.featured ? 'aspect-video' : 'aspect-[4/3]'} bg-white border border-[var(--grid-line)] shadow-sm relative overflow-hidden mb-6 group-hover:border-[var(--text-primary)]/20 transition-colors`}>
              <div className="absolute inset-0 halftone-bg opacity-5 pointer-events-none z-10"></div>
              {item.thumbnail ? (
                <img 
                  src={item.thumbnail} 
                  alt={item.title || "Gallery Item"} 
                  className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-[cubic-bezier(0.76,0,0.24,1)]"
                  loading="lazy"
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center group-hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)]">
                  <span className="font-mono text-xs uppercase tracking-widest text-[var(--accent-red)] border border-[var(--grid-line)] px-4 py-2 bg-white shadow-sm flex items-center gap-3 relative z-10">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-red)] hidden md:block"></span>
                    Artwork Placeholder
                  </span>
                </div>
              )}
            </div>

            {/* Metadata */}
            <div className="flex flex-col md:flex-row justify-between items-start gap-4">
              <div>
                <h3 className="font-display text-2xl md:text-3xl text-[var(--text-primary)] mb-2 group-hover:text-[var(--accent-red)] transition-colors">
                  {item.title}
                </h3>
                {item.description && (
                  <p className="font-serif italic text-[var(--text-secondary)] text-sm md:text-base max-w-md">
                    {item.description}
                  </p>
                )}
              </div>
              
              <div className="flex flex-col items-start md:items-end gap-1 text-left md:text-right">
                <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-widest text-[var(--text-secondary)]">
                  {item.category && <span>{item.category}</span>}
                  {item.category && item.year && <span className="w-4 h-px bg-[var(--text-primary)]/30"></span>}
                  {item.year && <span>{item.year}</span>}
                </div>
                {item.tools && item.tools.length > 0 && (
                  <div className="font-mono text-[9px] uppercase tracking-widest text-[var(--text-primary)]/40 mt-2">
                    {item.tools.join(" / ")}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
