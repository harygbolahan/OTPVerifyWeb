import { motion } from "framer-motion";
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
} from "lucide-react";
import AppHeader from "../components/ui/AppHeader";
import { useLiveChat } from "../contexts/LiveChatContext";
import { useSiteConfig } from "../contexts/SiteConfigContext";
import { useNavigate } from "react-router-dom";
import SEO from "../components/SEO";

export default function Support() {
  const { toggleChat } = useLiveChat();
  const { config } = useSiteConfig();
  const navigate = useNavigate();

  const supportOptions = [
    // {
    //   title: "Live Chat",
    //   description: "Chat with our support team in real-time",
    //   icon: <MessageCircle className="w-6 h-6" />,
    //   action: toggleChat,
    //   color: "bg-blue-500",
    //   lightColor: "bg-blue-50 dark:bg-blue-900/20",
    //   textColor: "text-blue-600 dark:text-blue-400"
    // },
    {
      title: "Telegram Support Bot",
      description: "Chat with our automated assistant & live agents",
      icon: <Send className="w-6 h-6" />,
      action: () => {
        const botUsername = (config?.tg_bot_username || "otpverifytestbot").replace("@", "");
        window.open(`https://t.me/${botUsername}`, "_blank");
      },
      color: "bg-purple-500",
      lightColor: "bg-purple-50 dark:bg-purple-900/20",
      textColor: "text-purple-600 dark:text-purple-400",
    },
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
    // {
    //   title: "Frequently Asked Questions",
    //   description: "Find quick answers to common questions",
    //   icon: <HelpCircle className="w-6 h-6" />,
    //   action: () => navigate("/faq"),
    //   color: "bg-purple-500",
    // },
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
      </div>
    </>
  );
}
