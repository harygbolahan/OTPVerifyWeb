import { motion } from "framer-motion";
import { MessageSquare, ShieldCheck, Globe, ChevronRight } from "lucide-react";
import { useSiteColors } from "@/hooks/useSiteColors";

const UseCases = () => {
  const colors = useSiteColors();

  const useCases = [
    {
      title: "Social Messaging",
      description:
        "Secure your accounts on WhatsApp, Telegram, and Discord instantly.",
      icon: MessageSquare,
      color: colors.primary,
    },
    {
      title: "Fintech Platforms",
      description:
        "Verify your banking, crypto, and payment apps with high-security numbers.",
      icon: ShieldCheck,
      color: "#006c4b",
    },
    {
      title: "Enterprise Systems",
      description:
        "Get access to Google, Microsoft, and Amazon services without sharing your private phone number.",
      icon: Globe,
      color: colors.secondary,
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-white" id="use-cases">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row gap-12 md:gap-16 lg:gap-24 items-center max-w-7xl mx-auto">
          <div className="lg:w-1/3">
            <span
              className="text-[10px] font-bold uppercase tracking-[0.25em] md:tracking-[0.3em] mb-3 md:mb-4 block font-mono"
              style={{ color: colors.primary }}
            >
              Use Cases
            </span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-[36px] sm:text-[48px] md:text-[56px] lg:text-[64px] font-bold text-[#191a2d] leading-[0.95] font-status tracking-[-0.04em] mb-4 md:mb-8"
            >
              Where It <br />
              <span style={{ color: colors.primary }}>Works.</span>
            </motion.h2>
            <p className="text-[#444656] text-base md:text-lg font-body max-w-full lg:max-w-[320px] opacity-70 mb-6 md:mb-10 leading-relaxed">
              Our infrastructure is optimized for any platform requiring secure
              verification.
            </p>
            <button
              className="flex items-center gap-2 group font-bold font-mono tracking-widest text-[12px] uppercase"
              style={{ color: colors.primary }}
            >
              See All Services{" "}
              <ChevronRight
                size={18}
                className="-translate-y-px group-hover:translate-x-1 transition-transform"
              />
            </button>
          </div>

          <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-3 gap-8">
            {useCases.map((useCase, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-[#fbf8ff] p-10 rounded-[48px] border border-transparent hover:bg-white transition-all group"
                style={{
                  boxShadow: "none",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = `${colors.primary}1A`;
                  e.currentTarget.style.boxShadow = `0 32px 64px -16px ${colors.primary}0F`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "transparent";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                <div
                  className="w-16 h-16 rounded-2xl mb-8 flex items-center justify-center text-white transition-all transform group-hover:scale-110 group-hover:rotate-3 shadow-lg"
                  style={{ backgroundColor: useCase.color }}
                >
                  <useCase.icon size={28} />
                </div>
                <h3 className="text-xl font-bold mb-4 text-[#191a2d] font-status">
                  {useCase.title}
                </h3>
                <p className="text-[#444656] text-[15px] font-body opacity-60 leading-relaxed group-hover:opacity-100 transition-opacity">
                  {useCase.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default UseCases;
