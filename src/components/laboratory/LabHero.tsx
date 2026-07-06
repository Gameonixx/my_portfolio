"use client";

import { motion } from "framer-motion";
import { ExhibitionData } from "@/data/laboratory";

export default function LabHero({ exhibition, index }: { exhibition: ExhibitionData; index: number }) {
  const formattedIndex = String(index + 1).padStart(3, '0');
  
  return (
    <header className="mb-24 md:mb-32">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        className="flex flex-wrap gap-2 md:gap-4 font-mono text-[clamp(0.6rem,1vw,0.75rem)] uppercase tracking-widest text-[var(--text-secondary)] items-center mb-6 md:mb-8"
      >
        <span>LABORATORY</span>
        <div className="w-8 md:w-12 h-px bg-current"></div>
        <span className="text-[var(--accent-red)]">EXHIBIT {formattedIndex}</span>
      </motion.div>

      <motion.h1 
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.1, ease: [0.76, 0, 0.24, 1] }}
        className="font-display text-[clamp(4rem,10vw,12rem)] leading-[0.8] uppercase tracking-tighter mb-8 md:mb-12 text-balance text-[var(--text-primary)]"
      >
        {exhibition.title}
      </motion.h1>
      
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.3 }}
        className="font-serif italic text-[clamp(1.5rem,3vw,2.5rem)] text-[var(--text-secondary)] max-w-4xl leading-snug text-balance"
      >
        {exhibition.description}
      </motion.p>
    </header>
  );
}
