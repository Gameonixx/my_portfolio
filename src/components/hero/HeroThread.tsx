"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useScroll, useTransform, useSpring, useMotionValueEvent, useAnimation } from "framer-motion";

const SpiderSVG = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className={className}>
    {/* Body */}
    <ellipse cx="50" cy="55" rx="10" ry="16" fill="currentColor" />
    <circle cx="50" cy="35" r="6" fill="currentColor" />
    {/* Legs Left */}
    <path d="M42 35 C20 20, 10 30, 5 45" />
    <path d="M40 45 C20 40, 10 50, 5 65" />
    <path d="M38 55 C20 60, 15 75, 10 90" />
    <path d="M45 65 C35 80, 30 90, 25 95" />
    {/* Legs Right */}
    <path d="M58 35 C80 20, 90 30, 95 45" />
    <path d="M60 45 C80 40, 90 50, 95 65" />
    <path d="M62 55 C80 60, 85 75, 90 90" />
    <path d="M55 65 C65 80, 70 90, 75 95" />
    {/* Silk attachment point */}
    <line x1="50" y1="0" x2="50" y2="29" stroke="currentColor" strokeWidth="2" />
  </svg>
);

export default function HeroThread({ delayBase = 0 }: { delayBase?: number }) {
  const { scrollY } = useScroll();
  const [isScrolling, setIsScrolling] = useState(false);
  const scrollTimeout = useRef<NodeJS.Timeout | null>(null);
  
  // Map scroll to Y translation (0 to 1200px max)
  const rawY = useTransform(scrollY, [0, 3000], [0, 1200]);
  const smoothY = useSpring(rawY, { damping: 25, stiffness: 120, mass: 0.5 });
  
  const controls = useAnimation();
  const [isHovered, setIsHovered] = useState(false);

  useMotionValueEvent(scrollY, "change", () => {
    setIsScrolling(true);
    if (scrollTimeout.current) clearTimeout(scrollTimeout.current);
    scrollTimeout.current = setTimeout(() => {
      setIsScrolling(false);
    }, 150);
  });

  useEffect(() => {
    if (!isScrolling && !isHovered) {
      controls.start({
        rotate: [0, 1.5, -1.5, 0],
        transition: { 
          duration: 6, 
          repeat: Infinity, 
          ease: "easeInOut" 
        }
      });
    } else {
      controls.stop();
      if (isHovered) {
        controls.start({ rotate: 0, transition: { duration: 0.3 } });
      }
    }
  }, [isScrolling, isHovered, controls]);

  const handleClick = () => {
    controls.start({
      rotate: 360,
      transition: { duration: 1.2, ease: [0.76, 0, 0.24, 1] }
    }).then(() => {
      controls.set({ rotate: 0 }); // reset seamlessly
    });
  };

  return (
    <motion.div 
      initial={{ height: 0 }}
      animate={{ height: "150vh" }}
      transition={{ 
        height: { duration: 2.5, delay: delayBase + 0.2, ease: [0.76, 0, 0.24, 1] }
      }}
      className="absolute left-[90%] md:left-[58%] top-0 w-[1px] bg-[#C8102E] z-40 origin-top"
    >
      <motion.div 
        style={{ y: smoothY }} 
        className="absolute top-[15vh] -left-[9px] md:-left-[14px]"
      >
        <motion.div
          animate={controls}
          style={{ transformOrigin: "top center" }}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onClick={handleClick}
          whileHover={{ scale: 1.05 }}
          className="w-[18px] h-[18px] md:w-[28px] md:h-[28px] text-[#111111] cursor-pointer"
        >
          <SpiderSVG className="w-full h-full" />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
