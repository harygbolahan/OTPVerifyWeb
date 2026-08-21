import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import { useSiteColors } from "@/hooks/useSiteColors";
import { useSiteConfig } from "@/contexts/SiteConfigContext";
import AuthLayout from "@/layouts/AuthLayout";

const ThankYou = () => {
  const [countdown, setCountdown] = useState(300);
  const colors = useSiteColors();
  const { config } = useSiteConfig();
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);

    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          navigate("/dashboard");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [navigate]);

  const handleProceed = () => {
    navigate("/dashboard");
  };

  return (
    <AuthLayout>
      <div className="w-full max-w-md mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="bg-white rounded-3xl p-8 md:p-12 text-center shadow-lg border border-gray-50"
        >
          {/* Animated Success Checkmark */}
          <div className="flex justify-center mb-6">
            <motion.div
              initial={{ scale: 0, rotate: -45 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{
                type: "spring",
                stiffness: 260,
                damping: 20,
                delay: 0.2,
              }}
              className="w-20 h-20 rounded-full flex items-center justify-center"
              style={{
                background: `linear-gradient(135deg, ${colors.primary}15, ${colors.secondary}25)`,
              }}
            >
              <CheckCircle2
                size={48}
                style={{ color: colors.primary }}
                className="stroke-[2.5]"
              />
            </motion.div>
          </div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-3xl font-bold text-gray-900 mb-3"
          >
            Welcome to {config.siteName || "our platform"}!
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-gray-500 mb-8"
          >
            Thank you for registering. Your account has been successfully created.
            Let's get you set up on your dashboard.
          </motion.p>

          {/* Countdown & Redirect Message */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mb-8"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gray-50 rounded-full border border-gray-100">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" style={{ backgroundColor: colors.primary }}></span>
                <span className="relative inline-flex rounded-full h-2 w-2" style={{ backgroundColor: colors.primary }}></span>
              </span>
              <span className="text-sm font-medium text-gray-600">
                Redirecting to dashboard in{" "}
                <span className="font-bold" style={{ color: colors.primary }}>
                  {countdown}
                </span>{" "}
                seconds...
              </span>
            </div>
          </motion.div>

          {/* Proceed Button */}
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            onClick={handleProceed}
            className="w-full text-white rounded-xl py-3.5 font-semibold transition-all hover:shadow-lg active:scale-[0.98]"
            style={{
              background: `linear-gradient(to right, ${colors.primary}, ${colors.secondary})`,
            }}
            onMouseEnter={(e) => {
              e.target.style.opacity = "0.9";
            }}
            onMouseLeave={(e) => {
              e.target.style.opacity = "1";
            }}
          >
            Go to Dashboard
          </motion.button>
        </motion.div>
      </div>
    </AuthLayout>
  );
};

export default ThankYou;
