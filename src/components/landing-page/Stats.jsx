import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Globe2, Zap, MessageSquare, ShieldCheck } from "lucide-react";
import { useSiteColors } from "@/hooks/useSiteColors";

const Counter = ({ value, duration = 2, suffix = "" }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = parseFloat(value.replace(/,/g, "")); // Use parseFloat for potential decimals
      const totalFrames = duration * 60;
      const increment = end / totalFrames;

      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          // Handle potential decimals for values like 99.8
          setCount(
            suffix === "%" ? parseFloat(start.toFixed(1)) : Math.floor(start),
          );
        }
      }, 1000 / 60);

      return () => clearInterval(timer);
    }
  }, [isInView, value, duration, suffix]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}
      {suffix}
    </span>
  );
};

const Stats = () => {
  const colors = useSiteColors();

  const stats = [
    {
      label: "150+ COUNTRIES",
      value: "150",
      suffix: "+",
      description: "Access virtual numbers from over 150 countries worldwide.",
      icon: Globe2,
      color: colors.primary,
    },
    {
      label: "SUCCESS RATE",
      value: "99.8",
      suffix: "%",
      description:
        "Industry-leading success rate for OTP delivery across all platforms.",
      icon: ShieldCheck,
      color: "#006c4b",
    },
    {
      label: "SMS RECEIVED",
      value: "520000",
      suffix: "+",
      description:
        "Over half a million messages successfully processed through our system.",
      icon: MessageSquare,
      color: colors.secondary,
    },
    {
      label: "AVERAGE DELIVERY",
      value: "3",
      suffix: "s",
      description:
        "Lightning-fast message delivery within seconds of being dispatched.",
      icon: Zap,
      color: colors.primary,
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-[#fbf8ff] relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12 md:mb-20">
          <span
            className="text-[10px] font-bold uppercase tracking-[0.25em] md:tracking-[0.3em] mb-3 md:mb-4 block font-mono"
            style={{ color: colors.primary }}
          >
            Our Stats
          </span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-[36px] sm:text-[48px] md:text-[56px] lg:text-[64px] font-bold text-[#191a2d] leading-[0.95] font-status tracking-[-0.04em] mb-4 md:mb-6"
          >
            The Numbers <br />
            <span style={{ color: colors.primary }}>Speak.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-[#444656] text-base md:text-lg font-body max-w-xl mx-auto opacity-70 px-4"
          >
            Global performance metrics from our verification infrastructure.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 lg:gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white p-6 sm:p-8 md:p-10 rounded-[32px] md:rounded-[48px] shadow-[0_24px_48px_-12px_rgba(25,26,45,0.04)] hover:shadow-[0_32px_64px_-16px_rgba(0,30,175,0.06)] transition-all group relative overflow-hidden"
            >
              {/* Decorative accent */}
              <div
                className="absolute top-0 left-0 w-full h-1 opacity-10 group-hover:opacity-100 transition-opacity"
                style={{ backgroundColor: stat.color }}
              ></div>

              <div
                className="w-10 h-10 sm:w-12 sm:h-12 mb-6 md:mb-8 rounded-xl md:rounded-2xl flex items-center justify-center transition-colors"
                style={{
                  backgroundColor: `${colors.primary}0D`,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = `${colors.primary}1A`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = `${colors.primary}0D`;
                }}
              >
                <stat.icon
                  size={18}
                  className="sm:w-[20px] sm:h-[20px] md:w-[22px] md:h-[22px]"
                  style={{ color: colors.primary }}
                />
              </div>

              <div className="text-[40px] sm:text-[48px] md:text-[56px] font-mono font-bold text-[#191a2d] leading-none mb-3 md:mb-4 tracking-[-0.04em]">
                <Counter value={stat.value} suffix={stat.suffix} />
              </div>

              <div className="space-y-3 md:space-y-4">
                <h3 className="text-[11px] sm:text-[12px] font-bold text-[#444656] tracking-[0.15em] sm:tracking-[0.2em] font-mono leading-none uppercase">
                  {stat.label}
                </h3>
                <p className="text-[#444656] text-xs sm:text-sm font-body opacity-60 leading-relaxed group-hover:opacity-100 transition-opacity">
                  {stat.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
