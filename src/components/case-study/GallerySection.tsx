"use client";

import { useState } from "react";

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
    <div className="bg-[var(--paper-warm)] w-full aspect-video border border-[var(--text-primary)] relative overflow-hidden flex items-center justify-center">
      {showPlaceholder ? (
        <div className="absolute inset-0 flex items-center justify-center p-4">
          <div className="absolute inset-0 halftone-bg opacity-10 pointer-events-none"></div>
          <span className="font-mono text-[clamp(0.6rem,1vw,0.75rem)] tracking-[0.2em] uppercase text-[var(--text-primary)] text-center relative z-10">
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
        <img 
          src={item.src} 
          alt={item.alt}
          className="w-full h-full object-cover"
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
      <h2 className="font-display text-[clamp(2.5rem,6vw,4.5rem)] uppercase mb-8 md:mb-12 pb-4 border-b border-black/10">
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
