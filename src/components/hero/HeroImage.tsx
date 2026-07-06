"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import HeroTags from "./HeroTags";

export default function HeroImage({ delayBase = 0 }: { delayBase?: number }) {
  return (
    <div className="relative w-full h-full flex items-end justify-center pt-[10vh]">
      <HeroTags delayBase={delayBase} />
      
      {/* Container for the portrait and circle */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, delay: delayBase + 0.4, ease: [0.76, 0, 0.24, 1] }}
        className="relative h-[85%] md:h-auto md:w-[95%] aspect-square flex items-end justify-center z-20 max-w-full"
      >
        <div className="absolute inset-0 bg-[#E8E4DB] rounded-full overflow-hidden shadow-inner">
          <Image
            src="/images/hero-portrait.png"
            alt="Portrait Base"
            fill
            sizes="(max-width:768px) 100vw, 40vw"
            className="object-cover object-top"
            priority
            style={{ 
              filter: "grayscale(100%) brightness(0.95) contrast(1.05)",
              transform: "scale(1.08) translateY(2%)"
            }}
          />
        </div>
        
        {/* Breakout layer: Only the top half is visible, allowing hair to break the circle */}
        <div 
          className="absolute inset-0 pointer-events-none z-10" 
          style={{ clipPath: "polygon(0 -50%, 100% -50%, 100% 50%, 0 50%)" }}
        >
          <Image
            src="/images/hero-portrait.png"
            alt="Portrait Breakout"
            fill
            sizes="(max-width:768px) 100vw, 40vw"
            className="object-cover object-top"
            priority
            style={{ 
              filter: "grayscale(100%) brightness(0.95) contrast(1.05)",
              transform: "scale(1.08) translateY(2%)"
            }}
          />
        </div>
      </motion.div>
    </div>
  );
}
