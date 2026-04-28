import { motion } from "framer-motion";
import { Shield, Smartphone, Check } from "lucide-react";
import { useState } from "react";
import BottomSheet from "../ui/BottomSheet";

export default function TwoFactorSheet({ isOpen, onClose }) {
  const [isEnabled, setIsEnabled] = useState(false);
  const [step, setStep] = useState(1);

  const handleEnable = () => {
    setStep(2);
  };

  const handleVerify = () => {
    setIsEnabled(true);
    setStep(3);
  };

  return (
    <BottomSheet
      isOpen={isOpen}
      onClose={onClose}
      title="Two-Factor Authentication"
    >
      <div className="space-y-4">
        {step === 1 && (
          <>
            <div className="bg-linear-to-br from-purple-50 to-lavender-50 dark:from-purple-900/20 dark:to-lavender-900/20 rounded-[16px] p-6 text-center">
              <div className="w-16 h-16 bg-primary-purple rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                Secure Your Account
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Add an extra layer of security by enabling two-factor
                authentication. You'll need to enter a code from your phone each
                time you log in.
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-start gap-3 bg-gray-50 dark:bg-gray-700 rounded-[16px] p-4">
                <Check className="w-5 h-5 text-green-600 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white">
                    Enhanced Security
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Protect against unauthorized access
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 bg-gray-50 dark:bg-gray-700 rounded-[16px] p-4">
                <Check className="w-5 h-5 text-green-600 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white">
                    SMS Verification
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Receive codes via SMS to your Nigerian number
                  </p>
                </div>
              </div>
            </div>

            <motion.button
              whileTap={{ scale: 0.98 }}
              onClick={handleEnable}
              className="w-full bg-linear-to-r from-[#8942FE] to-[#7030E0] text-white rounded-[16px] py-4 font-semibold"
            >
              Enable 2FA
            </motion.button>
          </>
        )}

        {step === 2 && (
          <>
            <div className="bg-gray-50 dark:bg-gray-700 rounded-[16px] p-6 text-center">
              <Smartphone className="w-12 h-12 text-primary-purple mx-auto mb-4" />
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                Verify Your Phone
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                We've sent a 6-digit code to +234 803 456 7890
              </p>

              <div className="flex gap-2 justify-center mb-4">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <input
                    key={i}
                    type="text"
                    maxLength="1"
                    className="w-12 h-12 text-center text-xl font-bold bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 rounded-lg focus:border-primary-purple outline-none"
                  />
                ))}
              </div>

              <button className="text-sm text-primary-purple font-semibold">
                Resend Code
              </button>
            </div>

            <motion.button
              whileTap={{ scale: 0.98 }}
              onClick={handleVerify}
              className="w-full bg-linear-to-r from-[#8942FE] to-[#7030E0] text-white rounded-[16px] py-4 font-semibold"
            >
              Verify & Enable
            </motion.button>
          </>
        )}

        {step === 3 && (
          <>
            <div className="bg-green-50 dark:bg-green-900/20 rounded-[16px] p-6 text-center">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Check className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                2FA Enabled Successfully!
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Your account is now protected with two-factor authentication
              </p>
            </div>

            <motion.button
              whileTap={{ scale: 0.98 }}
              onClick={onClose}
              className="w-full bg-linear-to-r from-[#8942FE] to-[#7030E0] text-white rounded-[16px] py-4 font-semibold"
            >
              Done
            </motion.button>
          </>
        )}
      </div>
    </BottomSheet>
  );
}
