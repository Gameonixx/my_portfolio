"use client";

import { motion } from "framer-motion";

export default function HeroMetadata({ delayBase = 0 }: { delayBase?: number }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: delayBase + 0.8, ease: [0.76, 0, 0.24, 1] }}
      className="mt-8 md:mt-12 max-w-md relative z-30"
    >
      <h2 className="font-sans text-xl md:text-2xl font-bold text-[#111111] uppercase tracking-wide mb-6">
        Creative Technologist
      </h2>
      <p className="font-serif italic text-lg md:text-xl text-[#7A736C] leading-[1.8] tracking-wide text-balance">
        Building products,<br/>brands,<br/>and intelligent systems.
      </p>
    </motion.div>
  );
}
