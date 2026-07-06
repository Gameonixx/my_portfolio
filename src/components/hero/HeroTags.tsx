"use client";

import { motion } from "framer-motion";

const tags = [
  { text: "FULL STACK", positionClasses: "top-[8%] md:-left-[5%] xl:-left-[18%]" },
  { text: "AI ENGINEER", positionClasses: "top-[12%] md:-right-[5%] xl:-right-[15%]" },
  { text: "PRODUCT DESIGN", positionClasses: "top-[42%] md:-left-[8%] xl:-left-[22%]" },
  { text: "SYSTEM DESIGN", positionClasses: "top-[46%] md:-right-[8%] xl:-right-[22%]" },
  { text: "OPEN SOURCE", positionClasses: "bottom-[18%] md:-left-[2%] xl:-left-[12%]" },
  { text: "CREATIVE DEV", positionClasses: "bottom-[12%] md:-right-[2%] xl:-right-[12%]" },
];

export default function HeroTags({ delayBase = 0 }: { delayBase?: number }) {
  return (
    <div className="absolute inset-0 z-30 hidden md:block">
      {tags.map((tag, i) => (
        <motion.div
          key={i}
          className={`absolute font-mono text-[8px] xl:text-[10px] tracking-widest px-2 xl:px-4 py-1 xl:py-2 border border-[#111111]/20 rounded-full text-[#111111] bg-[#F4EEE5]/80 backdrop-blur-sm whitespace-nowrap cursor-default pointer-events-auto ${tag.positionClasses}`}
          initial={{ opacity: 0, scale: 0 }}
          animate={{
            opacity: 1,
            scale: 1,
            y: [0, -10, 0],
          }}
          whileHover={{
            scale: 1.05,
            backgroundColor: "#C8102E",
            color: "#F4EEE5",
            borderColor: "#C8102E"
          }}
          transition={{
            opacity: { duration: 0.5, delay: delayBase + 1.0 + (i * 0.1) },
            scale: { duration: 0.5, delay: delayBase + 1.0 + (i * 0.1) },
            y: {
              duration: 4 + (i % 3),
              repeat: Infinity,
              ease: "easeInOut",
              delay: delayBase + 1.5 + (i * 0.5)
            },
            backgroundColor: { duration: 0.2 },
            color: { duration: 0.2 }
          }}
        >
          {tag.text}
        </motion.div>
      ))}
    </div>
  );
}
