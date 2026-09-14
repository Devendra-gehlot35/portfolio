import React from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedinIn, FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6"; // Modern edge sharp X logo ke liye

export default function Footer() {
  const currentYear = new Date().getFullYear();

  // Social Matrix setup with precise custom brand shadow drops
  const socials = [
    { icon: <FaGithub />, link: "https://github.com/Devendra-gehlot35", color: "#1cd8d2" },
    { icon: <FaLinkedinIn />, link: "https://www.linkedin.com/feed/", color: "#00bf8f" },
    { icon: <FaXTwitter />, link: "https://x.com/home", color: "#ffffff" },
    { icon: <FaInstagram />, link: "https://www.instagram.com/mrdevendragehlot/", color: "#45d483" },
  ];

  return (
    <footer className="relative bg-black text-white border-t border-white/5 overflow-hidden pt-24 pb-8">
      
      {/* 🌟 SYNCED AMBIENT CORE GLOW: Experience metrics lights alignment */}
      <div 
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[250px] rounded-full bg-gradient-to-r from-[#302b63] via-[#00bf8f] to-[#1cd8d2] opacity-10 blur-[140px] pointer-events-none"
      />

      <div className="relative z-10 max-w-4xl mx-auto px-6 flex flex-col items-center text-center">
        
        {/* 1. BRAND LOGO HEADLINE */}
        <motion.h2 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-black tracking-[4px] uppercase bg-gradient-to-r from-[#1cd8d2] via-[#00bf8f] to-[#45d483] bg-clip-text text-transparent"
        >
          Devendra Gehlot
        </motion.h2>

        {/* 2. TRANSPARENT RAW VECTOR ICONS (No Boxes, No Borders) */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="flex items-center gap-9 mt-6 mb-12"
        >
          {socials.map((social, idx) => (
            <motion.a
              key={idx}
              href={social.link}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ 
                y: -5,
                scale: 1.18,
                color: social.color,
                filter: `drop-shadow(0 0 8px ${social.color})` // Pure vector outline glow effect
              }}
              whileTap={{ scale: 0.92 }}
              className="text-3xl text-gray-500 transition-all duration-300 bg-transparent p-0 border-none outline-none cursor-pointer"
            >
              {social.icon}
            </motion.a>
          ))}
        </motion.div>

        {/* 3. PREMIUM UNIQUE MOTIVATIONAL LINE */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="max-w-xl"
        >
          <p className="text-gray-400 font-medium text-sm md:text-base leading-relaxed tracking-wide italic">
            "We don't just compile files; we compile dreams. Architecture is not about servers, it's about translating ideas into dynamic logic structures."
          </p>
          {/* Neon mini core divider */}
          <div className="mt-6 w-16 h-[1px] bg-gradient-to-r from-transparent via-[#00bf8f] to-transparent mx-auto opacity-60" />
        </motion.div>

        {/* 4. METRIC SUB-BOTTOM SYSTEM TRACK */}
        <div className="w-full mt-20 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between text-[11px] font-bold tracking-widest text-gray-600 gap-4 uppercase">
          <p>© {currentYear} Devendra Gehlot. Built from zero.</p>
          <div className="flex items-center gap-1.5">
            <span>Compiled with</span>
            <span className="text-[#00bf8f] animate-pulse">⚡</span>
            <span>MERN Stack System</span>
          </div>
        </div>

      </div>
    </footer>
  );
}