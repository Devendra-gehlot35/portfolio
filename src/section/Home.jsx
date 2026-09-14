import React, { useMemo, useState, useEffect } from "react";
import ParticlesBackground from "../components/ParticlesBackground";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaXTwitter } from "react-icons/fa6";

// Dynamic Matrix Decryptor Component to keep individual lines animating infinitely
function RunningDecryptText({ text, triggerUpdate }) {
  const [displayText, setDisplayText] = useState("");
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789X@#$%-+=_☠";

  useEffect(() => {
    let iterations = 0;
    let interval = null;

    interval = setInterval(() => {
      setDisplayText(() => {
        return text
          .split("")
          .map((char, index) => {
            if (index < iterations) return text[index];
            return chars[Math.floor(Math.random() * chars.length)];
          })
          .join("");
        });

      if (iterations >= text.length) {
        clearInterval(interval);
      }
      iterations += 1 / 2;
    }, 25);

    return () => clearInterval(interval);
  }, [text, triggerUpdate]);

  return <span>{displayText}</span>;
}

export default function Home() {
  const roles = useMemo(
    () => ["Full Stack Developer", "Web Security Expert", "Ethical Hacker"],
    [],
  );

  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [logCycle, setLogCycle] = useState(0);

  const serverLogs = useMemo(() => [
    "INITIALIZING DATA_INTRUSION ON SUBNET MESH...",
    "BYPASSING LOCAL SECURITY FIREWALL FIREFOX ENGINE...",
    "OVERRIDING CORS POLICIES IN PACKET WRAPPER...",
    "COMPILING ENCRYPTED MERN ARCHITECTURE SOURCE...",
    "ESTABLISHING SECURE SSH TUNNEL AT 127.0.0.1...",
    "DATA COMPILATION COMPLETE. STATUS: 100% OPERATIONAL",
  ], []);

  useEffect(() => {
    const current = roles[index];
    const timeout = setTimeout(
      () => {
        if (!deleting && subIndex < current.length) {
          setSubIndex((v) => v + 1);
        } else if (!deleting && subIndex === current.length) {
          setDeleting(true);
        } else if (deleting && subIndex > 0) {
          setSubIndex((v) => v - 1);
        } else if (deleting && subIndex === 0) {
          setDeleting(false);
          setIndex((v) => (v + 1) % roles.length);
        }
      },
      deleting ? 40 : subIndex === current.length ? 1200 : 60,
    );
    return () => clearTimeout(timeout);
  }, [subIndex, index, deleting, roles]);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((oldProgress) => {
        if (oldProgress >= 100) {
          setLogCycle((prev) => prev + 1);
          return 0;
        }
        return oldProgress + Math.floor(Math.random() * 8) + 2;
      });
    }, 200);
    return () => clearInterval(interval);
  }, []);

  const socials = [
    { Icon: FaXTwitter, label: "X", href: "https://twitter.com/DevendraGehlot", color: "#ffffff" },
    { Icon: FaLinkedin, label: "LinkedIn", href: "https://linkedin.com/DevendraGehlot", color: "#00bf8f" },
    { Icon: FaGithub, label: "GitHub", href: "https://github.com/Devendra-gehlot35", color: "#1cd8d2" },
  ];

  return (
    <section id="home" className="w-full h-screen relative bg-[#040406] overflow-hidden font-mono text-white">
      <ParticlesBackground />

      {/* BACKGROUND CYBER NET-GRID */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.03] z-0"
        style={{
          backgroundImage: "radial-gradient(#1cd8d2 1px, transparent 1px)",
          backgroundSize: "24px 24px"
        }}
      />
      
      {/* Deep Obsidian Vignette Shading */}
      <div className="absolute inset-0 pointer-events-none z-0 bg-[radial-gradient(circle_at_center,transparent_20%,#040406_95%)]" />

      {/* Ambient Cyber Light Glows */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-12 left-12 w-[400px] h-[400px] rounded-full bg-[#00bf8f]/5 blur-[120px] animate-pulse" />
        <div className="absolute bottom-12 right-12 w-[400px] h-[400px] rounded-full bg-red-900/5 blur-[120px] animate-pulse delay-500" />
      </div>

      <div className="relative z-10 h-full w-full max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 items-center gap-16">
        
        {/* ◀️ LEFT COLUMN: CLEAN, RESPONSIVE & BALANCED CONTENT */}
        <motion.div 
          className="flex flex-col justify-center h-full text-center lg:text-left relative"
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="w-full mx-auto max-w-[48rem]">
            
            {/* Styled Terminal Active State Tag */}
            <div className="mb-4 text-xs tracking-[3px] font-bold text-[#00bf8f] flex items-center justify-center lg:justify-start gap-2 h-6">
              <span className="text-red-500 animate-pulse">●</span>
              <span>SYSTEM_STATUS: SECURE_ENVIRONMENT</span>
            </div>

            {/* RE-SIZED & BALANCED TEXT HEADINGS */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight leading-tight text-white">
              Hello, I'm{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-300 to-[#1cd8d2] drop-shadow-[0_0_20px_rgba(28,216,210,0.15)] font-black">
                Devendra Gehlot
              </span>
            </h1>

            {/* Live Changing Roles Typing Output Block */}
            <div className="mt-3 text-lg sm:text-xl md:text-2xl font-bold text-[#1cd8d2] flex items-center justify-center lg:justify-start gap-2 h-8">
              <span className="text-gray-700 font-black">&gt;_</span>
              <span className="uppercase tracking-wider">{roles[index].substring(0, subIndex)}</span>
              <motion.span
                animate={{ opacity: [0, 1, 0] }}
                transition={{ repeat: Infinity, duration: 0.7 }}
                className="inline-block w-2.5 h-5 bg-[#1cd8d2] align-middle"
              />
            </div>

            {/* Optimized Intro Paragraph */}
            <p className="mt-6 text-sm sm:text-base text-gray-400 max-w-xl mx-auto lg:mx-0 leading-relaxed font-sans tracking-wide text-center lg:text-left">
              I am a passionate developer dedicated to engineering secure, full-stack web architectures. I build highly optimized, responsive digital solutions focused on clean code structure, performance, and seamless user experiences.
            </p>

            {/* Tactical Brackets CTA System Buttons */}
            <div className="mt-10 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs font-bold tracking-widest uppercase">
              <a
                href="#projects"
                className="px-8 py-3.5 rounded-lg border border-[#00bf8f]/40 bg-[#00bf8f]/5 text-[#00bf8f] hover:bg-[#00bf8f]/25 shadow-[0_0_20px_rgba(0,191,143,0.1)] hover:scale-105 transition-all duration-300"
              >
                [ EXECUTE.WORK_ ]
              </a>
              <a
                href="/Resume.pdf"
                download
                className="px-8 py-3.5 rounded-lg border border-red-500/30 bg-red-500/5 text-red-500 hover:bg-red-500/25 shadow-[0_0_20px_rgba(255,0,60,0.1)] hover:scale-105 transition-all duration-300"
              >
                [ DUMP.RESUME.TXT ]
              </a>
            </div>

            {/* 🌟 PERFECTLY CENTERED & BIGGER SOCIAL ICONS UNDER BUTTONS */}
            <div className="mt-10 flex gap-8 justify-center lg:justify-start w-full max-w-xl mx-auto lg:mx-0">
              {socials.map(({ Icon, label, href, color }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  whileHover={{ scale: 1.2, y: -4, color: color, filter: `drop-shadow(0 0 12px ${color})` }}
                  whileTap={{ scale: 0.95 }}
                  className="text-gray-600 text-3xl sm:text-4xl transition-all duration-300 cursor-pointer"
                >
                  <Icon />
                </motion.a>
              ))}
            </div>

          </div>
        </motion.div>

        {/* ▶️ RIGHT COLUMN HACKER SHELL */}
        <div className="hidden lg:flex justify-end relative h-full items-center pl-12 perspective-[1000px]">
          <motion.div 
            className="w-full max-w-[460px] h-[400px] rounded-2xl border border-red-500/10 bg-[#09090d]/80 backdrop-blur-2xl p-6 shadow-[0_25px_60px_rgba(0,0,0,0.8)] relative flex flex-col justify-between overflow-hidden group"
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            whileHover={{ rotateY: -8, rotateX: 4, scale: 1.02 }}
          >
            <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.3)_50%)] bg-[length:100%_4px] opacity-20" />
            <div className="absolute inset-0 pointer-events-none bg-red-500/[0.01] group-hover:bg-red-500/[0.03] transition-all duration-500" />

            <div className="w-full flex items-center justify-between border-b border-white/5 pb-4 text-[10px] tracking-widest text-gray-500">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-red-600 animate-ping" />
                <span className="font-bold text-red-500 tracking-wider uppercase">CORE_PENETRATION_SHELL</span>
              </div>
              <span className="text-gray-600">ID: #DEV35_ROOT</span>
            </div>

            <div className="flex-1 my-5 space-y-3.5 text-xs select-none text-left font-mono">
              <p className="text-gray-600 tracking-wider">
                &gt;_ <RunningDecryptText text="INITIALIZING SYSTEM EXPLORATION AUDIT..." triggerUpdate={logCycle} />
              </p>
              <p className="text-[#1cd8d2] tracking-wide">
                <span className="text-gray-700 mr-2">[01]</span>
                <RunningDecryptText text={serverLogs[logCycle % serverLogs.length]} triggerUpdate={logCycle} />
              </p>
              <p className="text-[#00bf8f] tracking-wide">
                <span className="text-gray-700 mr-2">[02]</span>
                <RunningDecryptText text={serverLogs[(logCycle + 1) % serverLogs.length]} triggerUpdate={logCycle} />
              </p>
              <p className="text-amber-400 tracking-wide">
                <span className="text-gray-700 mr-2">[03]</span>
                <RunningDecryptText text={serverLogs[(logCycle + 2) % serverLogs.length]} triggerUpdate={logCycle} />
              </p>
            </div>

            <div className="w-full space-y-1.5 my-2">
              <div className="flex justify-between items-center text-[10px] text-gray-500 tracking-widest uppercase">
                <span>Threat_Auditing_Buffer_</span>
                <span className={progress > 85 ? "text-red-500 font-bold" : "text-[#00bf8f]"}>
                  {progress === 100 ? "READY" : `${progress}%`}
                </span>
              </div>
              <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden relative">
                <motion.div 
                  className="h-full bg-gradient-to-r from-[#1cd8d2] via-[#00bf8f] to-red-500"
                  style={{ width: `${progress}%` }}
                  transition={{ ease: "linear" }}
                />
              </div>
            </div>

            <div className="w-full pt-4 border-t border-white/5 text-[11px] text-gray-500 space-y-0.5">
              <p><span className="text-purple-400">const</span> secPayload = &#123; audit: <span className="text-[#00bf8f]">"SUCCESS"</span>, node: <span className="text-red-500">"VULN_0"</span> &#125;;</p>
              <div className="flex justify-between items-center text-[9px] font-bold tracking-widest text-gray-600 pt-2">
                <span>SYS_TRACE: OK</span>
                <span className="text-red-500/60 animate-pulse">CRITICAL_SYSTEM_ACCESS</span>
              </div>
            </div>

            <div className="absolute top-0 right-0 w-6 h-[1px] bg-red-500/40" />
            <div className="absolute top-0 right-0 h-6 w-[1px] bg-red-500/40" />
            <div className="absolute bottom-0 left-0 w-6 h-[1px] bg-[#00bf8f]/30" />
            <div className="absolute bottom-0 left-0 h-6 w-[1px] bg-[#00bf8f]/30" />
          </motion.div>
        </div>

      </div>
    </section>
  );
}