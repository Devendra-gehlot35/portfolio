import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { IoCloseSharp, IoCheckmarkCircleSharp } from "react-icons/io5";
import { 
  FiChevronDown, 
  FiSend, 
  FiUser, 
  FiMail, 
  FiLayers, 
  FiMessageSquare,
  FiTerminal,
  FiShield,
  FiCode,
  FiCheckCircle
} from "react-icons/fi";
import emailjs from "@emailjs/browser";

export default function PremiumContactSection() {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [selectedServices, setSelectedServices] = useState([]);
  const [isSending, setIsSending] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const dropdownRef = useRef(null);
  const formRef = useRef(null);

  useEffect(() => {
    emailjs.init("Ggu45u4sdkStUoad0");
  }, []);

  const servicesList = [
    "Full Stack Website",
    "Frontend Development",
    "Backend / API Integration",
    "MERN Web App",
    "UI/UX Design Conversion",
    "Bug Fixing & Optimization",
  ];

  const contactGlows = [
    "top-12 left-10 w-[380px] h-[380px]",
    "bottom-10 right-10 w-[400px] h-[400px]",
  ];

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleServiceSelect = (service) => {
    if (!selectedServices.includes(service)) {
      setSelectedServices([...selectedServices, service]);
    }
    setIsDropdownOpen(false);
  };

  const removeService = (serviceToRemove, e) => {
    e.stopPropagation();
    setSelectedServices(
      selectedServices.filter((item) => item !== serviceToRemove)
    );
  };

  const handleSendEmail = (e) => {
    e.preventDefault();
    if (selectedServices.length === 0) {
      alert("Please select at least one service!");
      return;
    }

    setIsSending(true);

    const SERVICE_ID = "service_g2i9dv3";
    const TEMPLATE_ID = "template_5qgll88";
    const PUBLIC_KEY = "Ggu45u4sdkStUoad0";

    emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, PUBLIC_KEY).then(
      () => {
        setIsSending(false);
        setSelectedServices([]);
        formRef.current.reset();
        setShowSuccess(true);
        setTimeout(() => setShowSuccess(false), 3500);
      },
      (error) => {
        console.error("FAILED...", error);
        alert("Oops! Something went wrong.");
        setIsSending(false);
      }
    );
  };

  return (
    <section
      id="contact-section"
      className="relative min-h-screen bg-[#030712] overflow-hidden flex items-center justify-center py-20 px-4 sm:px-8 font-sans border-t border-white/5"
    >
      {/* 🌟 BACKGROUND GRID & SCANLINE EFFECTS */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b12_1px,transparent_1px),linear-gradient(to_bottom,#1e293b12_1px,transparent_1px)] bg-[size:3rem_3rem] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(28,216,210,0.12),rgba(255,255,255,0))] pointer-events-none" />

      {/* MATCHED BACKGROUND GLOW */}
      {contactGlows.map((item, i) => (
        <div
          key={i}
          className={`absolute rounded-full bg-gradient-to-r from-[#302b63] via-[#00bf8f] to-[#1cd8d2] opacity-20 blur-[140px] animate-pulse pointer-events-none ${item}`}
        />
      ))}

      {/* 🌟 MAIN SPLIT CONTAINER */}
      <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        
        {/* ================= LEFT SIDE: FLOATING CONTENT ================= */}
        <div className="lg:col-span-6 space-y-8 text-left">
          
          {/* Status Badge */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-[#1cd8d2]/30 bg-[#1cd8d2]/10 text-[#1cd8d2] text-xs font-mono tracking-widest uppercase shadow-[0_0_20px_rgba(28,216,210,0.15)]"
          >
            <span className="w-2 h-2 rounded-full bg-[#1cd8d2] animate-ping" />
            <span>NODE_STATUS: ONLINE // READY FOR COLLAB</span>
          </motion.div>

          {/* Heading */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="space-y-3"
          >
            <h2 className="text-4xl sm:text-6xl font-black text-white tracking-tight leading-tight">
              Let's Build <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1cd8d2] via-[#00bf8f] to-cyan-400">
                Something Epic.
              </span>
            </h2>
            <p className="text-slate-400 text-base sm:text-lg leading-relaxed max-w-lg">
              Have an ambitious project, custom web app, or security enhancement in mind? Send your specifications directly to my node.
            </p>
          </motion.div>

          {/* Floating Feature Cards */}
          <div className="space-y-4 pt-2">
            
            {/* Floating Card 1 */}
            <motion.div
              animate={{ y: [-4, 4, -4] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="p-4 rounded-2xl border border-white/10 bg-white/[0.02] backdrop-blur-xl flex items-center gap-4 shadow-lg"
            >
              <div className="p-3 rounded-xl bg-gradient-to-br from-[#1cd8d2]/20 to-[#00bf8f]/20 border border-[#1cd8d2]/30 text-[#1cd8d2]">
                <FiCode size={22} />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white">Full-Stack Modern Architectures</h4>
                <p className="text-xs text-slate-400">Scalable, lightning-fast React, Node, & MERN solutions.</p>
              </div>
            </motion.div>

            {/* Floating Card 2 */}
            <motion.div
              animate={{ y: [4, -4, 4] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
              className="p-4 rounded-2xl border border-white/10 bg-white/[0.02] backdrop-blur-xl flex items-center gap-4 shadow-lg ml-0 sm:ml-6"
            >
              <div className="p-3 rounded-xl bg-gradient-to-br from-[#00bf8f]/20 to-cyan-500/20 border border-[#00bf8f]/30 text-[#00bf8f]">
                <FiShield size={22} />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white">Security-First Mindset</h4>
                <p className="text-xs text-slate-400">Hardened APIs, vulnerability checks, & secure code design.</p>
              </div>
            </motion.div>

            {/* Floating Card 3 */}
            <motion.div
              animate={{ y: [-3, 3, -3] }}
              transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut" }}
              className="p-4 rounded-2xl border border-white/10 bg-white/[0.02] backdrop-blur-xl flex items-center gap-4 shadow-lg"
            >
              <div className="p-3 rounded-xl bg-gradient-to-br from-indigo-500/20 to-[#1cd8d2]/20 border border-indigo-500/30 text-indigo-400">
                <FiTerminal size={22} />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white">Direct & Fast Response</h4>
                <p className="text-xs text-slate-400">Typically responding within 24 hours of transmission.</p>
              </div>
            </motion.div>

          </div>

          {/* Micro Stats Row */}
          <div className="flex items-center gap-6 pt-4 border-t border-white/10 text-xs font-mono text-slate-400">
            <div className="flex items-center gap-2">
              <FiCheckCircle className="text-[#00bf8f]" /> 24h Turnaround
            </div>
            <div className="flex items-center gap-2">
              <FiCheckCircle className="text-[#1cd8d2]" /> AES Encrypted
            </div>
          </div>

        </div>

        {/* ================= RIGHT SIDE: CONTACT FORM ================= */}
        <div className="lg:col-span-6 w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="relative w-full rounded-3xl border border-white/10 bg-slate-950/80 backdrop-blur-3xl p-6 sm:p-10 shadow-[0_0_80px_rgba(0,0,0,0.8)] text-white overflow-hidden"
          >
            {/* Top Gradient Accent Border */}
            <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#1cd8d2] via-[#00bf8f] to-[#302b63]" />

            {/* Decorative Ambient Corner Glow */}
            <div className="absolute -top-12 -right-12 w-36 h-36 bg-[#1cd8d2]/15 rounded-full blur-2xl pointer-events-none" />

            <form ref={formRef} onSubmit={handleSendEmail} className="space-y-5">
              
              {/* Input: Name */}
              <div className="space-y-1.5">
                <label className="flex items-center gap-1.5 text-[11px] font-mono font-bold tracking-widest text-slate-400 uppercase">
                  <FiUser className="text-[#1cd8d2]" /> Your Name
                </label>
                <input
                  type="text"
                  name="user_name"
                  required
                  placeholder="e.g. Devendra Gehlot"
                  className="w-full px-4 py-3.5 rounded-xl border border-white/10 bg-white/[0.03] text-white placeholder-slate-600 focus:outline-none focus:border-[#1cd8d2] focus:bg-white/[0.06] text-sm transition-all"
                />
              </div>

              {/* Input: Email */}
              <div className="space-y-1.5">
                <label className="flex items-center gap-1.5 text-[11px] font-mono font-bold tracking-widest text-slate-400 uppercase">
                  <FiMail className="text-[#1cd8d2]" /> Your Email
                </label>
                <input
                  type="email"
                  name="user_email"
                  required
                  placeholder="client@example.com"
                  className="w-full px-4 py-3.5 rounded-xl border border-white/10 bg-white/[0.03] text-white placeholder-slate-600 focus:outline-none focus:border-[#1cd8d2] focus:bg-white/[0.06] text-sm transition-all"
                />
              </div>

              {/* Multi-Select Dropdown: Services */}
              <div className="relative space-y-1.5" ref={dropdownRef}>
                <label className="flex items-center gap-1.5 text-[11px] font-mono font-bold tracking-widest text-slate-400 uppercase">
                  <FiLayers className="text-[#1cd8d2]" /> Services Needed
                </label>

                <div
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className={`w-full min-h-[48px] px-4 py-2.5 rounded-xl border bg-white/[0.03] flex flex-wrap items-center justify-between gap-2 text-sm cursor-pointer transition-all duration-300 ${
                    isDropdownOpen
                      ? "border-[#1cd8d2] bg-white/[0.08] shadow-[0_0_15px_rgba(28,216,210,0.15)]"
                      : "border-white/10 hover:border-white/20"
                  }`}
                >
                  {selectedServices.length === 0 ? (
                    <span className="text-slate-600 text-sm">
                      Select required services...
                    </span>
                  ) : (
                    <div className="flex flex-wrap gap-1.5">
                      {selectedServices.map((service, idx) => (
                        <span
                          key={idx}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#1cd8d2]/15 text-[#1cd8d2] border border-[#1cd8d2]/30"
                        >
                          {service}
                          <IoCloseSharp
                            className="text-sm cursor-pointer text-slate-400 hover:text-white transition-colors"
                            onClick={(e) => removeService(service, e)}
                          />
                        </span>
                      ))}
                    </div>
                  )}
                  <FiChevronDown
                    className={`text-slate-400 text-lg transition-transform duration-300 ${
                      isDropdownOpen ? "rotate-180 text-[#1cd8d2]" : ""
                    }`}
                  />
                </div>

                {/* Dropdown Options Box */}
                <AnimatePresence>
                  {isDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.15 }}
                      className="absolute left-0 right-0 mt-2 max-h-48 overflow-y-auto z-50 rounded-xl border border-white/15 bg-slate-950/95 backdrop-blur-2xl shadow-2xl divide-y divide-white/5"
                    >
                      {servicesList.map((service, index) => {
                        const isAlreadySelected = selectedServices.includes(service);
                        return (
                          <div
                            key={index}
                            onClick={() =>
                              !isAlreadySelected && handleServiceSelect(service)
                            }
                            className={`px-4 py-3 text-sm flex items-center justify-between transition-colors duration-200 cursor-pointer ${
                              isAlreadySelected
                                ? "text-slate-500 bg-white/[0.02] cursor-not-allowed"
                                : "text-slate-300 hover:bg-white/10 hover:text-white"
                            }`}
                          >
                            <span>{service}</span>
                            {isAlreadySelected && (
                              <IoCheckmarkCircleSharp className="text-[#00bf8f] text-base" />
                            )}
                          </div>
                        );
                      })}
                    </motion.div>
                  )}
                </AnimatePresence>

                <input
                  type="hidden"
                  name="service_needed"
                  value={selectedServices.join(", ")}
                />
              </div>

              {/* Input: Idea Textarea */}
              <div className="space-y-1.5">
                <label className="flex items-center gap-1.5 text-[11px] font-mono font-bold tracking-widest text-slate-400 uppercase">
                  <FiMessageSquare className="text-[#1cd8d2]" /> Explain Your Idea
                </label>
                <textarea
                  rows="4"
                  name="user_idea"
                  required
                  placeholder="Briefly tell me about your project requirements or goals..."
                  className="w-full px-4 py-3.5 rounded-xl border border-white/10 bg-white/[0.03] text-white placeholder-slate-600 focus:outline-none focus:border-[#1cd8d2] focus:bg-white/[0.06] text-sm resize-none transition-all"
                />
              </div>

              {/* Submit Button */}
              <motion.button
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                type="submit"
                disabled={isSending}
                className="w-full py-4 rounded-xl text-slate-950 font-black tracking-widest uppercase transition-all duration-300 cursor-pointer shadow-lg shadow-[#00bf8f]/20 text-xs flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed mt-2"
                style={{
                  background: "linear-gradient(to right, #00bf8f, #1cd8d2)",
                }}
              >
                <FiSend className={isSending ? "animate-bounce" : ""} />
                <span>{isSending ? "Transmitting..." : "Send Message"}</span>
              </motion.button>
            </form>
          </motion.div>
        </div>

      </div>

      {/* ANIMATED SUCCESS TOAST POPUP */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-8 right-5 sm:right-8 z-50 flex items-center gap-3.5 px-6 py-4 rounded-2xl border border-[#00bf8f]/40 bg-slate-950/90 backdrop-blur-2xl text-white shadow-[0_0_40px_rgba(0,191,143,0.3)]"
          >
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#1cd8d2] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-[#00bf8f]"></span>
            </span>
            <p className="text-xs sm:text-sm font-bold tracking-wide">
              Transmission Received! Message Sent Successfully. 🚀
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}