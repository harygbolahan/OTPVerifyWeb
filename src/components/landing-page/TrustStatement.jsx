import { motion } from "framer-motion";
import { useSiteColors } from "@/hooks/useSiteColors";

const TrustStatement = () => {
  const colors = useSiteColors();

  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl mx-auto text-center"
        >
          <p className="text-[20px] md:text-[28px] font-bold text-[#191a2d] font-status leading-relaxed tracking-tight group">
            Join{" "}
            <span
              className="relative inline-block"
              style={{ color: colors.primary }}
            >
              10,000+ satisfied users
              <span
                className="absolute -bottom-1 left-0 w-full h-0.5 transform origin-left transition-transform duration-500 group-hover:scale-x-110"
                style={{ backgroundColor: `${colors.primary}33` }}
              ></span>
            </span>{" "}
            who rely on our platform for their daily verification needs.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default TrustStatement;
