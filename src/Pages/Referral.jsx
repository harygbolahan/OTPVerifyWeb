import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Users,
  Gift,
  Copy,
  Share2,
  CheckCircle2,
  Calendar,
  Sparkles,
} from "lucide-react";
import AppHeader from "../components/ui/AppHeader";
import { formatNaira } from "../lib/utils";
import { useUser } from "../contexts/UserContext";
import { useToast } from "../contexts/ToastContext";
import { useSiteConfig } from "../contexts/SiteConfigContext";

// Animated SVG Components
const FloatingCoins = () => (
  <svg
    className="absolute top-0 right-0 w-32 h-32 opacity-20"
    viewBox="0 0 200 200"
  >
    <motion.circle
      cx="50"
      cy="50"
      r="20"
      fill="#FED728"
      animate={{
        y: [0, -20, 0],
        x: [0, 10, 0],
      }}
      transition={{
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
    <motion.circle
      cx="120"
      cy="80"
      r="15"
      fill="#FED728"
      animate={{
        y: [0, -15, 0],
        x: [0, -10, 0],
      }}
      transition={{
        duration: 2.5,
        repeat: Infinity,
        ease: "easeInOut",
        delay: 0.5,
      }}
    />
    <motion.circle
      cx="80"
      cy="120"
      r="18"
      fill="#FED728"
      animate={{
        y: [0, -18, 0],
        x: [0, 5, 0],
      }}
      transition={{
        duration: 2.8,
        repeat: Infinity,
        ease: "easeInOut",
        delay: 1,
      }}
    />
  </svg>
);

const GiftAnimation = () => (
  <svg className="w-24 h-24 mx-auto mb-4" viewBox="0 0 100 100">
    <motion.g
      animate={{
        y: [0, -5, 0],
      }}
      transition={{
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      {/* Gift Box */}
      <motion.rect
        x="25"
        y="45"
        width="50"
        height="40"
        fill="#8942FE"
        rx="4"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.2, type: "spring" }}
      />
      {/* Ribbon Vertical */}
      <motion.rect
        x="47"
        y="45"
        width="6"
        height="40"
        fill="#FED728"
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ delay: 0.4 }}
      />
      {/* Ribbon Horizontal */}
      <motion.rect
        x="25"
        y="62"
        width="50"
        height="6"
        fill="#FED728"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 0.5 }}
      />
      {/* Bow */}
      <motion.circle
        cx="50"
        cy="42"
        r="8"
        fill="#FED728"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.6, type: "spring" }}
      />
      <motion.ellipse
        cx="38"
        cy="38"
        rx="8"
        ry="6"
        fill="#FED728"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.7, type: "spring" }}
      />
      <motion.ellipse
        cx="62"
        cy="38"
        rx="8"
        ry="6"
        fill="#FED728"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.7, type: "spring" }}
      />
    </motion.g>
    {/* Sparkles */}
    <motion.circle
      cx="20"
      cy="30"
      r="2"
      fill="#FED728"
      animate={{
        scale: [0, 1, 0],
        opacity: [0, 1, 0],
      }}
      transition={{
        duration: 2,
        repeat: Infinity,
        delay: 0.5,
      }}
    />
    <motion.circle
      cx="80"
      cy="35"
      r="2"
      fill="#FED728"
      animate={{
        scale: [0, 1, 0],
        opacity: [0, 1, 0],
      }}
      transition={{
        duration: 2,
        repeat: Infinity,
        delay: 1,
      }}
    />
    <motion.circle
      cx="15"
      cy="60"
      r="2"
      fill="#FED728"
      animate={{
        scale: [0, 1, 0],
        opacity: [0, 1, 0],
      }}
      transition={{
        duration: 2,
        repeat: Infinity,
        delay: 1.5,
      }}
    />
  </svg>
);

export default function Referral() {
  const { referrals, fetchReferrals, loading } = useUser();
  const toast = useToast();
  const { config } = useSiteConfig();
  const [activeTab, setActiveTab] = useState("details");
  const [copied, setCopied] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch referrals on mount
  useEffect(() => {
    const loadReferrals = async () => {
      console.log("Referral Page: Starting to load referrals...");
      setIsLoading(true);
      const result = await fetchReferrals();
      console.log("Referral Page: Fetch result:", result);
      console.log("Referral Page: Referrals state:", referrals);
      if (!result.success) {
        toast.error(result.error || "Failed to load referrals");
      }
      setIsLoading(false);
    };

    loadReferrals();
  }, []);

  // Watch for referrals changes
  useEffect(() => {
    console.log("Referral Page: Referrals updated:", referrals);
    if (referrals) {
      setIsLoading(false);
    }
  }, [referrals]);

  const referralData = {
    code: referrals?.refer_code || (isLoading ? "Loading..." : "N/A"),
    totalReferrals: referrals?.count || 0,
    totalEarnings:
      referrals?.users?.reduce((sum, user) => {
        return sum + (user.earned?.[0]?.earned || 0);
      }, 0) || 0,
    referralBonus: referrals?.ReferralReward
      ? referrals.ReferralRewardType === "percentage"
        ? `${referrals.ReferralReward}%`
        : formatNaira(parseFloat(referrals.ReferralReward))
      : "rewards",
    referralRewardType: referrals?.ReferralRewardType || "percentage",
  };

  console.log("Referral Page: referralData:", referralData);
  console.log("Referral Page: referrals from context:", referrals);
  console.log("Referral Page: isLoading:", isLoading);

  const referralList =
    referrals?.users?.map((user) => ({
      id: user.id,
      name: user.full_name,
      date: user.created_at,
      status: user.earned?.[0] ? "active" : "pending",
      earnings: user.earned?.[0]?.earned || 0,
    })) || [];

  const handleCopyCode = () => {
    if (isLoading || !referrals?.refer_code) {
      toast.warning("Please wait for referral code to load");
      return;
    }
    navigator.clipboard.writeText(referralData.code);
    setCopied(true);
    toast.success("Referral code copied!");
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = async () => {
    if (isLoading || !referrals?.refer_code) {
      toast.warning("Please wait for referral code to load");
      return;
    }

    const shareData = {
      title: `Join ${config.siteName}`,
      text: `Use my referral code ${referralData.code} to get started with ${config.siteName} and earn rewards!`,
      url: `https://otpverify.com.ng/signup?ref=${referralData.code}`,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        console.log("Share cancelled");
      }
    } else {
      handleCopyCode();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-24 md:pb-8">
      <AppHeader title="Referral Program" />

      <div className="max-w-7xl mx-auto px-6 py-6 space-y-6">
        {/* Tabs */}
        <div className="bg-white dark:bg-gray-800 rounded-[18px] p-2 shadow-md border border-gray-100 dark:border-gray-700">
          <div className="grid grid-cols-2 gap-2">
            <motion.button
              whileTap={{ scale: 0.98 }}
              onClick={() => setActiveTab("details")}
              className={`py-3 rounded-[14px] font-semibold transition-all ${
                activeTab === "details"
                  ? "bg-linear-to-r from-[#8942FE] to-[#7030E0] text-white shadow-lg"
                  : "text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700"
              }`}
            >
              Referral Details
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.98 }}
              onClick={() => setActiveTab("list")}
              className={`py-3 rounded-[14px] font-semibold transition-all ${
                activeTab === "list"
                  ? "bg-linear-to-r from-[#8942FE] to-[#7030E0] text-white shadow-lg"
                  : "text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700"
              }`}
            >
              My Referrals
            </motion.button>
          </div>
        </div>

        {/* Referral Details Tab */}
        <AnimatePresence mode="wait">
          {activeTab === "details" && (
            <motion.div
              key="details"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              {/* Hero Card with Animation */}
              <div className="relative overflow-hidden bg-linear-to-br from-[#8942FE] to-[#7030E0] rounded-[24px] p-8 shadow-xl text-white">
                <FloatingCoins />

                <div className="relative z-10">
                  {/* <GiftAnimation /> */}

                  <div className="text-center mb-6">
                    <h3 className="text-2xl font-bold mb-2">Earn Together!</h3>
                    <p className="text-white/80 text-sm">
                      Share your code and earn {referralData.referralBonus} per
                      referral
                    </p>
                  </div>

                  <motion.div
                    className="bg-white/20 backdrop-blur-sm rounded-[16px] p-5 mb-4"
                    whileHover={{ scale: isLoading ? 1 : 1.02 }}
                  >
                    <p className="text-xs text-white/70 mb-2 text-center">
                      Your Referral Code
                    </p>
                    {isLoading ? (
                      <div className="flex justify-center items-center h-12">
                        <motion.div
                          className="w-8 h-8 border-4 border-white/30 border-t-white rounded-full"
                          animate={{ rotate: 360 }}
                          transition={{
                            duration: 1,
                            repeat: Infinity,
                            ease: "linear",
                          }}
                        />
                      </div>
                    ) : (
                      <p className="text-3xl font-bold text-center tracking-widest">
                        {referralData.code}
                      </p>
                    )}
                  </motion.div>

                  <div className="grid grid-cols-2 gap-3">
                    <motion.button
                      whileTap={{ scale: isLoading ? 1 : 0.95 }}
                      onClick={handleCopyCode}
                      disabled={isLoading}
                      className="bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-[14px] py-3 font-semibold flex items-center justify-center gap-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <AnimatePresence mode="wait">
                        {copied ? (
                          <motion.div
                            key="copied"
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            exit={{ scale: 0 }}
                            className="flex items-center gap-2"
                          >
                            <CheckCircle2 className="w-5 h-5" />
                            Copied!
                          </motion.div>
                        ) : (
                          <motion.div
                            key="copy"
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            exit={{ scale: 0 }}
                            className="flex items-center gap-2"
                          >
                            <Copy className="w-5 h-5" />
                            Copy
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.button>
                    <motion.button
                      whileTap={{ scale: isLoading ? 1 : 0.95 }}
                      onClick={handleShare}
                      disabled={isLoading}
                      className="bg-[#FED728] hover:bg-[#FED728]/90 text-gray-900 rounded-[14px] py-3 font-semibold flex items-center justify-center gap-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <Share2 className="w-5 h-5" />
                      Share
                    </motion.button>
                  </div>
                </div>
              </div>

              {/* How It Works - Simplified */}
              <div className="bg-white dark:bg-gray-800 rounded-[24px] p-6 shadow-md border border-gray-100 dark:border-gray-700">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6 text-center">
                  How It Works
                </h3>
                <div className="space-y-5">
                  {[
                    {
                      step: 1,
                      title: "Share Your Code",
                      desc: "Send your referral code to friends",
                    },
                    {
                      step: 2,
                      title: "They Fund Wallet",
                      desc: "They register and fund wallet for first time",
                    },
                    {
                      step: 3,
                      title: "You Earn Rewards",
                      desc:
                        referralData.referralRewardType === "percentage"
                          ? `You get ${referralData.referralBonus} of their funding amount`
                          : `You get ${referralData.referralBonus} when they fund wallet`,
                    },
                  ].map((item, index) => (
                    <motion.div
                      key={item.step}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-center gap-4"
                    >
                      <motion.div
                        className="w-12 h-12 bg-linear-to-br from-[#8942FE] to-[#7030E0] rounded-full flex items-center justify-center shrink-0 shadow-lg"
                        whileHover={{ scale: 1.1, rotate: 360 }}
                        transition={{ duration: 0.5 }}
                      >
                        <span className="text-white font-bold text-lg">
                          {item.step}
                        </span>
                      </motion.div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-900 dark:text-white">
                          {item.title}
                        </h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {item.desc}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* My Referrals Tab */}
          {activeTab === "list" && (
            <motion.div
              key="list"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-4"
            >
              {referralList.length > 0 ? (
                referralList.map((referral, index) => (
                  <motion.div
                    key={referral.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.02, y: -2 }}
                    className="bg-white dark:bg-gray-800 rounded-[18px] p-5 shadow-md border border-gray-100 dark:border-gray-700"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <motion.div
                          className="w-12 h-12 bg-linear-to-br from-[#8942FE] to-[#7030E0] rounded-full flex items-center justify-center shadow-lg"
                          whileHover={{ rotate: 360 }}
                          transition={{ duration: 0.5 }}
                        >
                          <Users className="w-6 h-6 text-white" />
                        </motion.div>
                        <div>
                          <h4 className="font-semibold text-gray-900 dark:text-white">
                            {referral.name}
                          </h4>
                          <div className="flex items-center gap-2 mt-1">
                            <Calendar className="w-3 h-3 text-gray-400" />
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              {new Date(referral.date).toLocaleDateString(
                                "en-US",
                                {
                                  month: "short",
                                  day: "numeric",
                                  year: "numeric",
                                },
                              )}
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <motion.span
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{
                            delay: index * 0.1 + 0.2,
                            type: "spring",
                          }}
                          className={`inline-block text-xs px-3 py-1 rounded-full font-medium mb-2 ${
                            referral.status === "active"
                              ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                              : "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400"
                          }`}
                        >
                          {referral.status}
                        </motion.span>
                        <p className="text-lg font-bold text-gray-900 dark:text-white">
                          {referral.earnings > 0
                            ? formatNaira(referral.earnings)
                            : "Pending"}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-white dark:bg-gray-800 rounded-[24px] p-12 shadow-md border border-gray-100 dark:border-gray-700 text-center"
                >
                  <motion.div
                    animate={{
                      y: [0, -10, 0],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    <Users className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
                  </motion.div>
                  <p className="text-gray-600 dark:text-gray-400 mb-2 font-semibold">
                    No referrals yet
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-500">
                    Start sharing your referral code to earn rewards
                  </p>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
