"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState, useMemo } from "react";
import PrintMarks from "@/components/ui/PrintMarks";

// Mock data for skills and their connections
const SKILLS = [
  { id: "react", label: "React", category: "engineering", x: 20, y: 30 },
  { id: "nextjs", label: "Next.js", category: "engineering", x: 35, y: 20 },
  { id: "typescript", label: "TypeScript", category: "engineering", x: 50, y: 25 },
  { id: "nodejs", label: "Node.js", category: "engineering", x: 65, y: 15 },
  { id: "python", label: "Python", category: "engineering", x: 80, y: 35 },
  
  { id: "figma", label: "Figma", category: "design", x: 30, y: 70 },
  { id: "uiux", label: "UI/UX", category: "design", x: 45, y: 80 },
  { id: "branding", label: "Branding", category: "design", x: 60, y: 65 },
  { id: "motion", label: "Motion", category: "design", x: 75, y: 85 },
  
  { id: "ai", label: "AI & LLMs", category: "hybrid", x: 50, y: 50 },
  { id: "gsap", label: "GSAP", category: "hybrid", x: 35, y: 55 },
  { id: "threejs", label: "Three.js", category: "hybrid", x: 65, y: 50 },
];

const CONNECTIONS = [
  ["react", "nextjs"], ["nextjs", "typescript"], ["typescript", "nodejs"], 
  ["nodejs", "python"], ["python", "ai"],
  ["figma", "uiux"], ["uiux", "branding"], ["branding", "motion"], ["motion", "gsap"],
  ["react", "gsap"], ["uiux", "react"], ["ai", "typescript"], ["ai", "uiux"],
  ["threejs", "react"], ["threejs", "motion"]
];

export default function NeuralNet() {
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  // Generate SVG lines
  const lines = useMemo(() => {
    return CONNECTIONS.map((conn, i) => {
      const source = SKILLS.find(s => s.id === conn[0]);
      const target = SKILLS.find(s => s.id === conn[1]);
      if (!source || !target) return null;
      
      const isHighlighted = hoveredNode === source.id || hoveredNode === target.id;
      const opacity = hoveredNode ? (isHighlighted ? 0.8 : 0.05) : 0.2;
      const stroke = isHighlighted ? "var(--accent-red)" : "var(--text-secondary)";

      return (
        <line
          key={i}
          x1={`${source.x}%`}
          y1={`${source.y}%`}
          x2={`${target.x}%`}
          y2={`${target.y}%`}
          stroke={stroke}
          strokeWidth={isHighlighted ? 1 : 0.5}
          style={{ opacity, transition: 'all 0.4s ease' }}
        />
      );
    });
  }, [hoveredNode]);

  return (
    <section className="relative min-h-screen bg-[var(--text-primary)] text-[#F8F4EE] flex flex-col justify-center px-6 md:px-12 py-24 overflow-hidden border-t-2 border-[#F8F4EE]">
      <PrintMarks />
      
      <div className="absolute top-12 left-6 md:left-12 flex flex-col gap-1 font-mono text-[10px] md:text-xs tracking-[0.25em] uppercase text-[var(--accent-red)] border-l-2 border-current pl-4 z-30 pointer-events-none mix-blend-screen">
        <span>ISSUE 005</span>
        <span>TECHNOLOGY</span>
        <span className="font-bold text-[#F8F4EE]">THE NEURAL NET</span>
      </div>

      <div className="relative w-full max-w-[1200px] h-[350px] sm:h-[450px] md:h-[800px] mx-auto mt-12 md:mt-24 scale-90 sm:scale-100 md:scale-100 origin-center">
        
        {/* Lines Layer */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
          {lines}
        </svg>

        {/* Nodes Layer */}
        {SKILLS.map((skill) => {
          const isHovered = hoveredNode === skill.id;
          const isConnected = hoveredNode 
            ? CONNECTIONS.some(c => (c[0] === hoveredNode && c[1] === skill.id) || (c[1] === hoveredNode && c[0] === skill.id))
            : false;
          
          const opacity = hoveredNode ? (isHovered || isConnected ? 1 : 0.2) : 1;
          const color = isHovered || isConnected ? "var(--accent-red)" : "#F8F4EE";

          return (
            <motion.div
              key={skill.id}
              className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-crosshair z-10 flex flex-col items-center gap-2"
              style={{ left: `${skill.x}%`, top: `${skill.y}%`, opacity }}
              onMouseEnter={() => setHoveredNode(skill.id)}
              onMouseLeave={() => setHoveredNode(null)}
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: hoveredNode ? opacity : 1 }}
              viewport={{ once: true, margin: "-100px" }}
              animate={{ 
                scale: isHovered ? 1.2 : 1,
                backgroundColor: isHovered ? "var(--accent-red)" : "rgba(0,0,0,0)",
                color: isHovered ? "var(--bg-primary)" : "var(--paper-warm)",
                borderColor: isHovered ? "rgba(0,0,0,0)" : "var(--text-secondary)"
              }}
              transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            >
              <div 
                className="w-1.5 h-1.5 rounded-full transition-colors duration-300"
                style={{ backgroundColor: color }}
              ></div>
              <span 
                className="font-mono text-[10px] uppercase tracking-widest whitespace-nowrap transition-colors duration-300"
                style={{ color: isHovered ? color : "rgba(248, 244, 238, 0.7)" }}
              >
                {skill.label}
              </span>
            </motion.div>
          );
        })}
      </div>

      <div className="absolute bottom-24 right-6 md:right-12 text-right pointer-events-none z-20">
        <p className="font-serif italic text-sm md:text-xl text-white/50 max-w-sm">
          A hybrid approach to product creation, connecting precise engineering with intentional design.
        </p>
      </div>

    </section>
  );
}
