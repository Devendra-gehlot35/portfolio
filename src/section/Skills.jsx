import React from "react";
import { motion } from "framer-motion";
import { DiNodejsSmall } from "react-icons/di";
import { FaJava, FaReact } from "react-icons/fa";
import {
  SiAngular,
  SiDocker,
  SiFastapi,
  SiMongodb,
  SiNextdotjs,
  SiPython,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";

export default function Skills() {
  const skills = [
    { icon: <FaJava />, name: "Java", color: "#ea2d2e" },
    { icon: <FaReact />, name: "React", color: "#61dafb" },
    { icon: <SiNextdotjs />, name: "Next.js", color: "#ffffff" },
    { icon: <SiTypescript />, name: "TypeScript", color: "#3178c6" },
    { icon: <SiTailwindcss />, name: "Tailwind CSS", color: "#38bdf8" },
    { icon: <SiFastapi />, name: "FastAPI", color: "#059669" },
    { icon: <SiPython />, name: "Python", color: "#3776ab" },
    { icon: <SiDocker />, name: "Docker", color: "#2496ed" },
    { icon: <DiNodejsSmall />, name: "Node.js", color: "#539e43" },
    { icon: <SiMongodb />, name: "MongoDB", color: "#13aa52" },
    { icon: <SiAngular />, name: "Angular", color: "#dd0031" },
  ];

  // Animation parameters for container layout grid child elements
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.06, // Har card thoda gap leke aayega smoothly
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 25, scale: 0.92 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { type: "spring", stiffness: 150, damping: 15 },
    },
  };

  return (
    <section
      id="skills"
      className="min-h-screen w-full py-20 flex flex-col items-center relative justify-center bg-[#040406] text-white overflow-hidden font-mono"
    >
      {/* 🌌 LAYER 1: CYBER NET-GRID BACKGROUND MATRIX */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.02] z-0"
        style={{
          backgroundImage: "radial-gradient(#1cd8d2 1px, transparent 1px)",
          backgroundSize: "24px 24px"
        }}
      />
      
      {/* Deep Obsidian Peripheral Shadows */}
      <div className="absolute inset-0 pointer-events-none z-0 bg-[radial-gradient(circle_at_center,transparent_20%,#040406_95%)]" />

      {/* Ambient Lighting Background Shades */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] rounded-full bg-[#00bf8f]/5 blur-[140px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-[#302b63]/10 blur-[140px] animate-pulse delay-700" />
      </div>

      <div className="relative z-10 max-w-5xl w-full mx-auto px-6 flex flex-col items-center">
        
        {/* Module Header Title Segment */}
        <div className="text-center mb-12">
          <div className="text-xs uppercase tracking-[4px] font-bold text-[#00bf8f] mb-3">
            // core_capabilities_loaded
          </div>
          
          <motion.h2
            className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            TECHNICAL_
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-gray-400 to-[#1cd8d2] drop-shadow-[0_0_25px_rgba(28,216,210,0.15)] font-black">
              SKILLS
            </span>
          </motion.h2>
          
          <motion.p
            className="mt-3 text-gray-500 text-xs sm:text-sm font-sans tracking-wide max-w-md mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 0.8 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Modern applications mixed with secure architectures and scalable digital technologies.
          </motion.p>
        </div>

        {/* 🛠️ UPGRADED INTERACTIVE HOLOGRAPHIC GRID */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-4 w-full"
        >
          {skills.map((s, i) => {
            // Formatted string logic for technical tag numbers like [01], [02]
            const indexNumber = String(i + 1).padStart(2, "0");
            
            return (
              <motion.div
                key={i}
                variants={cardVariants}
                whileHover={{ 
                  y: -5, 
                  scale: 1.03,
                  borderColor: "rgba(28, 216, 210, 0.25)",
                  boxShadow: "0 10px 30px rgba(0, 0, 0, 0.6)"
                }}
                className="relative rounded-xl border border-white/[0.04] bg-[#0d0d12]/60 backdrop-blur-md p-5 flex flex-col items-center justify-between min-h-[140px] group transition-all duration-300"
                title={s.name}
              >
                {/* Micro Index Header Inside the Card */}
                <div className="w-full flex justify-between items-center text-[9px] text-gray-600 font-bold tracking-widest mb-2 select-none">
                  <span>IDX // {indexNumber}</span>
                  <span className="opacity-0 group-hover:opacity-100 text-[#00bf8f] transition-opacity duration-300">● LIVE</span>
                </div>

                {/* Main Action Skill Icon Layer */}
                <motion.div 
                  className="text-4xl my-2 transition-all duration-300 group-hover:scale-110"
                  style={{ color: "#a0aec0" }}
                  whileHover={{ color: s.color, filter: `drop-shadow(0 0 10px ${s.color}80)` }}
                >
                  {s.icon}
                </motion.div>

                {/* Skill Title Display label */}
                <p className="text-xs font-bold tracking-wider text-gray-400 group-hover:text-white transition-colors mt-2 uppercase">
                  {s.name}
                </p>

                {/* Subtle Neon Edge Accent Line on Bottom Hover */}
                <div className="absolute inset-x-0 bottom-0 h-[1.5px] bg-[#1cd8d2]/0 group-hover:bg-gradient-to-r group-hover:from-transparent group-hover:via-[#1cd8d2] group-hover:to-transparent transition-all duration-300" />
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}