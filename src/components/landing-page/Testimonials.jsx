import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { useSiteColors } from "@/hooks/useSiteColors";

const testimonials = [
  {
    name: "Sarah J.",
    role: "Fintech Developer",
    content:
      "The OTP delivery speed is unmatched. Our verification flows are now 40% faster than with previous carrier integrations.",
    rating: 5,
  },
  {
    name: "David M.",
    role: "Systems Architect",
    content:
      "Absolute reliability. The regional node redundancy ensures our global expansion is never throttled by SMS delivery issues.",
    rating: 5,
  },
  {
    name: "Elena R.",
    role: "UX Engineer",
    content:
      "The API is a dream to work with. Clean, predictable, and remarkably stable even during high-load traffic surges.",
    rating: 5,
  },
];

const Testimonials = () => {
  const colors = useSiteColors();

  return (
    <section
      className="py-16 md:py-24 bg-white overflow-hidden"
      id="testimonials"
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12 md:mb-20">
          <span
            className="text-[10px] font-bold uppercase tracking-[0.25em] md:tracking-[0.3em] mb-4 md:mb-6 block font-mono"
            style={{ color: colors.primary }}
          >
            Testimonials
          </span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-[36px] sm:text-[48px] md:text-[56px] lg:text-[64px] font-bold text-[#191a2d] leading-[0.95] font-status tracking-[-0.04em] mb-4 md:mb-8"
          >
            What Our <br />
            <span style={{ color: colors.primary }}>Users Say.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-[#444656] text-base md:text-lg font-body max-w-xl mx-auto opacity-70 px-4"
          >
            Success stories from engineers and developers worldwide.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 lg:gap-8 max-w-7xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-[#191a2d]/2 p-10 rounded-[48px] hover:bg-[#191a2d]/4 transition-all group relative border border-transparent"
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = `${colors.primary}1A`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "transparent";
              }}
            >
              <Quote
                className="absolute top-8 right-8 transition-colors"
                size={40}
                style={{ color: `${colors.primary}1A` }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = `${colors.primary}33`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = `${colors.primary}1A`;
                }}
              />

              <div className="flex gap-1 mb-8">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className="fill-current"
                    style={{ color: colors.primary }}
                  />
                ))}
              </div>

              <p className="text-[#191a2d] text-lg font-body leading-relaxed mb-10 opacity-80 group-hover:opacity-100 transition-opacity italic">
                "{testimonial.content}"
              </p>

              <div className="flex items-center gap-4">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center font-bold"
                  style={{
                    backgroundColor: `${colors.primary}1A`,
                    color: colors.primary,
                  }}
                >
                  {testimonial.name[0]}
                </div>
                <div>
                  <h4 className="font-bold text-[#191a2d] font-status">
                    {testimonial.name}
                  </h4>
                  <p className="text-[12px] font-mono tracking-widest text-[#444656] uppercase opacity-60">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
