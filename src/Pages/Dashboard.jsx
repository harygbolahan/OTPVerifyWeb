import { useState, useEffect, useMemo } from "react";
import {
  Phone,
  ShoppingBag,
  TrendingUp,
  Zap,
  MessageCircle,
  Send,
  Mail,
  Clock,
  CheckCircle2,
  Activity,
  Globe,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import AppHeader from "../components/ui/AppHeader";
import WalletCard from "../components/ui/WalletCard";
import QuickActionCard from "../components/ui/QuickActionCard";
import SEO from "../components/SEO";
import { useNavigate } from "react-router-dom";
import { useUser } from "../contexts/UserContext";
import { useAuth } from "../contexts/AuthContext";
import { useToast } from "../contexts/ToastContext";
import { useOrders } from "../contexts/OrderContext";

export default function Dashboard() {
  const navigate = useNavigate();
  const { profile, fetchProfile, notifications, fetchNotifications } =
    useUser();
  const { user } = useAuth();
  const toast = useToast();
  const { orders, fetchOrders } = useOrders();
  const [showNotificationModal, setShowNotificationModal] = useState(false);
  const [activeNotification, setActiveNotification] = useState(null);

  // Check if user is admin - use auth user which has role from login
  const isAdmin = user?.role === "admin" || user?.role === "super_admin" || user?.role === "assist";

  // Calculate stats from orders
  const stats = useMemo(() => {
    const completedOrders = orders.filter(
      (o) => o.status === "completed",
    ).length;
    const activeOrders = orders.filter(
      (o) => o.status === "pending_sms" || o.status === "active",
    ).length;

    return {
      totalOrders: completedOrders, // Only count completed orders
      activeOrders,
    };
  }, [orders]);

  // Get recent activities (last 5 orders)
  const recentActivations = useMemo(() => {
    const getServiceIcon = (serviceName) => {
      const iconMap = {
        Whatsapp: MessageCircle,
        WhatsApp: MessageCircle,
        Telegram: Send,
        Facebook: MessageCircle,
        Gmail: Mail,
        Instagram: Globe,
        WeChat: MessageCircle,
        ADList24: Globe,
      };
      return iconMap[serviceName] || Globe;
    };

    const getTimeAgo = (orderId) => {
      // Simple time estimation based on order position
      const index = orders.findIndex((o) => o.number_order_id === orderId);
      if (index === 0) return "Just now";
      if (index === 1) return "5 mins ago";
      if (index === 2) return "15 mins ago";
      if (index === 3) return "1 hour ago";
      return "2 hours ago";
    };

    return orders.slice(0, 3).map((order) => ({
      service: order.service_name,
      number: order.number || "Waiting...",
      status:
        order.status === "completed"
          ? "completed"
          : order.status === "pending_sms"
            ? "active"
            : "cancelled",
      time: getTimeAgo(order.number_order_id),
      icon: getServiceIcon(order.service_name),
      orderId: order.number_order_id,
    }));
  }, [orders]);

  const handleAvatarClick = () => {
    if (isAdmin) {
      navigate("/controller/dashboard");
    } else {
      navigate("/profile");
    }
  };

  useEffect(() => {
    // Fetch user profile and orders on mount
    const loadData = async () => {
      const result = await fetchProfile();
      if (!result.success) {
        toast.error(result.error || "Failed to load profile");
      }
      await fetchOrders();
    };

    loadData();
  }, []);

  useEffect(() => {
    const loadNotifications = async () => {
      const res = await fetchNotifications();
      if (res?.success) {
        const dismissedIds = JSON.parse(
          localStorage.getItem("dismissed_notifications") || "[]",
        );
        const next = (res.data || []).find((n) => !dismissedIds.includes(n.id));
        if (next) {
          setActiveNotification(next);
          setShowNotificationModal(true);
        }
      }
    };
    loadNotifications();
  }, []);

  const undismissedCount = (() => {
    const dismissedIds = JSON.parse(
      localStorage.getItem("dismissed_notifications") || "[]",
    );
    return (notifications || []).filter((n) => !dismissedIds.includes(n.id))
      .length;
  })();

  const dismissNotification = (id) => {
    const dismissedIds = JSON.parse(
      localStorage.getItem("dismissed_notifications") || "[]",
    );
    if (!dismissedIds.includes(id)) {
      dismissedIds.push(id);
      localStorage.setItem(
        "dismissed_notifications",
        JSON.stringify(dismissedIds),
      );
    }
    setShowNotificationModal(false);
    setActiveNotification(null);
  };

  const openNotificationLink = (url) => {
    if (!url) return;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <>
      <SEO title="Dashboard" />
      <div className="flex flex-col min-h-screen bg-gray-50 dark:bg-gray-900">
        <AppHeader
          showAvatar={true}
          onAvatarClick={handleAvatarClick}
          notificationCount={undismissedCount}
        />

        <motion.div
          className="flex-1 max-w-7xl w-full mx-auto px-6 py-6 space-y-6 pb-32 md:pb-32"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Wallet Card */}
          <motion.div variants={itemVariants}>
            <WalletCard
              balance={profile?.balance ? parseFloat(profile.balance) : 0}
              onFundWallet={() => navigate("/wallet")}
            />
          </motion.div>

          {/* Quick Actions */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
            variants={itemVariants}
          >
            <QuickActionCard
              icon={<Phone className="w-6 h-6 text-white" />}
              title="Buy Number"
              description="Get a virtual number instantly"
              onClick={() => navigate("/buy")}
              gradient
            />
            <QuickActionCard
              icon={<ShoppingBag className="w-6 h-6 text-primary-purple" />}
              title="My Orders"
              description="View your active numbers"
              onClick={() => navigate("/orders")}
            />
          </motion.div>

          {/* Stats */}
          <motion.div
            className="grid grid-cols-2 md:grid-cols-2 gap-4"
            variants={itemVariants}
          >
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="bg-white dark:bg-gray-800 rounded-[18px] p-5 shadow-md border border-gray-100 dark:border-gray-700 cursor-pointer"
              onClick={() => navigate("/orders")}
            >
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="w-5 h-5 text-green-500" />
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  Completed Orders
                </span>
              </div>
              <span className="text-3xl font-bold text-gray-900 dark:text-white">
                {stats.totalOrders}
              </span>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="bg-white dark:bg-gray-800 rounded-[18px] p-5 shadow-md border border-gray-100 dark:border-gray-700"
              onClick={() => navigate("/orders")}
            >
              <div className="flex items-center gap-2 mb-2">
                <Activity className="w-5 h-5 text-[#FED728]" />
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  Active Orders
                </span>
              </div>
              <span className="text-3xl font-bold text-gray-900 dark:text-white">
                {stats.activeOrders}
              </span>
            </motion.div>
          </motion.div>

          {/* Recent Activity */}
          <motion.div variants={itemVariants}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white">
                Recent Activations
              </h2>
              <button
                onClick={() => navigate("/orders")}
                className="text-sm text-primary-purple hover:text-secondary-purple font-medium transition-colors"
              >
                View All
              </button>
            </div>
            <div className="space-y-3">
              {recentActivations.length > 0 ? (
                recentActivations.map((item, index) => {
                  const IconComponent = item.icon;
                  return (
                    <motion.div
                      key={index}
                      whileHover={{ scale: 1.01 }}
                      className="bg-white dark:bg-gray-800 rounded-[18px] p-4 shadow-md border border-gray-100 dark:border-gray-700 cursor-pointer"
                      onClick={() => navigate("/orders")}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center">
                            <IconComponent className="w-5 h-5 text-primary-purple" />
                          </div>
                          <div>
                            <h4 className="font-semibold text-gray-900 dark:text-white">
                              {item.service}
                            </h4>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              {item.number}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="flex items-center gap-1 mb-1">
                            {item.status === "completed" ? (
                              <CheckCircle2 className="w-4 h-4 text-green-500" />
                            ) : (
                              <Clock className="w-4 h-4 text-yellow-500" />
                            )}
                            <span
                              className={`text-xs px-2 py-1 rounded-full font-medium ${
                                item.status === "completed"
                                  ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                                  : "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400"
                              }`}
                            >
                              {item.status}
                            </span>
                          </div>
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            {item.time}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  );
                })
              ) : (
                <div className="bg-white dark:bg-gray-800 rounded-[18px] p-8 shadow-md border border-gray-100 dark:border-gray-700 text-center">
                  <Activity className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                  <p className="text-gray-600 dark:text-gray-400">
                    No recent activity
                  </p>
                  <button
                    onClick={() => navigate("/buy")}
                    className="mt-4 text-sm text-primary-purple hover:text-secondary-purple font-medium transition-colors"
                  >
                    Buy your first number
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>

        <AnimatePresence>
          {showNotificationModal && activeNotification && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.5 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black z-40"
                onClick={() => dismissNotification(activeNotification.id)}
              />
              <motion.div
                initial={{ scale: 0.95, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.95, opacity: 0, y: 20 }}
                className="fixed inset-0 z-50 flex items-center justify-center p-4"
              >
                <div className="w-full max-w-md bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700 overflow-hidden">
                  <div className="px-6 py-5 border-b border-gray-100 dark:border-gray-700 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary-purple/10 flex items-center justify-center">
                        <span className="text-primary-purple font-bold">ℹ</span>
                      </div>
                      <h3 className="text-lg font-bold text-gray-900 dark:text-white truncate">
                        {activeNotification.title || "Notification"}
                      </h3>
                    </div>
                    <button
                      onClick={() => dismissNotification(activeNotification.id)}
                      className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl transition-colors"
                      aria-label="Close"
                    >
                      <span className="text-gray-500 text-xl leading-none">
                        &times;
                      </span>
                    </button>
                  </div>
                  <div className="px-6 py-5 space-y-4">
                    <p className="text-gray-700 dark:text-gray-300">
                      {activeNotification.content}
                    </p>
                    {activeNotification.created_at && (
                      <p className="text-xs text-gray-500">
                        {new Date(
                          activeNotification.created_at,
                        ).toLocaleString()}
                      </p>
                    )}
                  </div>
                  <div className="px-6 py-4 border-t border-gray-100 dark:border-gray-700 flex items-center justify-end gap-3">
                    <button
                      onClick={() => dismissNotification(activeNotification.id)}
                      className="px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                    >
                      Dismiss
                    </button>
                    {activeNotification.button_name &&
                      activeNotification.button_url && (
                        <button
                          onClick={() =>
                            openNotificationLink(activeNotification.button_url)
                          }
                          className="px-4 py-2 rounded-xl bg-primary-purple text-white hover:opacity-90 transition-opacity"
                        >
                          {activeNotification.button_name}
                        </button>
                      )}
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
