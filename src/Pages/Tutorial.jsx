import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  PlayCircle,
  Wallet,
  ShoppingBag,
  TrendingUp,
  ExternalLink,
  Loader2,
} from "lucide-react";
import AppHeader from "../components/ui/AppHeader";
import { useUser } from "../contexts/UserContext";

export default function Tutorial() {
  const { fetchTutorials, loading } = useUser();
  const [tutorials, setTutorials] = useState([]);

  useEffect(() => {
    loadTutorials();
  }, []);

  const loadTutorials = async () => {
    const result = await fetchTutorials();
    if (result.success) {
      setTutorials(result.data);
    }
  };

  const getTutorialIcon = (title) => {
    const lowerTitle = title.toLowerCase();
    if (lowerTitle.includes("wallet") || lowerTitle.includes("fund")) {
      return Wallet;
    }
    if (lowerTitle.includes("number") || lowerTitle.includes("buy")) {
      return ShoppingBag;
    }
    if (lowerTitle.includes("boost") || lowerTitle.includes("account")) {
      return TrendingUp;
    }
    return PlayCircle;
  };

  const getIconColor = (index) => {
    const colors = [
      "from-blue-500 to-cyan-500",
      "from-purple-500 to-pink-500",
      "from-orange-500 to-yellow-500",
    ];
    return colors[index % colors.length];
  };

  const handleWatchTutorial = (link) => {
    window.open(link);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-24 md:pb-8">
      <AppHeader
        title="Tutorial"
        // subtitle="Your Gateway to Digital Value."
      />

      <div className="max-w-2xl mx-auto px-4 py-6 space-y-6">
        {/* Loading State */}
        {loading && tutorials.length === 0 && (
          <div className="flex items-center justify-center py-16">
            <Loader2 className="w-8 h-8 text-primary-purple animate-spin" />
          </div>
        )}

        {/* Tutorials List */}
        {!loading && tutorials.length === 0 ? (
          <div className="text-center py-16 bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700">
            <div className="w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
              <PlayCircle className="w-8 h-8 text-gray-400" />
            </div>
            <p className="text-gray-500 dark:text-gray-400 font-medium">
              No tutorials available
            </p>
            <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">
              Check back later for helpful guides
            </p>
          </div>
        ) : (
          tutorials.map((tutorial, index) => {
            const IconComponent = getTutorialIcon(tutorial.title);
            const iconColor = getIconColor(index);

            return (
              <motion.div
                key={tutorial.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-700"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${iconColor} flex items-center justify-center shrink-0`}
                  >
                    <IconComponent className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">
                      {tutorial.title}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {tutorial.description}
                    </p>
                  </div>
                </div>

                <motion.button
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleWatchTutorial(tutorial.link)}
                  className="w-full bg-primary-purple hover:bg-[#7030E0] text-white font-semibold py-3 px-4 rounded-xl transition-colors flex items-center justify-center gap-2 shadow-sm"
                >
                  <PlayCircle className="w-5 h-5" />
                  Watch Tutorial
                  <ExternalLink className="w-4 h-4 ml-auto" />
                </motion.button>

                {tutorial.tip && (
                  <div className="mt-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg p-3">
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      <span className="font-semibold">Tip:</span> {tutorial.tip}
                    </p>
                  </div>
                )}
              </motion.div>
            );
          })
        )}
      </div>
    </div>
  );
}
