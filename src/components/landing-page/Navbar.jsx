import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import ThemeToggle from "@/components/ui/ThemeToggle";
import { useSiteConfig } from "@/contexts/SiteConfigContext";
import { useSiteColors } from "@/hooks/useSiteColors";

export const Logo = () => {
  const { config, getLogoUrl } = useSiteConfig();
  const colors = useSiteColors();
  const logoUrl = getLogoUrl();
  const hasLogo = logoUrl && logoUrl !== "[]" && !logoUrl.includes("undefined");

  return (
    <motion.a
      href="/"
      className="flex items-center gap-2"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      {hasLogo ? (
        <img
          src={logoUrl}
          alt={`${config.siteName} Logo`}
          className="w-[113px] h-[34px] object-contain"
        />
      ) : (
        <span
          className="text-2xl font-bold font-heading tracking-tight"
          style={{ color: colors.primary }}
        >
          {config.siteName || "OTPVerify"}
        </span>
      )}
    </motion.a>
  );
};

const Navbar = () => {
  const navigate = useNavigate();
  const colors = useSiteColors();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: "How It Works", href: "#how-it-works" },
    { name: "Features", href: "#features" },
    { name: "Pricing", href: "#pricing" },
    { name: "FAQs", href: "#faqs" },
  ];

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-0 w-full bg-[#f5f2ff]/80 backdrop-blur-[20px] z-50 transition-all duration-300"
    >
      <div className="container mx-auto px-4 md:px-6 h-20 flex items-center justify-between">
        {/* Logo container */}
        <div className="flex-1 flex justify-start">
          <Logo />
        </div>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex flex-1 justify-center items-center gap-10">
          {navLinks.map((link, idx) => (
            <motion.a
              key={link.name}
              href={link.href}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * idx + 0.5, duration: 0.5 }}
              className="text-sm font-medium text-[#191a2d] transition-colors relative group"
              style={{
                "--hover-color": colors.primary,
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.color = colors.primary)
              }
              onMouseLeave={(e) => (e.currentTarget.style.color = "#191a2d")}
            >
              {link.name}
              <span
                className="absolute -bottom-1 left-0 w-0 h-0.5 transition-all duration-300 group-hover:w-full"
                style={{ backgroundColor: colors.primary }}
              ></span>
            </motion.a>
          ))}
        </div>

        {/* Action Buttons & Mobile Toggle */}
        <div className="flex-1 flex justify-end items-center gap-4">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8, duration: 0.5 }}
            className="hidden sm:block"
          >
            <button
              onClick={() => navigate("/login")}
              className="px-6 py-2.5 font-semibold hover:bg-[#eeecff] rounded-xl transition-all text-sm"
              style={{ color: colors.primary }}
            >
              Login
            </button>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.9, duration: 0.5 }}
          >
            {/* <button
              onClick={() => navigate("/signup")}
              className="relative px-8 py-3 text-white font-semibold rounded-xl hover:-translate-y-0.5 transition-all text-sm active:scale-95"
              style={{
                background: `linear-gradient(to bottom right, ${colors.primary}, ${colors.secondary})`,
                boxShadow: `0 10px 20px -5px ${colors.primary}40`,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = `0 15px 25px -5px ${colors.primary}60`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = `0 10px 20px -5px ${colors.primary}40`;
              }}
            >
              Get Started
            </button> */}
          </motion.div>

          {/* Mobile Menu Button */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            className="lg:hidden p-2 text-[#191a2d] transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
            onMouseEnter={(e) => (e.currentTarget.style.color = colors.primary)}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#191a2d")}
          >
            {isMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </motion.button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-[#fbf8ff] py-8 px-6 absolute top-20 w-full shadow-2xl overflow-hidden border-t border-[#c5c5da]/10"
          >
            <div className="flex flex-col gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-lg font-medium text-[#191a2d] transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.color = colors.primary)
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.color = "#191a2d")
                  }
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-4 flex flex-col gap-4">
                <button
                  onClick={() => {
                    navigate("/login");
                    setIsMenuOpen(false);
                  }}
                  className="w-full py-4 font-semibold bg-[#f5f2ff] rounded-xl"
                  style={{ color: colors.primary }}
                >
                  Login
                </button>
                <button
                  onClick={() => {
                    navigate("/signup");
                    setIsMenuOpen(false);
                  }}
                  className="w-full py-4 text-white font-semibold rounded-xl"
                  style={{
                    background: `linear-gradient(to right, ${colors.primary}, ${colors.secondary})`,
                  }}
                >
                  Get Started
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
