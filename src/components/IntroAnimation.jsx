import { AnimatePresence, motion } from "framer-motion";
import React, { useState, useEffect, useRef } from "react";

export default function IntroAnimation({ onFinish }) {
  const [visible, setVisible] = useState(true);
  const [showCenter, setShowCenter] = useState(false);
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    // Cyber particle node network logic
    const particles = Array.from({ length: 45 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 1.2,
      vy: (Math.random() - 0.5) * 1.2,
      size: Math.random() * 2 + 1,
    }));

    let animationFrameId;

    function renderNodes() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p1, i) => {
        p1.x += p1.vx;
        p1.y += p1.vy;

        if (p1.x < 0 || p1.x > canvas.width) p1.vx *= -1;
        if (p1.y < 0 || p1.y > canvas.height) p1.vy *= -1;

        ctx.fillStyle = "#1cd8d2";
        ctx.beginPath();
        ctx.arc(p1.x, p1.y, p1.size, 0, Math.PI * 2);
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 130) {
            ctx.strokeStyle = `rgba(28, 216, 210, ${0.25 - dist / 500})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      });

      animationFrameId = requestAnimationFrame(renderNodes);
    }

    renderNodes();

    // ⏱️ EXACT TIMELINE LOGIC (3 Seconds Total)
    
    // At 1 Second (1000ms): Show Center Cyber HUD Core
    const centerTimeout = setTimeout(() => {
      setShowCenter(true);
    }, 1000);

    // At 3 Seconds (3000ms): Exit and trigger onFinish
    const closeTimeout = setTimeout(() => {
      setVisible(false);
    }, 3000);

    return () => {
      cancelAnimationFrame(animationFrameId);
      clearTimeout(centerTimeout);
      clearTimeout(closeTimeout);
    };
  }, []);

  return (
    <AnimatePresence onExitComplete={onFinish}>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[9999] bg-[#030712] overflow-hidden select-none font-mono"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.1,
            filter: "blur(20px)",
          }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
        >
          {/* Cyber Grid Pattern Background */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b12_1px,transparent_1px),linear-gradient(to_bottom,#1e293b12_1px,transparent_1px)] bg-[size:3rem_3rem] pointer-events-none" />

          {/* Interactive Particle Network Canvas */}
          <canvas ref={canvasRef} className="absolute inset-0 z-10 pointer-events-none" />

          {/* Ambient Center Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-[#302b63]/30 via-[#00bf8f]/20 to-[#1cd8d2]/30 rounded-full blur-[140px] pointer-events-none" />

          {/* CENTER 3D CYBER HUD CORE */}
          <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
            <AnimatePresence>
              {showCenter && (
                <motion.div
                  initial={{ scale: 0.4, opacity: 0, rotate: -45 }}
                  animate={{ scale: 1, opacity: 1, rotate: 0 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ type: "spring", stiffness: 120, damping: 15 }}
                  className="relative w-72 h-72 sm:w-80 sm:h-80 flex flex-col items-center justify-center"
                >
                  {/* Outer Rotating HUD Accent Ring */}
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 12, ease: "linear" }}
                    className="absolute inset-0 rounded-full border-2 border-dashed border-[#1cd8d2]/40"
                  />

                  {/* Inner Counter-Rotating Ring */}
                  <motion.div
                    animate={{ rotate: -360 }}
                    transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
                    className="absolute inset-4 rounded-full border border-dotted border-[#00bf8f]/60"
                  />

                  {/* Glowing Core Badge */}
                  <div className="relative z-10 flex flex-col items-center gap-2 p-6 rounded-full bg-slate-950/80 border border-[#1cd8d2]/50 backdrop-blur-xl shadow-[0_0_50px_rgba(28,216,210,0.3)]">
                    <span className="text-[10px] tracking-[0.3em] text-[#00bf8f] uppercase font-bold">
                      SYSTEM_ONLINE
                    </span>
                    <h1 className="text-3xl sm:text-4xl font-black tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-[#1cd8d2] via-[#00bf8f] to-cyan-300 drop-shadow-[0_0_15px_rgba(28,216,210,0.8)]">
                      HELLO 👋
                    </h1>
                    <span className="text-[11px] tracking-[0.25em] text-slate-400 font-semibold uppercase">
                      DEVENDRA GEHLOT
                    </span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Bottom High-Tech Loader Bar */}
          <div className="absolute bottom-10 inset-x-8 max-w-sm mx-auto z-20 space-y-2">
            <div className="flex justify-between items-center text-[10px] text-slate-400 font-mono">
              <span className="text-[#1cd8d2] tracking-widest">DECRYPTING_NODE</span>
              <span>100%</span>
            </div>
            <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden border border-white/10">
              <motion.div
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 3, ease: "easeInOut" }}
                className="h-full bg-gradient-to-r from-[#302b63] via-[#00bf8f] to-[#1cd8d2]"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}