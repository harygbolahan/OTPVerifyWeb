import { motion, useMotionValue, useSpring } from "framer-motion";
import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useSiteColors } from "@/hooks/useSiteColors";

const MagneticButton = ({ children, className, onClick, style }) => {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springConfig = { damping: 15, stiffness: 150 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  const handleMouseMove = (e) => {
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const center = { x: left + width / 2, y: top + height / 2 };
    const distance = { x: clientX - center.x, y: clientY - center.y };
    const pull = 0.3;
    x.set(distance.x * pull);
    y.set(distance.y * pull);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY, ...style }}
      className={className}
      onClick={onClick}
    >
      {children}
    </motion.button>
  );
};

const CTA = () => {
  const navigate = useNavigate();
  const colors = useSiteColors();

  return (
    <section className="py-16 md:py-32 px-4 md:px-6 bg-white overflow-hidden">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-[32px] md:rounded-[64px] p-8 sm:p-12 md:p-16 lg:p-24 text-center relative overflow-hidden group"
          style={{
            background: `linear-gradient(to bottom right, ${colors.primary}, ${colors.secondary})`,
            boxShadow: `0 48px 96px -24px ${colors.primary}4D`,
          }}
        >
          {/* Animated Background Depth */}
          <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-white opacity-10 blur-[120px] rounded-full animate-pulse"></div>
            <div
              className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] opacity-30 blur-[150px] rounded-full"
              style={{ backgroundColor: colors.secondary }}
            ></div>
            <div className="absolute inset-0 opacity-[0.05] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
          </div>

          <div className="relative z-10 max-w-3xl mx-auto">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-[10px] font-bold uppercase tracking-[0.3em] md:tracking-[0.4em] text-white/50 mb-4 md:mb-8 block font-mono"
            >
              Start Your Journey
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-[36px] sm:text-[48px] md:text-[64px] lg:text-[80px] font-bold text-white mb-6 md:mb-10 font-status leading-[0.9] tracking-[-0.04em]"
            >
              Ready to <br />
              <span className="text-white/40 group-hover:text-white/60 transition-colors">
                get started?
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-base sm:text-lg md:text-xl lg:text-2xl text-white/70 mb-8 md:mb-12 font-body max-w-xl mx-auto leading-relaxed px-4"
            >
              Join 10,000+ users and experience the fastest OTP verification
              platform today.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4 md:gap-6 lg:gap-8"
            >
              <MagneticButton
                onClick={() => navigate("/signup")}
                className="w-full sm:w-auto bg-white hover:scale-105 rounded-full px-8 sm:px-10 md:px-12 py-4 md:py-5 text-base md:text-lg font-bold shadow-xl transition-transform flex items-center justify-center gap-3 group/btn"
                style={{ color: colors.primary }}
              >
                <span>Get Started Now</span>
                <ArrowRight className="w-4 h-4 md:w-5 md:h-5 group-hover/btn:translate-x-1 transition-transform" />
              </MagneticButton>

              <MagneticButton
                onClick={() => navigate("/login")}
                className="w-full sm:w-auto text-white/80 hover:text-white px-6 sm:px-8 py-4 md:py-5 text-base md:text-lg font-bold transition-colors underline-offset-8 hover:underline"
              >
                Login to Dashboard
              </MagneticButton>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;
