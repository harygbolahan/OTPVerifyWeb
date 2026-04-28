import { motion } from "framer-motion";
import { Check, ArrowRight, Activity, ShieldCheck, Zap } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Pricing = () => {
  const navigate = useNavigate();

  const features = [
    "Access to 150+ Countries",
    "99.8% Success Rate",
    "Under 3s Delivery",
    "No Monthly Subscriptions",
    "24/7 Technical Support",
    "Secure & Private Sessions",
    "Full API Documentation",
    "Instant Number Activation",
  ];

  return (
    <section
      id="pricing"
      className="py-16 md:py-24 bg-[#fbf8ff] overflow-hidden"
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row gap-10 md:gap-12 lg:gap-16 items-center">
          {/* Content side */}
          <div className="lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-[10px] font-bold uppercase tracking-[0.25em] md:tracking-[0.3em] text-[#001eaf] mb-4 md:mb-6 block font-mono">
                Pricing
              </span>
              <h2 className="text-[36px] sm:text-[48px] md:text-[56px] lg:text-[64px] font-bold text-[#191a2d] leading-[0.95] font-status tracking-[-0.04em] mb-4 md:mb-8">
                Simple & <br />
                <span className="text-[#001eaf]">Transparent Pricing.</span>
              </h2>
              <p className="text-[#444656] text-base sm:text-lg md:text-xl font-body max-w-lg mb-8 md:mb-12 opacity-80 leading-relaxed">
                Choose the perfect plan for your needs. Whether you're a casual
                user or a high-volume enterprise, we have you covered.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 mb-8 md:mb-12">
                {features.map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                    className="flex items-center gap-3"
                  >
                    <div className="w-5 h-5 rounded-full bg-[#001eaf]/5 flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3 text-[#001eaf]" />
                    </div>
                    <span className="text-[#444656] text-[11px] sm:text-xs font-bold uppercase tracking-wider font-mono">
                      {feature}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Card side */}
          <div className="lg:w-1/2 w-full lg:max-w-[480px]">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="bg-white rounded-[32px] md:rounded-[48px] p-8 sm:p-10 md:p-14 shadow-[0_48px_96px_-24px_rgba(25,26,45,0.08)] relative overflow-hidden group"
            >
              <div className="absolute top-0 left-0 w-full h-2 bg-linear-to-r from-[#001eaf] to-[#002ced]"></div>

              <div className="mb-8 md:mb-12">
                <div className="flex items-center gap-2 mb-4 md:mb-6">
                  <Activity className="w-4 h-4 sm:w-5 sm:h-5 text-[#001eaf]" />
                  <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-widest text-[#001eaf] font-mono">
                    Pay-As-You-Go
                  </span>
                </div>

                <div className="flex items-baseline gap-2 mb-3 md:mb-4">
                  <span className="text-[13px] sm:text-[15px] font-bold text-[#444656]/40 font-mono tracking-tighter">
                    FROM
                  </span>
                  <span className="text-[56px] sm:text-[72px] md:text-[96px] font-mono font-bold leading-none text-[#191a2d] tracking-tighter">
                    $0.50
                  </span>
                </div>
                <p className="text-[#444656] text-base sm:text-lg font-body opacity-60">
                  Per Message Received. <br />
                  Prices vary by country and service.
                </p>
              </div>

              <div className="space-y-4 pt-10 border-t border-[#191a2d]/5">
                <button
                  onClick={() => navigate("/signup")}
                  className="w-full group relative py-6 bg-linear-to-br from-[#001eaf] to-[#002ced] text-white rounded-2xl font-bold text-lg shadow-[0_20px_40px_-10px_rgba(0,30,175,0.3)] hover:shadow-[0_25px_50px_-12px_rgba(0,30,175,0.4)] hover:-translate-y-1 transition-all flex items-center justify-center gap-3 overflow-hidden"
                >
                  <span className="relative z-10">Get Started Now</span>
                  <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
                  <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity"></div>
                </button>
                <button
                  onClick={() => navigate("/login")}
                  className="w-full py-5 text-[#191a2d] font-bold tracking-widest uppercase text-[11px] hover:bg-[#f5f2ff] rounded-2xl transition-all font-mono"
                >
                  Login to Account
                </button>
              </div>

              {/* Decorative pulse element */}
              <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-[#001eaf]/5 rounded-full blur-3xl group-hover:scale-110 transition-transform duration-700"></div>
            </motion.div>

            <div className="mt-8 md:mt-12 flex justify-between px-4 opacity-40">
              <div className="flex items-center gap-2 md:gap-3">
                <ShieldCheck className="w-3 h-3 sm:w-4 sm:h-4 text-[#191a2d]" />
                <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-widest font-mono">
                  Secure
                </span>
              </div>
              <div className="flex items-center gap-2 md:gap-3">
                <Zap className="w-3 h-3 sm:w-4 sm:h-4 text-[#191a2d]" />
                <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-widest font-mono">
                  Fast
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
