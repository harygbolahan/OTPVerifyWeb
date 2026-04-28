import { motion } from "framer-motion";
import { formatNaira } from "../../lib/utils";

export default function ServiceCard({
  icon,
  name,
  price,
  available,
  successRate,
  onClick,
}) {
  return (
    <motion.button
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      className="w-full bg-white dark:bg-gray-800 rounded-[18px] p-4 shadow-md hover:shadow-lg transition-all border border-gray-100 dark:border-gray-700 text-center"
    >
      <div className="flex flex-col items-center gap-3">
        <div className="w-12 h-12 bg-linear-to-br from-purple-100 to-lavender-100 dark:from-purple-900/30 dark:to-lavender-900/30 rounded-[14px] flex items-center justify-center shrink-0">
          {icon}
        </div>

        <div className="w-full">
          <h4 className="font-semibold text-gray-900 dark:text-white text-base mb-2">
            {name}
          </h4>
          {price && (
            <span className="block text-lg font-bold text-primary-purple mb-1">
              {formatNaira(price, false)}
            </span>
          )}
          {available !== undefined && (
            <span className="block text-xs text-gray-500 dark:text-gray-400 mb-1">
              {available} available
            </span>
          )}
          {successRate && (
            <span className="inline-block text-xs bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 px-2 py-1 rounded-full">
              {successRate}% success
            </span>
          )}
        </div>
      </div>
    </motion.button>
  );
}
