"use client";

import { motion } from "framer-motion";
import PrintMarks from "@/components/ui/PrintMarks";

const TIMELINE = [
  { year: "2026", title: "Hackathon Finalist", subtitle: "QuantCraft Hackathon (Galgotias University)", type: "Achievement" },
  { year: "2026", title: "Brand Designer", subtitle: "Designed and launched Oryze Clothing Brand.", type: "Role" },
  { year: "2025", title: "Full Stack Developer", subtitle: "Built AI-powered platforms including TalentBridge, TrustLayer AI and SafeSurf AI.", type: "Role" },
  { year: "2025", title: "Hackathon Finalist", subtitle: "Hack With Uttar Pradesh (Chandigarh University)", type: "Achievement" },
  { year: "2024", title: "Winner", subtitle: "Tech For Earth (IIC, BBDNIIT)", type: "Achievement" },
];

export default function Logbook() {
  return (
    <section className="relative min-h-screen bg-[var(--paper-warm)] text-[var(--text-primary)] py-24 md:py-48 px-6 md:px-12 border-t-2 border-[var(--text-primary)] overflow-hidden">
      <PrintMarks />

      {/* Editorial Metadata Block */}
      <div className="absolute top-12 left-6 md:left-12 flex flex-col gap-1 font-mono text-[10px] md:text-xs tracking-[0.25em] uppercase text-[var(--text-secondary)] border-l-2 border-current pl-4 z-30 pointer-events-none">
        <span>ISSUE 006</span>
        <span>INDEX</span>
        <span className="font-bold text-[var(--text-primary)]">THE LOGBOOK</span>
      </div>

      <div className="max-w-[1200px] mx-auto flex flex-col relative z-10 pt-12">

        {/* Moment of surprise: Oversized red typography */}
        <div className="flex flex-col items-start mb-24 md:mb-32 relative">
          <motion.h2
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
            viewport={{ once: true }}
            className="font-display text-[22vw] leading-[0.7] uppercase m-0 text-[var(--accent-red)] tracking-tighter"
          >
            Experience
          </motion.h2>
          {/* Overlapping text */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5, ease: [0.76, 0, 0.24, 1] }}
            viewport={{ once: true }}
            className="font-serif italic text-lg md:text-3xl mt-8 max-w-lg text-[var(--text-primary)] relative z-10 md:absolute md:top-1/2 md:right-0 md:-translate-y-1/2 md:text-right bg-[var(--paper-warm)]/80 backdrop-blur-sm p-4"
          >
            A chronological ledger of roles, recognitions, and creative milestones.
          </motion.p>
        </div>

        {/* Vertical Editorial Timeline */}
        <div className="flex flex-col w-full border-t-4 border-[var(--text-primary)] pt-4">

          <div className="hidden md:flex flex-row w-full mb-8 px-4 text-[var(--text-secondary)] font-mono text-[10px] uppercase tracking-widest border-b border-[var(--text-primary)]/20 pb-4">
            <div className="w-[15%]">Year</div>
            <div className="w-[45%]">Milestone</div>
            <div className="w-[25%]">Context</div>
            <div className="w-[15%] text-right">Category</div>
          </div>

          {TIMELINE.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.76, 0, 0.24, 1] }}
              className="flex flex-col md:flex-row w-full py-6 md:py-12 border-b border-[var(--text-primary)]/30 group hover:bg-[var(--accent-red)] transition-colors duration-500 px-4 -mx-4 hover:text-[var(--bg-primary)] cursor-crosshair"
            >

              <div className="w-full md:w-[15%] font-mono text-sm md:text-lg mb-2 md:mb-0 text-[var(--accent-red)] group-hover:text-[var(--bg-primary)] flex flex-col justify-center">
                <span>{item.year}</span>
                <span className="text-[9px] uppercase tracking-[0.2em] opacity-50 hidden md:block mt-1">VOL. 0{i + 1}</span>
              </div>

              <div className="w-full md:w-[45%] font-display text-4xl md:text-6xl uppercase leading-[0.8] mb-4 md:mb-0 flex items-center">
                {item.title}
              </div>

              <div className="w-full md:w-[25%] font-serif italic text-lg md:text-2xl mb-4 md:mb-0 text-[var(--text-secondary)] group-hover:text-white/80 flex items-center">
                {item.subtitle}
              </div>

              <div className="w-full md:w-[15%] md:text-right font-mono text-[9px] md:text-[10px] uppercase tracking-[0.25em] flex flex-col items-start md:items-end justify-center">
                <span className="border border-current px-3 py-1 bg-[var(--bg-primary)]/10">
                  {item.type}
                </span>
                <span className="mt-2 opacity-50">PG. REF // {14 + i * 13}</span>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
