"use client";

import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "framer-motion";
import { useState } from "react";

export default function FixedFolio() {
  const { scrollYProgress } = useScroll();
  const [percentage, setPercentage] = useState("000");

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    // Map directly to 0-100 percentage for extreme precision
    const currentPercent = Math.min(100, Math.max(0, Math.floor(latest * 100)));
    const formatted = String(currentPercent).padStart(3, '0');
    if (formatted !== percentage) {
      setPercentage(formatted);
    }
  });

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {/* Percentage Indicator (Lower Right) */}
      <div className="fixed bottom-6 right-6 md:bottom-12 md:right-12 z-50 pointer-events-none mix-blend-difference text-[#F8F4EE] flex flex-col items-end gap-2">
        
        {/* Editorial Print Metadata */}
        <div className="hidden md:flex gap-4 font-mono text-[9px] tracking-[0.2em] uppercase opacity-40 mb-1">
          <span>VOL. 1</span>
          <span>NEW DELHI</span>
          <span>EDITION: {new Date().getFullYear()}</span>
        </div>

        <div className="flex items-center gap-4">
          <span className="font-mono text-[10px] tracking-[0.3em] uppercase opacity-50">IDX</span>
          <div className="overflow-hidden h-4 flex items-center relative w-[30px]">
            <AnimatePresence mode="popLayout">
              <motion.div 
                key={percentage}
                initial={{ opacity: 0, y: "100%" }}
                animate={{ opacity: 1, y: "0%" }}
                exit={{ opacity: 0, y: "-100%" }}
                transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
                className="font-mono text-sm tracking-[0.2em] uppercase absolute right-0"
              >
                {percentage}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </>
  );
}
