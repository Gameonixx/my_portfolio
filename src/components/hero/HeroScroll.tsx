"use client";

import { motion } from "framer-motion";

export default function HeroScroll({ delayBase = 0 }: { delayBase?: number }) {
  const scrollToWork = () => {
    const el = document.getElementById("work");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.button 
      onClick={scrollToWork}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      transition={{ duration: 1, delay: delayBase, ease: [0.76, 0, 0.24, 1] }}
      className="absolute bottom-8 right-6 md:right-12 z-50 flex flex-col items-center gap-2 font-mono text-[10px] tracking-widest text-[#111111] focus:outline-none focus:ring-4 focus:ring-[var(--accent-red)]/50 cursor-pointer bg-transparent border-none"
      aria-label="Scroll to Work section"
    >
      <span className="[writing-mode:vertical-rl]">SCROLL</span>
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: [0.76, 0, 0.24, 1] }}
        className="text-[#C8102E]"
      >
        ↓
      </motion.div>
    </motion.button>
  );
}
