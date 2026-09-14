import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaReact, FaGithub } from "react-icons/fa";
import { TbShieldLock } from "react-icons/tb";

const experiences = [
  {
    id: 0,
    year: "2025 - Present",
    title: "Full Stack Developer",
    company: "Freelance",
    icon: <FaReact />,
    color: "#1cd8d2",
    description:
      "Developing responsive and scalable full stack web applications using React, Node.js, Express and MongoDB with clean architecture and reusable components.",
    tech: ["React", "Node.js", "Express", "MongoDB", "Tailwind", "REST API"],
  },
  {
    id: 1,
    year: "2024 - Present",
    title: "Cyber Security Learner",
    company: "Ethical Hacking",
    icon: <TbShieldLock />,
    color: "#00bf8f",
    description:
      "Learning penetration testing, footprinting, vulnerability assessment, Linux administration and practical cybersecurity through labs and real projects.",
    tech: ["Kali Linux", "Burp Suite", "Nmap", "Metasploit", "Wireshark"],
  },
  {
    id: 2,
    year: "2024 - Present",
    title: "React Developer",
    company: "Personal Projects",
    icon: <FaGithub />,
    color: "#45d483",
    description:
      "Building modern portfolio websites, dashboards and business websites with premium animations and responsive layouts.",
    tech: ["React", "Framer Motion", "Tailwind", "JavaScript", "Vite"],
  },
];

const floatingGlow = [
  "top-0 left-0 w-[340px] h-[340px]",
  "bottom-0 right-0 w-[420px] h-[420px]",
  "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[260px] h-[260px]",
];

export default function Experience() {
  // Active Tab tracker for the unique interactive panel layout
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section
      id="experience"
      className="relative min-h-screen bg-black overflow-hidden py-28"
    >
      {/* Background Glows */}
      {floatingGlow.map((item, i) => (
        <div
          key={i}
          className={`absolute rounded-full bg-gradient-to-r from-[#302b63] via-[#00bf8f] to-[#1cd8d2] opacity-15 blur-[140px] animate-pulse pointer-events-none ${item}`}
        />
      ))}

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        
        {/* Heading Section */}
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <p className="uppercase tracking-[6px] text-[#1cd8d2] font-semibold mb-3 text-sm">
            Career Journey
          </p>
          <h2 className="text-5xl md:text-6xl font-bold text-white tracking-tight">
            Experience
          </h2>
          <div className="mt-6 w-32 h-1 rounded-full bg-gradient-to-r from-[#1cd8d2] via-[#00bf8f] to-[#302b63] mx-auto" />
        </motion.div>

        {/* 🌟 NEW UNIQUE TIMELINE LAYOUT */}
        <div className="flex flex-col md:flex-row gap-10 min-h-[450px]">
          
          {/* LEFT SIDEBAR: Interactive Role Selectors */}
          <div className="flex flex-row md:flex-col overflow-x-auto md:overflow-x-visible border-b md:border-b-0 md:border-l border-white/10 scrollbar-none md:w-1/3 shrink-0 gap-2 pb-4 md:pb-0">
            {experiences.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`relative px-6 py-4 text-left font-bold text-sm tracking-wider uppercase transition-all duration-300 flex items-center gap-4 cursor-pointer whitespace-nowrap md:whitespace-normal rounded-xl md:rounded-l-none ${
                    isActive 
                      ? "text-white bg-white/5" 
                      : "text-gray-500 hover:text-gray-300 hover:bg-white/[0.02]"
                  }`}
                >
                  {/* Vertical Neon Active Indicator Line for Desktop */}
                  {isActive && (
                    <motion.div 
                      layoutId="verticalLine"
                      className="hidden md:block absolute left-0 top-0 bottom-0 w-[3px]"
                      style={{ backgroundColor: item.color }}
                    />
                  )}
                  {/* Horizontal Neon Active Indicator Line for Mobile */}
                  {isActive && (
                    <motion.div 
                      layoutId="horizontalLine"
                      className="md:hidden absolute bottom-0 left-0 right-0 h-[3px]"
                      style={{ backgroundColor: item.color }}
                    />
                  )}

                  {/* Icon Wrapper */}
                  <span 
                    className="text-xl transition-transform duration-300"
                    style={{ color: isActive ? item.color : "#6b7280" }}
                  >
                    {item.icon}
                  </span>

                  <div className="flex flex-col items-start">
                    <span className="text-xs font-medium opacity-60 tracking-normal text-gray-400">
                      {item.year}
                    </span>
                    <span className="text-sm mt-0.5">{item.company}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* RIGHT PANEL: Dynamic Glassmorphic Card Showcase */}
          <div className="flex-1 relative flex items-start">
            <AnimatePresence mode="wait">
              {experiences.map((item) => {
                if (item.id !== activeTab) return null;
                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: 20, y: 10 }}
                    animate={{ opacity: 1, x: 0, y: 0 }}
                    exit={{ opacity: 0, x: -20, y: -10 }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                    className="w-full rounded-3xl border border-white/10 bg-white/[0.02] backdrop-blur-2xl p-8 md:p-10 shadow-[0_0_50px_rgba(0,0,0,0.6)] relative overflow-hidden text-white"
                  >
                    {/* Top Accent Tech Line matching card context */}
                    <div 
                      className="absolute inset-x-0 top-0 h-[2px]" 
                      style={{ background: item.color }}
                    />

                    {/* Meta Headline Header */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-6 mb-6">
                      <div>
                        <h3 className="text-3xl font-extrabold tracking-tight">
                          {item.title}
                        </h3>
                        <p className="text-lg font-semibold mt-1" style={{ color: item.color }}>
                          {item.company} <span className="text-gray-500 font-normal text-sm ml-2">({item.year})</span>
                        </p>
                      </div>
                      
                      {/* Large Float Glow Icon */}
                      <div 
                        className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl shrink-0 self-start sm:self-center"
                        style={{ 
                          background: `${item.color}15`, 
                          color: item.color,
                          border: `1px solid ${item.color}30`
                        }}
                      >
                        {item.icon}
                      </div>
                    </div>

                    {/* Main Work Description Paragraph */}
                    <p className="text-gray-300 leading-relaxed text-base md:text-lg mb-8">
                      {item.description}
                    </p>

                    {/* Skill Tech Chips Layer */}
                    <div>
                      <h4 className="text-xs font-bold tracking-widest uppercase text-gray-500 mb-3">
                        Technologies Deployed
                      </h4>
                      <div className="flex flex-wrap gap-2.5">
                        {item.tech.map((tech, idx) => (
                          <motion.span
                            key={idx}
                            whileHover={{ 
                              scale: 1.05, 
                              y: -2,
                              borderColor: item.color,
                              boxShadow: `0 0 15px ${item.color}30`
                            }}
                            className="px-4 py-2 rounded-xl text-xs font-semibold border border-white/5 bg-white/5 text-gray-200 transition-all duration-300 cursor-default"
                          >
                            {tech}
                          </motion.span>
                        ))}
                      </div>
                    </div>

                    {/* Decorative Ambient Background Radial Texture */}
                    <div 
                      className="absolute inset-0 opacity-[0.03] pointer-events-none" 
                      style={{ background: `radial-gradient(circle at center, ${item.color} 0%, transparent 70%)` }}
                    />
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}