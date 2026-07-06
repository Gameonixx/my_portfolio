"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const navItems = [
  { label: "HOME", href: "#home" },
  { label: "WORK", href: "#work" },
  { label: "ABOUT", href: "#about" },
  { label: "CONTACT", href: "#contact" }
];

export default function HeroNavigation({ delayBase = 0 }: { delayBase?: number }) {
  const [active, setActive] = useState("#home");

  useEffect(() => {
    const handleScroll = () => {
      // Very basic intersection logic based on scroll position
      const sections = ["home", "work", "about", "contact"];
      let current = "#home";
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= window.innerHeight / 3) {
            current = `#${section}`;
          }
        }
      }
      setActive(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setActive(href);
    const id = href.replace("#", "");
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    } else if (href === "#home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <motion.nav 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: delayBase, ease: [0.76, 0, 0.24, 1] }}
      className="absolute top-8 left-6 md:left-12 z-50 flex flex-wrap gap-x-[clamp(1rem,4vw,2rem)] gap-y-2 w-[calc(100vw-3rem)] font-mono text-[clamp(0.6rem,1.2vw,0.75rem)] tracking-widest uppercase"
    >
      {navItems.map((item) => {
        const isActive = active === item.href;
        return (
          <motion.a 
            key={item.href}
            href={item.href} 
            onClick={(e) => handleClick(e, item.href)}
            whileHover={{ letterSpacing: "0.12em" }}
            transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
            className={`relative flex flex-col items-center transition-colors duration-400 focus:outline-none focus:ring-2 focus:ring-[var(--accent-red)] focus:ring-offset-4 focus:ring-offset-[#F4EEE5] ${isActive ? "text-[#C8102E] font-bold" : "text-[#111111] hover:text-[#C8102E]"}`}
          >
            {item.label}
            {isActive && (
              <motion.div
                layoutId="nav-underline"
                className="absolute -bottom-1 left-0 right-0 h-[1.5px] bg-[#C8102E]"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
              />
            )}
          </motion.a>
        );
      })}
    </motion.nav>
  );
}
