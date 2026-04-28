import { motion } from "framer-motion";
import {
  Shield,
  Zap,
  Lock,
  DollarSign,
  Globe2,
  CheckCircle2,
} from "lucide-react";
import { useSiteColors } from "@/hooks/useSiteColors";

const features = [
  {
    title: "High-Quality Numbers",
    description:
      "All virtual numbers are pre-configured and optimized to receive OTP messages instantly without any setup.",
    icon: CheckCircle2,
  },
  {
    title: "Instant Delivery",
    description:
      "Average delivery time under 3 seconds with real-time message routing for time-sensitive verifications.",
    icon: Zap,
  },
  {
    title: "Worldwide Coverage",
    description:
      "Access virtual numbers from 150+ countries. Compatible with all major platforms requiring OTP verification.",
    icon: Globe2,
  },
  {
    title: "Pay-As-You-Go",
    description:
      "Pay only for what you use. No hidden fees, no subscriptions, no surprises. Clear pricing upfront.",
    icon: DollarSign,
  },
];

const WhyChoose = () => {
  const colors = useSiteColors();

  return (
    <section
      className="py-16 md:py-24 bg-[#fbf8ff] overflow-hidden"
      id="features"
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12 md:mb-20">
          <span
            className="text-[10px] font-bold uppercase tracking-[0.25em] md:tracking-[0.3em] mb-4 md:mb-6 block font-mono"
            style={{ color: colors.primary }}
          >
            Why Choose Us
          </span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-[36px] sm:text-[48px] md:text-[56px] lg:text-[64px] font-bold text-[#191a2d] leading-[0.95] font-status tracking-[-0.04em] mb-4 md:mb-8"
          >
            Engineered for <br />
            <span style={{ color: colors.primary }}>Reliability.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-[#444656] text-base md:text-lg font-body max-w-xl mx-auto opacity-70 px-4"
          >
            The most advanced virtual number infrastructure on the market.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 lg:gap-8 max-w-7xl mx-auto">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.05 }}
                className="bg-white p-6 sm:p-8 md:p-10 rounded-[32px] md:rounded-[40px] transition-all group"
                style={{
                  boxShadow: "0 24px 48px -12px rgba(25,26,45,0.04)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow = `0 32px 64px -16px ${colors.primary}0F`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow =
                    "0 24px 48px -12px rgba(25,26,45,0.04)";
                }}
              >
                <div
                  className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 mb-6 md:mb-8 rounded-xl md:rounded-2xl flex items-center justify-center group-hover:scale-110 transition-all duration-500"
                  style={{
                    backgroundColor: `${colors.primary}0D`,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = colors.primary;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = `${colors.primary}0D`;
                  }}
                >
                  <Icon
                    className="w-6 h-6 md:w-7 md:h-7 transition-colors duration-300"
                    style={{ color: colors.primary }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = "white";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = colors.primary;
                    }}
                  />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-[#191a2d] font-status mb-3 md:mb-4 leading-tight">
                  {feature.title}
                </h3>
                <p className="text-[#444656] text-sm sm:text-[15px] font-body leading-relaxed opacity-60 group-hover:opacity-100 transition-opacity">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChoose;
