import { motion } from "framer-motion";
import { useState } from "react";
import {
  Headphones,
  MessageCircle,
  Mail,
  Phone,
  HelpCircle,
  ChevronRight,
  ExternalLink,
  MessageSquare,
  Send,
  RefreshCw,
} from "lucide-react";
import AppHeader from "../components/ui/AppHeader";
import BottomSheet from "../components/ui/BottomSheet";
import { useLiveChat } from "../contexts/LiveChatContext";
import { useSiteConfig } from "../contexts/SiteConfigContext";
import { useUser } from "../contexts/UserContext";
import { useToast } from "../contexts/ToastContext";
import { useNavigate } from "react-router-dom";
import SEO from "../components/SEO";

export default function Support() {
  const { toggleChat } = useLiveChat();
  const { config } = useSiteConfig();
  const navigate = useNavigate();
  const toast = useToast();
  const {
    generateTelegramLinkToken,
    getTelegramStatus,
    unlinkTelegram,
  } = useUser();

  // Telegram Link States
  const [isTelegramOpen, setIsTelegramOpen] = useState(false);
  const [telegramStatus, setTelegramStatus] = useState({
    linked: false,
    telegram_chat_id: null,
    telegram_linked_at: null,
  });
  const [telegramLinkData, setTelegramLinkData] = useState(null);
  const [isTelegramLoading, setIsTelegramLoading] = useState(false);

  const fetchTelegramStatusData = async () => {
    setIsTelegramLoading(true);
    const res = await getTelegramStatus();
    setIsTelegramLoading(false);
    if (res?.success) {
      setTelegramStatus(res.data);
    }
  };

  const handleOpenTelegramSheet = () => {
    setIsTelegramOpen(true);
    fetchTelegramStatusData();
  };

  const handleGenerateLink = async () => {
    setIsTelegramLoading(true);
    const res = await generateTelegramLinkToken();
    setIsTelegramLoading(false);
    if (res?.success) {
      setTelegramLinkData(res.data);
    } else {
      toast.error(res?.error || "Failed to generate link");
    }
  };

  const handleUnlinkTelegram = async () => {
    setIsTelegramLoading(true);
    const res = await unlinkTelegram();
    setIsTelegramLoading(false);
    if (res?.success) {
      toast.success("Telegram unlinked successfully");
      setTelegramStatus({ linked: false, telegram_chat_id: null, telegram_linked_at: null });
      setTelegramLinkData(null);
    } else {
      toast.error(res?.error || "Failed to unlink");
    }
  };

  const botUsername = (config?.tg_bot_username || "otpverifytestbot").replace("@", "");

  const supportOptions = [
    // {
    //   title: "Telegram Support Bot",
    //   description: "Chat with our automated assistant & live agents",
    //   icon: <Send className="w-6 h-6" />,
    //   action: handleOpenTelegramSheet,
    //   color: "bg-purple-500",
    //   lightColor: "bg-purple-50 dark:bg-purple-900/20",
    //   textColor: "text-purple-600 dark:text-purple-400",
    // },
    {
      title: "Telegram DM",
      description: "Get help via Telegram DM",
      icon: <MessageCircle className="w-6 h-6" />,
      action: () => config.whatsapp && window.open(config.whatsapp, "_blank"),
      color: "bg-green-500",
      lightColor: "bg-green-50 dark:bg-green-900/20",
      textColor: "text-green-600 dark:text-green-400",
      hide: !config.whatsapp,
    },
    {
      title: "Telegram Channel",
      description: "Join our community for updates",
      icon: <ExternalLink className="w-6 h-6" />,
      action: () => config.telegram && window.open(config.telegram, "_blank"),
      color: "bg-sky-500",
      lightColor: "bg-sky-50 dark:bg-sky-900/20",
      textColor: "text-sky-600 dark:text-sky-400",
      hide: !config.telegram,
    },
    {
      title: "Email Us",
      description: "Send us an email for detailed inquiries",
      icon: <Mail className="w-6 h-6" />,
      action: () => window.open(`mailto:support@otpverify.com`),
      color: "bg-orange-500",
      lightColor: "bg-orange-50 dark:bg-orange-900/20",
      textColor: "text-orange-600 dark:text-orange-400",
    },
  ];

  return (
    <>
      <SEO title="Support - How can we help?" />
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-34 md:pb-18">
        <AppHeader title="Support" />

        <div className="max-w-4xl mx-auto px-6 py-8">
          {/* Hero Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-primary rounded-[32px] p-8 text-white mb-8 shadow-xl relative overflow-hidden"
          >
            <div className="relative z-10">
              <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-6 backdrop-blur-md">
                <Headphones className="w-8 h-8 text-white" />
              </div>
              <h1 className="text-3xl font-bold mb-3 tracking-tight">
                How can we help?
              </h1>
              <p className="text-white/80 max-w-sm leading-relaxed">
                Our team is available 24/7 to ensure your verification process
                is seamless and stress-free.
              </p>
            </div>

            {/* Decorative background elements */}
            <div className="absolute top-[-20%] right-[-10%] w-64 h-64 bg-white/10 rounded-full blur-3xl pointer-events-none"></div>
            <div className="absolute bottom-[-20%] left-[-10%] w-48 h-48 bg-white/5 rounded-full blur-2xl pointer-events-none"></div>
          </motion.div>

          {/* Support Options Grid */}
          <div className="grid gap-4">
            {supportOptions
              .filter((opt) => !opt.hide)
              .map((option, index) => (
                <motion.button
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={option.action}
                  className="w-full bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-[24px] p-5 flex items-center gap-4 shadow-sm hover:shadow-md hover:border-primary-purple/20 transition-all text-left group"
                >
                  <div
                    className={`w-14 h-14 ${option.lightColor} rounded-2xl flex items-center justify-center ${option.textColor} shrink-0 transition-transform group-hover:scale-110`}
                  >
                    {option.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-gray-900 dark:text-white mb-1">
                      {option.title}
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-1">
                      {option.description}
                    </p>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-gray-50 dark:bg-gray-700 flex items-center justify-center transition-colors group-hover:bg-primary-purple/10 group-hover:text-primary-purple">
                    <ChevronRight className="w-5 h-5" />
                  </div>
                </motion.button>
              ))}
          </div>

          {/* Footer Info */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-12 bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700 text-center"
          >
            <div className="flex items-center justify-center gap-2 mb-2">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
              <p className="text-sm font-semibold text-gray-900 dark:text-white">
                Support team is online
              </p>
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Typical response time:{" "}
              <span className="font-bold text-green-500 uppercase tracking-wider">
                Under 5 minutes
              </span>
            </p>
          </motion.div>
        </div>

        {/* Telegram Support Bot & Linking Bottom Sheet */}
        <BottomSheet
          isOpen={isTelegramOpen}
          onClose={() => {
            setIsTelegramOpen(false);
            setTelegramLinkData(null);
          }}
          title="Telegram Support Bot"
        >
          <div className="space-y-4">
            {telegramStatus.linked ? (
              // Linked State
              <div className="space-y-4">
                <div className="bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-800 rounded-[20px] p-6 text-center">
                  <Send className="w-16 h-16 text-green-600 dark:text-green-400 mx-auto mb-4" />
                  <h3 className="text-lg font-bold text-green-900 dark:text-green-100 mb-1">
                    Telegram Linked Successfully!
                  </h3>
                  <p className="text-sm text-green-700 dark:text-green-300">
                    You will now receive instant OTP codes and account updates directly via Telegram.
                  </p>
                </div>

                <div className="bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-[16px] p-4 space-y-2.5">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500 dark:text-gray-400">Telegram Chat ID</span>
                    <span className="font-semibold text-gray-900 dark:text-white">{telegramStatus.telegram_chat_id}</span>
                  </div>
                  {telegramStatus.telegram_linked_at && (
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500 dark:text-gray-400">Linked Date</span>
                      <span className="font-semibold text-gray-900 dark:text-white">
                        {new Date(telegramStatus.telegram_linked_at).toLocaleDateString()}
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex flex-col gap-2">
                  <motion.a
                    href={`https://t.me/${botUsername}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileTap={{ scale: 0.98 }}
                    className="w-full bg-purple-600 hover:bg-purple-700 text-white rounded-[16px] py-4 font-bold text-center flex items-center justify-center gap-2"
                  >
                    Open Bot in Telegram
                    <ExternalLink className="w-4 h-4" />
                  </motion.a>

                  <motion.button
                    whileTap={{ scale: 0.98 }}
                    onClick={handleUnlinkTelegram}
                    disabled={isTelegramLoading}
                    className="w-full bg-red-600 hover:bg-red-700 text-white rounded-[16px] py-4 font-bold shadow-lg shadow-red-200 dark:shadow-none flex items-center justify-center gap-2"
                  >
                    {isTelegramLoading ? "Processing..." : "Unlink Telegram Account"}
                  </motion.button>
                </div>
              </div>
            ) : (
              // Unlinked State
              <div className="space-y-4">
                <div className="bg-linear-to-br from-sky-50 to-indigo-50 dark:from-sky-950/20 dark:to-indigo-950/20 border border-sky-100 dark:border-indigo-900/30 rounded-[20px] p-6 text-center">
                  <Send className="w-16 h-16 text-sky-500 dark:text-sky-400 mx-auto mb-4" />
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                    Link with Telegram
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                    Get real-time OTP notifications & instant support directly inside Telegram. You don't have to stay on this website waiting for codes!
                  </p>
                </div>

                {!telegramLinkData ? (
                  <div className="space-y-4">
                    <motion.button
                      whileTap={{ scale: 0.98 }}
                      onClick={handleGenerateLink}
                      disabled={isTelegramLoading}
                      className="w-full bg-linear-to-r from-sky-500 to-indigo-600 text-white rounded-[16px] py-4 font-bold shadow-lg shadow-sky-200 dark:shadow-none flex items-center justify-center"
                    >
                      {isTelegramLoading ? "Generating token..." : "Connect Telegram"}
                    </motion.button>

                    <div className="text-center">
                      <a
                        href={`https://t.me/${botUsername}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-semibold text-purple-600 dark:text-purple-400 hover:underline inline-flex items-center gap-1"
                      >
                        Just want to chat with the bot without linking? Open Bot
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-[16px] p-4 space-y-3">
                      <p className="text-sm font-semibold text-gray-900 dark:text-white">Follow these steps:</p>
                      <ol className="text-xs space-y-2.5 text-gray-600 dark:text-gray-400 list-decimal pl-4">
                        <li>Click the button below to open our bot on Telegram.</li>
                        <li>Press <strong>Start</strong> inside the Telegram chat.</li>
                        <li>Wait a few seconds, then click <strong>Refresh Link Status</strong> below.</li>
                      </ol>
                    </div>

                    <div className="flex flex-col gap-2">
                      <motion.a
                        href={telegramLinkData.link_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileTap={{ scale: 0.98 }}
                        className="w-full bg-sky-500 hover:bg-sky-600 text-white rounded-[16px] py-4 font-bold text-center flex items-center justify-center gap-2"
                      >
                        Open Bot in Telegram
                        <ExternalLink className="w-4 h-4" />
                      </motion.a>

                      <motion.button
                        whileTap={{ scale: 0.98 }}
                        onClick={fetchTelegramStatusData}
                        disabled={isTelegramLoading}
                        className="w-full bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200 rounded-[16px] py-4 font-bold flex items-center justify-center gap-2"
                      >
                        <RefreshCw className={`w-4 h-4 ${isTelegramLoading ? "animate-spin" : ""}`} />
                        Refresh Link Status
                      </motion.button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </BottomSheet>
      </div>
    </>
  );
}
