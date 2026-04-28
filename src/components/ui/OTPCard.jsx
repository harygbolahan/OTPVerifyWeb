import { motion } from "framer-motion";
import { Copy, Check } from "lucide-react";
import { useState } from "react";

export default function OTPCard({ otp, phoneNumber }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(otp);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className="bg-linear-to-br from-[#D4CDFF] to-[#E8E4FF] dark:from-purple-900/40 dark:to-purple-800/40 rounded-[18px] p-6 shadow-lg"
    >
      <div className="text-center mb-4">
        <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
          Phone Number
        </p>
        <p className="text-lg font-bold text-gray-900 dark:text-white">
          {phoneNumber}
        </p>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-[14px] p-6 mb-4">
        <p className="text-xs text-gray-500 dark:text-gray-400 mb-2 text-center">
          OTP Code
        </p>
        <div className="flex items-center justify-center gap-2">
          <span className="text-4xl font-bold text-primary-purple tracking-wider">
            {otp || "------"}
          </span>
          {otp && (
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={handleCopy}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors"
            >
              {copied ? (
                <Check className="w-5 h-5 text-green-500" />
              ) : (
                <Copy className="w-5 h-5 text-gray-500" />
              )}
            </motion.button>
          )}
        </div>
      </div>

      {!otp && (
        <p className="text-sm text-center text-gray-600 dark:text-gray-400">
          Waiting for OTP...
        </p>
      )}
    </motion.div>
  );
}
