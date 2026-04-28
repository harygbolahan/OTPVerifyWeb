import { motion } from "framer-motion";
import { TrendingUp } from "lucide-react";
import { formatNaira } from "../../lib/utils";

export default function CountryCard({
  country,
  flag,
  price,
  available,
  successRate,
  onClick,
}) {
  return (
    <motion.button
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      className="w-full bg-white dark:bg-gray-800 rounded-[18px] p-4 shadow-md hover:shadow-lg transition-all border border-gray-100 dark:border-gray-700 text-left"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-4xl">{flag}</span>
          <div>
            <h4 className="font-semibold text-gray-900 dark:text-white text-base">
              {country}
            </h4>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-sm text-gray-500 dark:text-gray-400">
                {available} available
              </span>
              {successRate >= 90 && (
                <div className="flex items-center gap-1 text-xs text-green-600 dark:text-green-400">
                  <TrendingUp className="w-3 h-3" />
                  <span>{successRate}%</span>
                </div>
              )}
            </div>
          </div>
        </div>
        <div className="text-right">
          <span className="text-xl font-bold text-primary-purple">
            {formatNaira(price, false)}
          </span>
        </div>
      </div>
    </motion.button>
  );
}
