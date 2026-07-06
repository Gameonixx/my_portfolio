"use client";

import { motion } from "framer-motion";

export default function Epilogue() {
  return (
    <section id="contact" className="relative min-h-screen bg-[var(--text-primary)] text-[#F8F4EE] flex flex-col justify-between p-6 md:p-12 overflow-hidden">
      
      {/* Texture: Film Grain and Imperfections */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noise%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%221.5%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noise)%22 opacity=%220.15%22 mix-blend-mode=%22overlay%22/%3E%3C/svg%3E')] opacity-50 pointer-events-none mix-blend-screen"></div>
      <div className="absolute inset-0 halftone-bg opacity-30 pointer-events-none invert mix-blend-screen"></div>

      {/* Editorial Metadata Block */}
      <div className="flex justify-between items-start w-full z-10">
        <div className="flex flex-col gap-1 font-mono text-[10px] md:text-xs tracking-[0.25em] uppercase text-white/50 border-l-2 border-white/20 pl-4">
          <span>ISSUE 007</span>
          <span>OUTRO</span>
          <span className="font-bold text-[var(--accent-red)]">THE EPILOGUE</span>
        </div>
        
        {/* Registration mark */}
        <div className="w-8 h-8 border-t-2 border-r-2 border-white/20"></div>
      </div>

      <div className="flex flex-col items-center justify-center flex-grow w-full z-10 text-center py-24 relative">
        <motion.h2 
          initial={{ opacity: 0, y: 50, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
          viewport={{ once: true }}
          className="font-display text-[16vw] leading-[0.75] uppercase m-0 w-full text-transparent bg-clip-text bg-gradient-to-br from-white to-white/40 tracking-tighter mix-blend-difference"
        >
          Let's Build<br/>Something
        </motion.h2>
        
        <motion.a 
          href="mailto:hello@kavyasrivastava.com"
          aria-label="Send an email to Kavya Srivastava"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
          viewport={{ once: true }}
          className="mt-16 md:mt-24 border-2 border-[var(--accent-red)] px-8 md:px-16 py-4 md:py-6 font-mono text-sm md:text-xl uppercase tracking-[0.2em] hover:text-[var(--bg-primary)] transition-colors duration-500 bg-transparent relative overflow-hidden group focus:outline-none focus:ring-4 focus:ring-[var(--accent-red)]/50"
        >
          <span className="relative z-10 font-bold group-hover:text-[var(--bg-primary)] transition-colors duration-500">hello@kavyasrivastava.com</span>
          {/* High Contrast Red Fill */}
          <div className="absolute inset-0 bg-[var(--accent-red)] transform origin-bottom scale-y-0 group-hover:scale-y-100 transition-transform duration-500 z-0 ease-[0.76,0,0.24,1]"></div>
        </motion.a>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-center md:items-end w-full z-10 border-t border-[#F8F4EE]/20 pt-6 mt-12 gap-6 md:gap-0 text-center md:text-left">
        <div className="font-sans text-xs md:text-sm text-white/50 uppercase tracking-widest">
          © {new Date().getFullYear()} Kavya Srivastava.<br/>
          <span className="text-[var(--accent-red)] font-bold mt-1 inline-block">An interactive editorial experience.</span>
        </div>
        <div className="flex flex-wrap justify-center gap-6 md:gap-8 font-mono text-[10px] md:text-xs tracking-[0.2em] uppercase text-white/70">
          {[
            { label: "GitHub", href: "https://github.com/yourusername" },
            { label: "LinkedIn", href: "https://linkedin.com/in/yourusername" },
            { label: "LeetCode", href: "https://leetcode.com/yourusername" },
            { label: "Resume", href: "/resume.pdf" }
          ].map((link) => (
            <motion.a 
              key={link.label}
              href={link.href} 
              target="_blank" 
              rel="noopener noreferrer" 
              aria-label={`Visit Kavya's ${link.label}`} 
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-1 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-black"
            >
              {link.label}
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                <polyline points="15 3 21 3 21 9"></polyline>
                <line x1="10" y1="14" x2="21" y2="3"></line>
              </svg>
            </motion.a>
          ))}
        </div>
      </div>
      
    </section>
  );
}
