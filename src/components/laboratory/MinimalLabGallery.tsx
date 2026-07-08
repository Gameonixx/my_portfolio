"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ExhibitionData } from "@/data/laboratory";

const GalleryMedia = ({ src, alt, priority = false }: { src: string, alt: string, priority?: boolean }) => {
  const [hasError, setHasError] = useState(false);

  return (
    <div className="w-full border border-[var(--grid-line)] shadow-sm relative overflow-hidden transition-colors">
      {/* Empty frame with paper texture */}
      <div className="absolute inset-0 bg-[var(--bg-primary)] z-0"></div>
      <div className="absolute inset-0 halftone-bg opacity-5 pointer-events-none z-10"></div>
      
      {!hasError && (
        <Image 
          src={src} 
          alt={alt}
          width={0}
          height={0}
          priority={priority}
          className="w-full h-auto object-contain object-center relative z-20"
          sizes="100vw"
          onError={() => setHasError(true)}
        />
      )}
    </div>
  );
};

export default function MinimalLabGallery({ exhibition, slug, images = [], heroFile = null }: { exhibition: ExhibitionData, slug: string, images?: string[], heroFile?: string | null }) {
  const categoryLabel = exhibition.title === "UI / UX Design" ? "UI/UX DESIGN" : exhibition.title.toUpperCase();

  return (
    <main className="flex flex-col gap-16 md:gap-24 mb-32">
      
      {/* 1. Large Hero Image */}
      {heroFile && (
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        >
          <GalleryMedia src={`/images/projects/designs/${slug}/${heroFile}`} alt={`${exhibition.title} Hero`} priority={true} />
        </motion.div>
      )}

      {/* 2 & 3. Title & Category Label */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2, ease: [0.76, 0, 0.24, 1] }}
        className="flex flex-col gap-4 text-center items-center"
      >
        <h1 className="font-display text-[clamp(2.5rem,6vw,6rem)] leading-[0.9] uppercase tracking-tighter text-[var(--text-primary)] max-w-4xl text-balance">
          {exhibition.title}
        </h1>
        <div className="font-mono text-[clamp(0.6rem,1vw,0.85rem)] uppercase tracking-[0.3em] text-[var(--text-secondary)]">
          {categoryLabel}
        </div>
      </motion.div>

      {/* 4. Responsive Editorial Gallery */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
        {images.map((img, index) => {
          const isFullWidth = index % 4 === 0 || index % 4 === 3;
          const colSpanClass = isFullWidth ? "md:col-span-2" : "md:col-span-1";
          const delay = !isFullWidth ? (index % 2 === 1 ? 0.1 : 0.2) : 0;
          
          return (
            <motion.div
              key={img}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay }}
              className={colSpanClass}
            >
              <GalleryMedia src={`/images/projects/designs/${slug}/${img}`} alt={`${exhibition.title} Gallery ${index + 1}`} />
            </motion.div>
          );
        })}
      </div>
      
    </main>
  );
}
