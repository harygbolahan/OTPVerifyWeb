import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Plus, Minus, Search } from "lucide-react";
import { useSiteColors } from "@/hooks/useSiteColors";

const faqs = [
  {
    question: "How long do numbers stay active?",
    answer:
      "Numbers are active for 15-20 minutes, giving you plenty of time to receive your OTP code.",
  },
  {
    question: "Can I reuse a number?",
    answer:
      "Numbers are for one-time use to ensure maximum security and privacy for your account.",
  },
  {
    question: "What if I don't get the code?",
    answer:
      "If you don't receive a code within the time limit, you won't be charged. You can simply try another number.",
  },
  {
    question: "Which services are supported?",
    answer:
      "We support almost all major platforms including WhatsApp, Telegram, Google, Facebook, and many more.",
  },
];

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);
  const colors = useSiteColors();

  return (
    <section className="py-16 md:py-32 bg-[#fbf8ff]" id="faqs">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row gap-10 md:gap-16 lg:gap-20 items-start max-w-7xl mx-auto">
          {/* Header Section */}
          <div className="lg:w-1/3">
            <span
              className="text-[10px] font-bold uppercase tracking-[0.25em] md:tracking-[0.3em] mb-4 md:mb-6 block font-mono"
              style={{ color: colors.primary }}
            >
              Common Questions
            </span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-[36px] sm:text-[48px] md:text-[56px] lg:text-[64px] font-bold text-[#191a2d] leading-[0.95] font-status tracking-[-0.04em] mb-4 md:mb-8"
            >
              Frequently <br />
              <span style={{ color: colors.primary }}>Asked Questions.</span>
            </motion.h2>
            <p className="text-[#444656] text-base md:text-lg font-body max-w-full lg:max-w-[320px] opacity-70 mb-6 md:mb-10">
              Everything you need to know about our virtual numbers and
              verification process.
            </p>
          </div>

          {/* Accordion Section */}
          <div className="lg:w-2/3 space-y-3 md:space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = activeIndex === index;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  className={`transition-all duration-500 rounded-[20px] md:rounded-[32px] overflow-hidden ${
                    isOpen
                      ? "bg-white shadow-[0_32px_64px_-16px_rgba(25,26,45,0.06)] scale-[1.02]"
                      : "bg-[#191a2d]/2 hover:bg-[#191a2d]/4"
                  }`}
                >
                  <button
                    onClick={() => setActiveIndex(isOpen ? null : index)}
                    className="w-full p-5 sm:p-6 md:p-8 text-left flex items-start justify-between gap-4 md:gap-6"
                  >
                    <span
                      className={`text-base sm:text-lg md:text-xl font-bold transition-colors ${isOpen ? "" : "text-[#191a2d]"}`}
                      style={isOpen ? { color: colors.primary } : {}}
                    >
                      {faq.question}
                    </span>
                    <div
                      className={`mt-0.5 sm:mt-1.5 p-1 rounded-full border transition-all flex-shrink-0 ${
                        isOpen
                          ? "text-white rotate-90"
                          : "border-[#191a2d]/10 text-[#191a2d]"
                      }`}
                      style={
                        isOpen
                          ? {
                              backgroundColor: colors.primary,
                              borderColor: colors.primary,
                            }
                          : {}
                      }
                    >
                      {isOpen ? (
                        <Minus size={16} className="sm:w-[18px] sm:h-[18px]" />
                      ) : (
                        <Plus size={16} className="sm:w-[18px] sm:h-[18px]" />
                      )}
                    </div>
                  </button>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          duration: 0.4,
                          ease: [0.04, 0.62, 0.23, 0.98],
                        }}
                      >
                        <div className="px-5 sm:px-6 md:px-8 pb-5 sm:pb-6 md:pb-8 text-[#444656] text-sm sm:text-base md:text-lg font-body leading-relaxed opacity-80">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
