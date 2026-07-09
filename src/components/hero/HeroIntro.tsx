"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function HeroIntro() {
  const [showIntro, setShowIntro] = useState(true);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    const timer = setTimeout(() => setShowIntro(false), 2400);
    return () => clearTimeout(timer);
  }, []);

  if (!isClient) return null;

  return (
    <AnimatePresence>
      {showIntro && (
        <motion.div
          key="intro"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 w-[100vw] h-[100vh] z-[999999] bg-black flex items-center justify-center pointer-events-none overflow-hidden"
        >
          <motion.h1
            initial={{ opacity: 0, scale: 0.9, letterSpacing: "0em", y: "0%" }}
            animate={{ 
              opacity: [0, 1, 1, 0], 
              scale: [0.9, 1, 1, 1],
              letterSpacing: ["0em", "0.2em", "0.2em", "0.2em"],
              y: ["0%", "0%", "0%", "-50%"]
            }}
            transition={{
              duration: 2.2,
              ease: [0.76, 0, 0.24, 1],
              times: [0, 0.4, 0.7, 1]
            }}
            className="font-display text-[15vw] md:text-[12vw] leading-[0.8] text-[#C8102E] text-center whitespace-nowrap m-0"
          >
            KAVYA<br/>SRIVASTAVA
          </motion.h1>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
