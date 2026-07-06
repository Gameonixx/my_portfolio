"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function OpeningSequence() {
  const [showIntro, setShowIntro] = useState(true);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    const played = sessionStorage.getItem("introPlayed");
    if (played) {
      setShowIntro(false);
      return;
    }

    sessionStorage.setItem("introPlayed", "true");

    const timer = setTimeout(() => {
      setShowIntro(false);
    }, 2200);

    return () => clearTimeout(timer);
  }, []);

  if (!isClient) return null;

  return (
    <AnimatePresence>
      {showIntro && (
        <motion.div
          key="intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] bg-black flex items-center justify-center pointer-events-none"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, letterSpacing: "0em", y: "0%" }}
            animate={{ 
              opacity: [0, 1, 1, 0], 
              scale: [0.95, 1.05, 1.05, 1.05],
              letterSpacing: ["0em", "0.2em", "0.2em", "0.2em"],
              y: ["0%", "0%", "0%", "-50%"]
            }}
            transition={{
              duration: 2.0,
              ease: [0.76, 0, 0.24, 1],
              times: [0, 0.4, 0.8, 1] // Expand & fade in, hold, collapse upward & fade out
            }}
            className="flex flex-col items-center justify-center"
          >
            <h1 className="font-display text-[15vw] md:text-[10vw] leading-[0.85] text-[#C8102E] text-center whitespace-nowrap m-0">
              KAVYA
              <br />
              SRIVASTAVA
            </h1>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
