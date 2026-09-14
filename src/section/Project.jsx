import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { FaGithub, FaArrowUpRightFromSquare } from "react-icons/fa6";

const projectsData = [

  {
    title: "Admin Dashboard",
    description:
      "Developed a responsive admin dashboard with secure authentication, user management, analytics, CRUD operations, search and filtering features, and a clean, production-ready interface.",
    tech: ["Next.js", "MongoDB", "Tailwind CSS"],
    demo: "https://admin-panel-rose-eight-13.vercel.app/",
    github: "https://github.com/Devendra-gehlot35/admin-panel", // Yahan live link dalte hi iska screenshot bhi automatic aa jayega
    color: "#00bf8f",
  },
    {
    title: "E-Commerce Platform",
    description:
      "Modern full stack e-commerce website with session handling, core order matrix tracking, payment gateway integration, admin metric modules and responsive fluid panels.",
    tech: ["React", "Node.js", "MongoDB", "Tailwind"],
    github: "https://github.com/Devendra-gehlot35/ecommerce",
    demo: "https://ecommerce-beta-two-49.vercel.app/",
    color: "#1cd8d2",
  },
  {
    title: "Portfolio Website",
    description:
      "Highly interactive animated system layout engineered for developer tracking showcases via React framing engine states, precise timeline mechanics and custom physics triggers.",
    tech: ["React", "Framer Motion", "Tailwind"],
    github: "#",
    demo: "#",
    color: "#45d483",
  },
  {
    title: "Task Manager",
    description:
      "Productivity dashboard engine tracking live draggable priority tracks, robust authorization modules and automated socket state real-time updates.",
    tech: ["React", "Express", "MongoDB", "Socket.io"],
    github: "#",
    demo: "#",
    color: "#302b63",
  },
];

export default function Projects() {
  const containerRef = useRef(null);

  // Scroll timeline tracker for desktop
  const { scrollYProgress } = useScroll({
    target: containerRef,
  });

  const xTransform = useTransform(scrollYProgress, [0, 1], ["0%", "-60%"]);

  // Helper function to generate free screenshot URL
  const getScreenshotUrl = (url) => {
    if (!url || url === "#") return null;
    return `https://api.microlink.io/?url=${encodeURIComponent(
      url
    )}&screenshot=true&meta=false&embed=screenshot.url`;
  };

  return (
    <div ref={containerRef} className="relative bg-black">
      {/* ================= DESKTOP STICKY HORIZONTAL VIEW ================= */}
      <div className="hidden lg:block h-[300vh]">
        <div className="sticky top-0 h-screen overflow-hidden flex flex-col justify-center py-12">
          
          {/* Header */}
          <div className="max-w-7xl mx-auto w-full px-12 mb-10 flex justify-between items-end">
            <div>
              <p className="uppercase tracking-[6px] text-[#1cd8d2] text-xs font-bold mb-2">
                Portfolio Showcase
              </p>
              <h2 className="text-5xl font-black text-white tracking-tight">
                Featured Projects
              </h2>
            </div>
            <p className="text-gray-500 text-sm tracking-wider max-w-sm text-right">
              Scroll down vertically to slide through my deployment pipelines.
            </p>
          </div>

          {/* Sliding Cards Rail */}
          <motion.div
            style={{ x: xTransform }}
            className="flex gap-12 pl-32 pr-[20vw] w-max"
          >
            {projectsData.map((project, index) => {
              const previewImage = getScreenshotUrl(project.demo);

              return (
                <motion.div
                  key={index}
                  whileHover={{ y: -6 }}
                  className="w-[500px] h-[560px] shrink-0 rounded-3xl border border-white/10 bg-white/[0.02] backdrop-blur-2xl p-8 relative overflow-hidden flex flex-col justify-between shadow-2xl group"
                >
                  {/* Top Color Line */}
                  <div
                    className="absolute inset-x-0 top-0 h-[2px]"
                    style={{ background: project.color }}
                  />

                  {/* Card Image / Preview Frame (Vercel Style) */}
                  <div className="relative h-56 rounded-2xl overflow-hidden bg-[#0a0a0c] border border-white/10 flex items-center justify-center group-hover:border-white/20 transition-all duration-300">
                    <div
                      className="absolute inset-0 opacity-15 blur-xl group-hover:opacity-30 transition-opacity duration-500 pointer-events-none"
                      style={{
                        background: `radial-gradient(circle, ${project.color} 0%, transparent 70%)`,
                      }}
                    />

                    {previewImage ? (
                      <img
                        src={previewImage}
                        alt={`${project.title} Preview`}
                        loading="lazy"
                        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      /* Fallback placeholder jab link na ho */
                      <div className="w-20 h-20 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-3xl font-mono text-white/40 shadow-inner">
                        &lt;/&gt;
                      </div>
                    )}
                  </div>

                  {/* Info Layer */}
                  <div className="mt-4 flex-1 flex flex-col justify-between">
                    <div>
                      <h3
                        className="text-2xl font-black text-white group-hover:text-transparent group-hover:bg-clip-text transition-all duration-300"
                        style={{
                          backgroundImage: `linear-gradient(to right, #fff, ${project.color})`,
                        }}
                      >
                        {project.title}
                      </h3>
                      <p className="text-gray-400 text-sm leading-relaxed mt-2 font-medium line-clamp-2">
                        {project.description}
                      </p>
                    </div>

                    <div>
                      {/* Tech Stack Chips */}
                      <div className="flex flex-wrap gap-2 mt-3">
                        {project.tech.map((tech, i) => (
                          <span
                            key={i}
                            className="px-3 py-1 rounded-lg text-[11px] font-bold bg-white/5 border border-white/5 text-gray-300 uppercase tracking-wider"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {/* Links */}
                      <div className="flex gap-4 mt-5">
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center gap-2 text-xs font-bold tracking-wider uppercase text-gray-400 hover:text-white transition-colors"
                        >
                          <FaGithub className="text-base" /> GitHub
                        </a>
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center gap-2 text-xs font-bold tracking-wider uppercase px-4 py-2 rounded-xl text-black transition-transform hover:scale-105"
                          style={{
                            background: `linear-gradient(to right, ${project.color}, #ffffff)`,
                          }}
                        >
                          <FaArrowUpRightFromSquare /> Live Demo
                        </a>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>

      {/* ================= MOBILE & TABLET GRID VIEW ================= */}
      <div className="lg:hidden min-h-screen py-24 px-6 relative overflow-hidden">
        <div className="absolute -top-32 -left-24 w-[300px] h-[300px] rounded-full bg-[#00bf8f]/10 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-[350px] h-[350px] rounded-full bg-[#302b63]/20 blur-[150px] pointer-events-none" />

        <div className="max-w-4xl mx-auto z-10 relative">
          <div className="text-center mb-16">
            <p className="uppercase tracking-[5px] text-[#1cd8d2] text-xs font-bold mb-2">
              Portfolio Showcase
            </p>
            <h2 className="text-4xl font-extrabold text-white tracking-tight">
              Featured Projects
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {projectsData.map((project, index) => {
              const previewImage = getScreenshotUrl(project.demo);

              return (
                <div
                  key={index}
                  className="rounded-2xl border border-white/10 bg-white/[0.02] backdrop-blur-xl p-6 relative overflow-hidden flex flex-col justify-between gap-6"
                >
                  <div
                    className="absolute inset-x-0 top-0 h-[2px]"
                    style={{ background: project.color }}
                  />

                  {/* Mobile Preview Frame */}
                  <div className="h-48 w-full rounded-xl overflow-hidden border border-white/10 bg-[#0a0a0c] flex items-center justify-center">
                    {previewImage ? (
                      <img
                        src={previewImage}
                        alt={project.title}
                        loading="lazy"
                        className="w-full h-full object-cover object-top"
                      />
                    ) : (
                      <div className="text-2xl font-mono text-white/30">&lt;/&gt;</div>
                    )}
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold text-white">
                      {project.title}
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed mt-2">
                      {project.description}
                    </p>
                  </div>

                  <div>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech, i) => (
                        <span
                          key={i}
                          className="px-2.5 py-1 rounded-md text-[10px] font-bold bg-white/5 border border-white/5 text-gray-300 uppercase"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex gap-4 mt-6">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2 text-xs font-bold text-gray-400 hover:text-white transition-colors"
                      >
                        <FaGithub className="text-base" /> GitHub
                      </a>
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2 text-xs font-bold px-4 py-2 rounded-xl text-black"
                        style={{
                          background: `linear-gradient(to right, ${project.color}, #ffffff)`,
                        }}
                      >
                        <FaArrowUpRightFromSquare /> Live
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}