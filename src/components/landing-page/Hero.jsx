import { ArrowRight } from "lucide-react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useSiteConfig } from "@/contexts/SiteConfigContext";
import { useSiteColors } from "@/hooks/useSiteColors";

const Hero = () => {
  const navigate = useNavigate();
  const { config } = useSiteConfig();
  const colors = useSiteColors();
  const [typedText, setTypedText] = useState("");
  const fullText = "Strong, Reliable Virtual Numbers";

  // Mouse position for spotlight
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setTypedText(fullText.slice(0, i));
      i++;
      if (i > fullText.length) clearInterval(interval);
    }, 60);
    return () => clearInterval(interval);
  }, []);

  const handleMouseMove = (e) => {
    const { clientX, clientY, currentTarget } = e;
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section
      onMouseMove={handleMouseMove}
      className="relative pt-32 pb-20 px-6 overflow-hidden bg-[#fbf8ff]"
    >
      {/* Background Architectural Depth */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(0,30,175,0.03),transparent_70%)]"></div>
        <div
          className="absolute -top-[20%] -right-[10%] w-[60%] h-[120%] opacity-[0.03] blur-[120px] rounded-full rotate-12"
          style={{ backgroundColor: colors.secondary }}
        ></div>
        <div className="absolute -bottom-[10%] -left-[5%] w-[40%] h-[80%] bg-[#006c4b] opacity-[0.02] blur-[100px] rounded-full -rotate-12"></div>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="container mx-auto relative z-10"
      >
        <div className="flex flex-col lg:flex-row gap-16 lg:items-center">
          {/* Left Content - Editorial Layout */}
          <div className="flex-1 text-left lg:max-w-[750px]">
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#f5f2ff] rounded-full mb-8"
            >
              <span className="w-2 h-2 rounded-full bg-[#006c4b] animate-pulse"></span>
              <span
                className="text-xs font-bold uppercase tracking-widest font-mono"
                style={{ color: colors.primary }}
              >
                System Active: 99.9% Uptime
              </span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="text-[42px] sm:text-[64px] md:text-[92px] font-bold text-[#191a2d] leading-[0.95] font-status tracking-[-0.04em] mb-8"
            >
              <span className="block">{typedText}</span>
              <span
                className="block relative"
                style={{ color: colors.primary }}
              >
                Built for OTP.
                <motion.span
                  animate={{ opacity: [0, 1, 0] }}
                  transition={{ duration: 0.8, repeat: Infinity }}
                  className="absolute -right-4 top-0 w-2 h-[80%]"
                  style={{ backgroundColor: colors.secondary }}
                />
              </span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-lg md:text-xl text-[#444656] max-w-[600px] leading-relaxed mb-12 font-body"
            >
              {config.siteDetails}
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex items-center gap-4"
            >
              <button
                onClick={() => navigate("/signup")}
                className="group relative px-10 py-5 text-white font-bold rounded-2xl transition-all hover:-translate-y-1 flex items-center gap-3 overflow-hidden"
                style={{
                  background: `linear-gradient(to bottom right, ${colors.primary}, ${colors.secondary})`,
                  boxShadow: `0 20px 40px -10px ${colors.primary}60`,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow = `0 25px 50px -12px ${colors.primary}80`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = `0 20px 40px -10px ${colors.primary}60`;
                }}
              >
                <span className="relative z-10">Get started</span>
                <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity"></div>
              </button>

              <button
                onClick={() => navigate("/login")}
                className="px-10 py-5 text-[#191a2d] font-bold hover:bg-[#f5f2ff] rounded-2xl transition-all border-2 border-[#191a2d]/10"
              >
                Login
              </button>
            </motion.div>
          </div>

          {/* Right Visual - Layered Glass Mockup */}
          <motion.div
            variants={itemVariants}
            className="flex-1 relative perspective-1000 hidden lg:block"
          >
            <div className="relative w-full max-w-[500px] h-[600px] mx-auto">
              {/* Main App Window */}
              <motion.div
                initial={{ rotateY: -15, rotateX: 5 }}
                animate={{ rotateY: -20, rotateX: 8 }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  repeatType: "reverse",
                  ease: "easeInOut",
                }}
                className="absolute inset-0 bg-white/40 backdrop-blur-[30px] rounded-[40px] border border-white/40 shadow-[0_40px_100px_-20px_rgba(25,26,45,0.15)] flex flex-col p-8 z-10 overflow-hidden"
              >
                <div className="flex items-center justify-between mb-12">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-[#ff5f56]"></div>
                    <div className="w-3 h-3 rounded-full bg-[#ffbd2e]"></div>
                    <div className="w-3 h-3 rounded-full bg-[#27c93f]"></div>
                  </div>
                  <div className="px-3 py-1 bg-[#191a2d]/5 rounded-lg text-[10px] uppercase font-bold tracking-widest text-[#191a2d]/40 font-mono">
                    Verified Infrastructure
                  </div>
                </div>

                <div className="space-y-8">
                  <div className="space-y-2">
                    <div className="h-4 w-24 bg-[#001eaf]/10 rounded-full"></div>
                    <div className="h-10 w-48 bg-[#001eaf]/5 rounded-xl"></div>
                  </div>

                  <div className="bg-[#f5f2ff] rounded-2xl p-6 relative overflow-hidden group">
                    <div className="absolute top-0 left-0 w-1 h-full bg-[#006c4b]"></div>
                    <div className="flex justify-between items-start mb-4">
                      <div className="text-[10px] font-bold text-[#444656]/60 uppercase tracking-tighter font-mono">
                        Incoming Transmission
                      </div>
                      <div className="text-[10px] font-bold text-[#006c4b] animate-pulse font-mono">
                        SECURE ACCESS
                      </div>
                    </div>
                    <div className="text-2xl font-bold text-[#191a2d] mb-4 font-mono">
                      +1 (424) ••• ••89
                    </div>
                    <div className="flex gap-2">
                      {[1, 7, 4, 9, 2, 8].map((n, i) => (
                        <div
                          key={i}
                          className="w-10 h-12 bg-white rounded-lg flex items-center justify-center text-xl font-bold shadow-sm border font-mono"
                          style={{
                            color: colors.primary,
                            borderColor: `${colors.primary}20`,
                          }}
                        >
                          {n}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div
                      className="bg-[#fbf8ff] rounded-2xl p-4 border"
                      style={{ borderColor: `${colors.primary}10` }}
                    >
                      <div className="text-[10px] font-bold text-[#444656]/40 uppercase mb-1">
                        Latency
                      </div>
                      <div className="text-xl font-bold text-[#191a2d] font-mono">
                        0.84ms
                      </div>
                    </div>
                    <div
                      className="bg-[#fbf8ff] rounded-2xl p-4 border"
                      style={{ borderColor: `${colors.primary}10` }}
                    >
                      <div className="text-[10px] font-bold text-[#444656]/40 uppercase mb-1">
                        Stability
                      </div>
                      <div className="text-xl font-bold text-[#006c4b] font-mono">
                        100%
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Floating Decorative Elements */}
              <motion.div
                animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -top-10 -right-10 w-40 h-40 opacity-20 blur-[40px] rounded-full z-0"
                style={{
                  background: `linear-gradient(to bottom right, ${colors.primary}, ${colors.secondary})`,
                }}
              />
              <motion.div
                animate={{ y: [0, 15, 0] }}
                transition={{
                  duration: 7,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -bottom-10 -left-10 w-60 h-60 bg-[#006c4b] opacity-10 blur-[50px] rounded-full z-0"
              />
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
