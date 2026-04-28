import { motion } from "framer-motion";
import { Search, Hash, MessageSquare, ArrowRight } from "lucide-react";
import { useSiteColors } from "@/hooks/useSiteColors";

const steps = [
  {
    id: "01",
    title: "Choose Country & Service",
    description:
      "Select your preferred country and the specific service you need OTP for.",
    icon: Search,
  },
  {
    id: "02",
    title: "Get your Virtual Number",
    description:
      "Instant access to a high-quality virtual number optimized for your chosen platform.",
    icon: Hash,
  },
  {
    id: "03",
    title: "Receive Verification Code",
    description:
      "Enter the number into the platform and watch your OTP code arrive in real-time.",
    icon: MessageSquare,
  },
];

const HowItWorks = () => {
  const colors = useSiteColors();

  return (
    <section
      className="py-16 md:py-24 bg-white relative overflow-hidden"
      id="how-it-works"
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12 md:mb-20">
          <span
            className="text-[10px] font-bold uppercase tracking-[0.25em] md:tracking-[0.3em] mb-4 md:mb-6 block font-mono"
            style={{ color: colors.primary }}
          >
            How it works
          </span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-[36px] sm:text-[48px] md:text-[56px] lg:text-[64px] font-bold text-[#191a2d] leading-[0.95] font-status tracking-[-0.04em] mb-4 md:mb-8"
          >
            Simple <br />
            <span style={{ color: colors.primary }}>3-Step Process.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-[#444656] text-base md:text-lg font-body max-w-xl mx-auto opacity-70 px-4"
          >
            Get verified on any platform in seconds with our optimized routing.
          </motion.p>
        </div>

        <div className="max-w-6xl mx-auto space-y-6 md:space-y-10">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="relative flex flex-col md:flex-row gap-8 items-start p-10 bg-white rounded-[40px] shadow-[0_24px_48px_-12px_rgba(25,26,45,0.04)] transition-all group overflow-hidden"
              style={{
                boxShadow: "0 24px 48px -12px rgba(25,26,45,0.04)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = `0 32px 64px -16px ${colors.primary}14`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow =
                  "0 24px 48px -12px rgba(25,26,45,0.04)";
              }}
            >
              {/* Decorative pulse element */}
              <div
                className="absolute top-0 right-0 w-32 h-32 rounded-bl-full translate-x-10 -translate-y-10 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform duration-700"
                style={{
                  background: `linear-gradient(to bottom left, ${colors.primary}0D, transparent)`,
                }}
              ></div>

              <div
                className="text-[80px] md:text-[120px] font-mono font-bold leading-none text-[#191a2d]/5 transition-colors"
                style={{
                  color: "rgba(25, 26, 45, 0.05)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = `${colors.primary}1A`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = "rgba(25, 26, 45, 0.05)";
                }}
              >
                {step.id}
              </div>

              <div className="flex-1 pt-4">
                <div className="flex items-center gap-4 mb-6">
                  <div
                    className="w-12 h-12 rounded-2xl text-white flex items-center justify-center"
                    style={{
                      backgroundColor: colors.primary,
                      boxShadow: `0 8px 16px ${colors.primary}33`,
                    }}
                  >
                    <step.icon size={22} />
                  </div>
                  <h3 className="text-xl md:text-2xl font-bold text-[#191a2d] font-status">
                    {step.title}
                  </h3>
                </div>
                <p className="text-[#444656] text-lg font-body max-w-xl opacity-70 leading-relaxed group-hover:opacity-100 transition-opacity">
                  {step.description}
                </p>
              </div>

              <div className="self-center hidden md:block">
                <div
                  className="w-12 h-12 rounded-full border flex items-center justify-center transition-all"
                  style={{
                    borderColor: "#c5c5da",
                    color: "#c5c5da",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = colors.primary;
                    e.currentTarget.style.color = colors.primary;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "#c5c5da";
                    e.currentTarget.style.color = "#c5c5da";
                  }}
                >
                  <ArrowRight />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
