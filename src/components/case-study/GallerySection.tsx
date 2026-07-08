"use client";

import { useState } from "react";
import Image from "next/image";

type GalleryItem = {
  src: string;
  alt: string;
  caption?: string;
  type?: "image" | "video";
  colSpan?: 1 | 2;
};

const GalleryMedia = ({ item }: { item: GalleryItem }) => {
  const [hasError, setHasError] = useState(false);
  const showPlaceholder = !item.src || hasError;

  return (
    <div className="bg-white w-full aspect-video border border-[var(--grid-line)] shadow-sm relative overflow-hidden flex items-center justify-center group-hover:border-[var(--text-primary)]/20 transition-colors">
      {showPlaceholder ? (
        <div className="absolute inset-0 flex items-center justify-center p-4">
          <div className="absolute inset-0 halftone-bg opacity-5 pointer-events-none"></div>
          <span className="font-mono text-[clamp(0.6rem,1vw,0.75rem)] tracking-[0.2em] uppercase text-[var(--accent-red)] border border-[var(--grid-line)] px-4 py-2 bg-white shadow-sm flex items-center gap-3 relative z-10">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-red)] hidden md:block"></span>
            COMING SOON
          </span>
        </div>
      ) : item.type === "video" ? (
        <video 
          src={item.src} 
          title={item.alt}
          className="w-full h-full object-cover"
          autoPlay 
          muted 
          loop 
          playsInline
          onError={() => setHasError(true)}
        />
      ) : (
        <Image 
          src={item.src} 
          alt={item.alt}
          fill
          className="object-cover object-top"
          sizes="(max-width: 768px) 100vw, 50vw"
          onError={() => setHasError(true)}
        />
      )}
    </div>
  );
};

export default function GallerySection({ gallery, index }: { gallery?: GalleryItem[], index: string }) {
  if (!gallery || gallery.length === 0) return null;

  return (
    <section>
      <h2 className="font-display text-[clamp(2.5rem,6vw,4.5rem)] uppercase mb-8 md:mb-12 pb-4 border-b border-[var(--grid-line)]">
        {index} / Gallery
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
        {gallery.map((item, i) => (
          <div 
            key={i} 
            className={`flex flex-col gap-4 ${item.colSpan === 2 ? 'md:col-span-2' : 'md:col-span-1'}`}
          >
            <GalleryMedia item={item} />
            {item.caption && (
              <p className="font-serif italic text-[clamp(0.875rem,1.2vw,1rem)] text-[var(--text-secondary)] border-l-2 border-[var(--accent-red)] pl-3 text-balance">
                {item.caption}
              </p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
