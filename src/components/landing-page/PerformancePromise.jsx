import { motion } from "framer-motion";
import { Shield, Zap, RefreshCw, BarChart3 } from "lucide-react";
import { useSiteColors } from "@/hooks/useSiteColors";

const PerformancePromise = () => {
  const colors = useSiteColors();

  return (
    <section className="py-16 md:py-32 bg-[#fbf8ff] relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-7xl mx-auto rounded-[32px] md:rounded-[64px] border border-[#191a2d]/5 p-6 sm:p-12 md:p-24 relative overflow-hidden group bg-white shadow-[0_24px_48px_-12px_rgba(25,26,45,0.04)]">
          {/* Animated Glow */}
          <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
            <div
              className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] opacity-[0.03] blur-[150px] rounded-full group-hover:scale-125 transition-transform duration-1000"
              style={{ backgroundColor: colors.primary }}
            ></div>
          </div>

          <div className="relative z-10 flex flex-col items-center text-center">
            <span
              className="text-[10px] font-bold uppercase tracking-[0.3em] md:tracking-[0.4em] mb-4 md:mb-8 block font-mono"
              style={{ color: colors.primary }}
            >
              Our Promise
            </span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-[36px] sm:text-[48px] md:text-[64px] lg:text-[80px] font-bold text-[#191a2d] leading-[0.9] font-status tracking-[-0.04em] mb-6 md:mb-12"
            >
              Unmatched <br />
              <span
                className="transition-colors"
                style={{ color: `${colors.primary}66` }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = colors.primary;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = `${colors.primary}66`;
                }}
              >
                Performance.
              </span>
            </motion.h2>
            <p className="text-[#444656] text-base sm:text-lg md:text-2xl font-body leading-relaxed mb-12 md:mb-20 max-w-2xl opacity-70 px-4">
              We guarantee industry-leading delivery speeds and absolute
              privacy. If you don't receive your code, you don't pay. Simple as
              that.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 md:gap-12 w-full max-w-5xl border-t border-[#191a2d]/5 pt-8 md:pt-16">
              {[
                { label: "LATENCY", value: "< 3s", icon: Zap },
                { label: "UPTIME", value: "99.9%", icon: Shield },
                { label: "REFUND", value: "Auto", icon: RefreshCw },
                { label: "LOAD", value: "1M+", icon: BarChart3 },
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="space-y-4 group/stat"
                >
                  <div
                    className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl flex items-center justify-center mx-auto transition-transform group-hover/stat:rotate-12 group-hover/stat:scale-110"
                    style={{ backgroundColor: `${colors.primary}0D` }}
                  >
                    <stat.icon style={{ color: colors.primary }} size={18} />
                  </div>
                  <div className="text-[24px] sm:text-[28px] md:text-[40px] font-mono font-bold text-[#191a2d]">
                    {stat.value}
                  </div>
                  <div className="text-[9px] sm:text-[10px] font-bold text-[#444656] tracking-[0.2em] sm:tracking-[0.3em] font-mono leading-none uppercase opacity-40 group-hover/stat:opacity-100 transition-opacity italic">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PerformancePromise;
