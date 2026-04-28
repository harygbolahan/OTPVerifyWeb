import { motion } from "framer-motion";
import { MousePointer2, Zap, Layout } from "lucide-react";
import { useSiteColors } from "@/hooks/useSiteColors";

const Simplicity = () => {
  const colors = useSiteColors();

  return (
    <section className="py-16 md:py-24 bg-[#fbf8ff] relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div
          className="max-w-7xl mx-auto rounded-[32px] md:rounded-[64px] p-8 sm:p-12 md:p-16 lg:p-24 relative overflow-hidden group"
          style={{
            background: `linear-gradient(to bottom right, ${colors.primary}, ${colors.secondary})`,
            boxShadow: `0 48px 96px -24px ${colors.primary}4D`,
          }}
        >
          {/* Animated Background Elements */}
          <div className="absolute top-0 right-0 w-full h-full pointer-events-none">
            <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-white opacity-10 blur-[120px] rounded-full group-hover:scale-110 transition-transform duration-1000"></div>
            <div
              className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] opacity-30 blur-[100px] rounded-full"
              style={{ backgroundColor: colors.secondary }}
            ></div>
          </div>

          <div className="relative z-10 flex flex-col lg:flex-row gap-16 items-center">
            <div className="lg:w-1/2">
              <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/50 mb-8 block font-mono">
                User Experience
              </span>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="text-[42px] sm:text-[64px] font-bold text-white leading-[0.95] font-status tracking-[-0.04em] mb-10"
              >
                Keep it <br />
                <span className="text-white/40 group-hover:text-white/60 transition-colors">
                  Simple.
                </span>
              </motion.h2>
              <p className="text-white/70 text-lg md:text-xl font-body leading-relaxed mb-12 max-w-lg">
                We've designed our platform to be as simple as possible. No
                complicated setups, no technical hurdles. Just choose, receive,
                and verify.
              </p>

              <div className="flex flex-wrap gap-4">
                {["NO SETUP", "INSTANT ACCESS", "CLEAN UI"].map((tag) => (
                  <span
                    key={tag}
                    className="px-5 py-2 rounded-full border border-white/10 bg-white/5 text-[10px] font-bold text-white tracking-widest font-mono"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                {
                  icon: MousePointer2,
                  title: "1-Click Verify",
                  desc: "Select and get your number instantly.",
                },
                {
                  icon: Zap,
                  title: "Instant Pulse",
                  desc: "Real-time SMS delivery notification.",
                },
                {
                  icon: Layout,
                  title: "Pure Interface",
                  desc: "Zero clutter, mission-focused design.",
                },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-8 bg-white/5 border border-white/10 rounded-[40px] hover:bg-white/10 transition-all backdrop-blur-sm"
                >
                  <item.icon className="text-white mb-6" size={24} />
                  <h3 className="text-white font-bold mb-2 font-status">
                    {item.title}
                  </h3>
                  <p className="text-white/50 text-sm font-body">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Simplicity;
