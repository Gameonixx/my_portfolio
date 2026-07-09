"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import HeroIntro from "./HeroIntro";
import HeroNavigation from "./HeroNavigation";
import HeroScroll from "./HeroScroll";
import HeroMetadata from "./HeroMetadata";
import HeroImage from "./HeroImage";
import HeroThread from "./HeroThread";
import PrintMarks from "@/components/ui/PrintMarks";

export default function Hero() {
  const [delayBase, setDelayBase] = useState(0);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    // Unconditionally set the delay so the intro plays on every refresh
    setDelayBase(2.4);
  }, []);

  return (
    <section id="home" className="relative min-h-screen w-full flex flex-col justify-center overflow-visible" style={{ backgroundColor: "#F4EEE5" }}>
      <HeroIntro />
      <HeroNavigation delayBase={delayBase} />
      {isClient && <HeroScroll delayBase={delayBase} />}
      {isClient && <HeroThread delayBase={delayBase} />}
      <PrintMarks />

      <div className="w-full max-w-[1440px] mx-auto px-6 md:px-12 flex-grow flex items-center relative z-10 pt-24 md:pt-0 pb-16 md:pb-0">
        <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-8 items-center h-full">
          
          {/* Left Column (60%) */}
          <div className="md:col-span-7 flex flex-col justify-center order-2 md:order-1 h-full z-20">
            {isClient && (
              <motion.div 
                className="md:hidden w-full flex justify-center mb-4 mt-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: delayBase + 0.5, ease: [0.76, 0, 0.24, 1] }}
              >
                <a 
                  href="/resume/Kavya_Srivastava_Resume.pdf" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="font-mono text-[10px] tracking-widest px-6 py-2 border border-[#111111]/20 rounded-full text-[#111111] uppercase hover:bg-[#C8102E] hover:text-[#F4EEE5] hover:border-[#C8102E] transition-colors duration-300"
                >
                  RESUME
                </a>
              </motion.div>
            )}
            {isClient && (
              <div className="flex flex-col mt-4 md:mt-32">
                <motion.h1 
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, delay: delayBase + 0.6, ease: [0.76, 0, 0.24, 1] }}
                  className="font-display text-[clamp(4rem,13vw,16rem)] leading-[0.75] tracking-tight uppercase text-[#C8102E] m-0 whitespace-nowrap"
                >
                  KAVYA
                </motion.h1>
                <motion.h1 
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, delay: delayBase + 0.7, ease: [0.76, 0, 0.24, 1] }}
                  className="font-display text-[clamp(4rem,13vw,16rem)] leading-[0.75] tracking-tight uppercase text-[#C8102E] m-0 whitespace-nowrap -mt-[clamp(0.5rem,1.5vw,1.5rem)]"
                >
                  SRIVASTAVA
                </motion.h1>
              </div>
            )}
            {isClient && (
              <div className="mt-8 md:mt-16">
                <HeroMetadata delayBase={delayBase} />
              </div>
            )}
          </div>

          {/* Right Column (40%) */}
          <div className="md:col-span-5 relative w-full h-[40vh] min-h-[300px] md:h-[85vh] md:min-h-0 order-1 md:order-2 z-10">
            {isClient && <HeroImage delayBase={delayBase} />}
          </div>

        </div>
      </div>
    </section>
  );
}
