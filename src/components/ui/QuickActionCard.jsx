import { motion } from "framer-motion";

export default function QuickActionCard({
  icon,
  title,
  description,
  onClick,
  gradient = false,
}) {
  return (
    <motion.button
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      className={`w-full text-left rounded-[18px] p-5 shadow-md hover:shadow-lg transition-all ${
        gradient
          ? "bg-gradient-primary-br text-white"
          : "bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700"
      }`}
    >
      <div className="flex items-start gap-4">
        <div
          className={`w-12 h-12 rounded-[14px] flex items-center justify-center shrink-0 ${
            gradient
              ? "bg-white/20"
              : "bg-linear-to-br from-purple-100 to-lavender-100 dark:from-purple-900/30 dark:to-lavender-900/30"
          }`}
        >
          {icon}
        </div>
        <div className="flex-1 min-w-0">
          <h3
            className={`font-semibold text-base mb-1 ${
              gradient ? "text-white" : "text-gray-900 dark:text-white"
            }`}
          >
            {title}
          </h3>
          <p
            className={`text-sm ${
              gradient ? "text-white/80" : "text-gray-600 dark:text-gray-400"
            }`}
          >
            {description}
          </p>
        </div>
      </div>
    </motion.button>
  );
}
