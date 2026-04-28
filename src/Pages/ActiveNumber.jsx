import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { RefreshCw, X, Check, Clock } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import AppHeader from "../components/ui/AppHeader";
import OTPCard from "../components/ui/OTPCard";

export default function ActiveNumber() {
  const navigate = useNavigate();
  const location = useLocation();
  const { platform, country } = location.state || {};

  const [otp, setOtp] = useState("");
  const [timeLeft, setTimeLeft] = useState(1200); // 20 minutes in seconds
  const [status, setStatus] = useState("waiting"); // waiting, received, completed

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 0) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    // Simulate OTP arrival after 5 seconds
    const otpTimer = setTimeout(() => {
      setOtp("123456");
      setStatus("received");
    }, 5000);

    return () => {
      clearInterval(timer);
      clearTimeout(otpTimer);
    };
  }, []);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const handleRefresh = () => {
    setOtp("");
    setStatus("waiting");
    setTimeout(() => {
      setOtp("789012");
      setStatus("received");
    }, 3000);
  };

  const handleComplete = () => {
    setStatus("completed");
    setTimeout(() => {
      navigate("/orders");
    }, 1500);
  };

  const handleCancel = () => {
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <AppHeader title="Active Number" showNotifications={false} />

      <div className="max-w-2xl mx-auto px-6 py-6 space-y-6">
        {/* Status Banner */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className={`rounded-[18px] p-4 ${
            status === "completed"
              ? "bg-green-100 dark:bg-green-900/30"
              : status === "received"
                ? "bg-blue-100 dark:bg-blue-900/30"
                : "bg-yellow-100 dark:bg-yellow-900/30"
          }`}
        >
          <div className="flex items-center gap-3">
            {status === "completed" ? (
              <Check className="w-6 h-6 text-green-600 dark:text-green-400" />
            ) : status === "received" ? (
              <Check className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            ) : (
              <Clock className="w-6 h-6 text-yellow-600 dark:text-yellow-400 animate-pulse" />
            )}
            <div>
              <p className="font-semibold text-gray-900 dark:text-white">
                {status === "completed"
                  ? "Completed"
                  : status === "received"
                    ? "OTP Received"
                    : "Waiting for OTP"}
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {status === "completed"
                  ? "Number rental completed successfully"
                  : status === "received"
                    ? "Your verification code has arrived"
                    : "Please wait while we receive your code"}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Service Info */}
        <div className="bg-white dark:bg-gray-800 rounded-[18px] p-6 shadow-md border border-gray-100 dark:border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <span className="text-3xl">{platform?.icon}</span>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white">
                  {platform?.name}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {country?.flag} {country?.name}
                </p>
              </div>
            </div>
            <div className="text-right">
              <div className="flex items-center gap-2 text-primary-purple font-bold text-xl">
                <Clock className="w-5 h-5" />
                {formatTime(timeLeft)}
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                Time remaining
              </p>
            </div>
          </div>
        </div>

        {/* OTP Card */}
        <OTPCard otp={otp} phoneNumber="+1 234 567 8900" />

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-3">
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={handleRefresh}
            disabled={status === "completed"}
            className="flex items-center justify-center gap-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white font-semibold py-4 rounded-[14px] transition-colors hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <RefreshCw className="w-5 h-5" />
            Refresh
          </motion.button>

          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={handleCancel}
            disabled={status === "completed"}
            className="flex items-center justify-center gap-2 bg-white dark:bg-gray-800 border border-red-200 dark:border-red-700 text-red-600 dark:text-red-400 font-semibold py-4 rounded-[14px] transition-colors hover:bg-red-50 dark:hover:bg-red-900/20 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <X className="w-5 h-5" />
            Cancel
          </motion.button>
        </div>

        {otp && status !== "completed" && (
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleComplete}
            className="w-full bg-primary-purple hover:bg-[#7030E0] text-white font-semibold py-4 rounded-[14px] transition-colors shadow-lg shadow-purple-500/30"
          >
            Mark as Complete
          </motion.button>
        )}
      </div>
    </div>
  );
}
