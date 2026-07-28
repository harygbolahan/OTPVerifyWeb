import { useState, useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import {
  Clock,
  Copy,
  MessageCircle,
  CheckCircle2,
  XCircle,
  RefreshCw,
  ChevronRight,
  Globe,
  Calendar,
  Hash,
  Shield,
  Loader2,
} from "lucide-react";
import AppHeader from "../components/ui/AppHeader";
import BottomSheet from "../components/ui/BottomSheet";
import StatusBadge from "../components/ui/StatusBadge";
import { formatNaira } from "../lib/utils";
import { useOrders } from "../contexts/OrderContext";
import { useLocation } from "react-router-dom";

export default function Orders() {
  const { orders, fetchOrders, getNumberOTP, cancelOrder, loading } =
    useOrders();
  const location = useLocation();
  const [activeTab, setActiveTab] = useState("active");
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [copiedText, setCopiedText] = useState(null);
  const [refreshingOTP, setRefreshingOTP] = useState(null);
  const [currentTime, setCurrentTime] = useState(Date.now());
  const [orderCreationTimes, setOrderCreationTimes] = useState(() => {
    // Load from localStorage on mount
    const saved = localStorage.getItem("orderCreationTimes");
    return saved ? JSON.parse(saved) : {};
  });

  // Update current time every second to refresh countdown
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(Date.now());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Track new orders and store their creation time
  useEffect(() => {
    const safeOrders = Array.isArray(orders) ? orders : [];
    if (safeOrders.length > 0) {
      const now = Date.now();
      const updatedTimes = { ...orderCreationTimes };
      let hasNewOrders = false;

      safeOrders.forEach((order) => {
        // Only track pending_sms orders that we haven't seen before
        if (
          order.status === "pending_sms" &&
          !updatedTimes[order.number_order_id]
        ) {
          updatedTimes[order.number_order_id] = now;
          hasNewOrders = true;
        }
      });

      if (hasNewOrders) {
        setOrderCreationTimes(updatedTimes);
        localStorage.setItem(
          "orderCreationTimes",
          JSON.stringify(updatedTimes),
        );
      }

      // Clean up old entries (older than 24 hours)
      const oneDayAgo = now - 24 * 60 * 60 * 1000;
      const cleanedTimes = {};
      let needsCleaning = false;

      Object.keys(updatedTimes).forEach((orderId) => {
        if (updatedTimes[orderId] > oneDayAgo) {
          cleanedTimes[orderId] = updatedTimes[orderId];
        } else {
          needsCleaning = true;
        }
      });

      if (needsCleaning) {
        setOrderCreationTimes(cleanedTimes);
        localStorage.setItem(
          "orderCreationTimes",
          JSON.stringify(cleanedTimes),
        );
      }
    }
  }, [orders]);

  // Load orders on mount
  useEffect(() => {
    loadOrders();
  }, []);

  // Auto-open order details if navigated from purchase
  useEffect(() => {
    const safeOrders = Array.isArray(orders) ? orders : [];
    if (location.state?.openOrderId && safeOrders.length > 0) {
      const order = safeOrders.find(
        (o) =>
          o.number_order_id === location.state.openOrderId ||
          o.id === location.state.openOrderId,
      );
      if (order) {
        setSelectedOrder(order);
        // Set active tab based on order status
        if (order.status === "pending_sms" || order.status === "active") {
          setActiveTab("active");
        }
      }
      // Clear the state to prevent reopening on subsequent renders
      window.history.replaceState({}, document.title);
    }
  }, [location.state, orders]);

  const loadOrders = async () => {
    await fetchOrders();
  };

  // Group orders by status
  const ordersData = useMemo(() => {
    const safeOrders = Array.isArray(orders) ? orders : [];
    const all = [...safeOrders]; // All orders
    const active = [];
    const completed = [];
    const cancelled = [];

    safeOrders.forEach((order) => {
      if (order.status === "pending_sms" || order.status === "active") {
        active.push(order);
      } else if (order.status === "completed") {
        completed.push(order);
      } else if (order.status === "cancelled") {
        cancelled.push(order);
      }
    });

    return { all, active, completed, cancelled };
  }, [orders]);

  const tabs = [
    { id: "all", label: "All", count: ordersData.all.length },
    { id: "active", label: "Active", count: ordersData.active.length },
    { id: "completed", label: "Completed", count: ordersData.completed.length },
    { id: "cancelled", label: "Cancelled", count: ordersData.cancelled.length },
  ];

  const currentOrders = ordersData[activeTab];

  const copyToClipboard = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopiedText(id);
    setTimeout(() => setCopiedText(null), 2000);
  };

  const viewOrderDetails = (order) => {
    setSelectedOrder(order);
  };

  const handleRefreshOTP = async (number) => {
    setRefreshingOTP(number);
    const updatedOrder = await getNumberOTP(number);

    // Update the selected order with the new data if OTP was received
    if (updatedOrder && selectedOrder) {
      setSelectedOrder(updatedOrder);
    }

    setRefreshingOTP(null);
  };

  const handleCancelOrder = async (order) => {
    // Try to use server_id if available, otherwise extract from server_service string
    let serverId = order.server_id;

    if (!serverId) {
      // Fallback: Extract server ID from server_service string
      const serverIdMatch = order.server_service?.match(/server (\d+)/i);
      serverId = serverIdMatch ? serverIdMatch[1] : null;

      // If still no server ID and server_service contains "USA", assume server 1
      if (!serverId && order.server_service?.toLowerCase().includes("usa")) {
        serverId = 1;
      }

      // Last resort fallback
      if (!serverId) {
        serverId = 3;
      }
    }

    await cancelOrder(serverId, order.number_order_id);
    setSelectedOrder(null);
  };

  const getServiceIcon = (serviceName) => {
    // Map service names to icons
    const iconMap = {
      WhatsApp: MessageCircle,
      Telegram: MessageCircle,
      Facebook: Globe,
      Gmail: Globe,
      Instagram: Globe,
    };

    return iconMap[serviceName] || Globe;
  };

  const isOrderExpired = (order) => {
    if (!order.expire_at) return false;

    const expiryTime = new Date(order.expire_at);
    const currentTime = new Date();

    return currentTime >= expiryTime;
  };

  const canCancelOrder = (order) => {
    const creationTime = orderCreationTimes[order.number_order_id];

    if (!creationTime) {
      // If we don't have a creation time, don't allow cancellation
      // This prevents canceling orders that existed before we started tracking
      return false;
    }

    const now = Date.now();
    const minutesSinceCreation = (now - creationTime) / (1000 * 60);

    // Must wait at least 5 minutes before canceling
    return minutesSinceCreation >= 5;
  };

  const getTimeUntilCancelable = (order) => {
    const creationTime = orderCreationTimes[order.number_order_id];

    if (!creationTime) return 5; // Show 5 minutes if we don't have creation time

    const now = Date.now();
    const minutesSinceCreation = (now - creationTime) / (1000 * 60);
    const remainingMinutes = Math.max(0, 5 - minutesSinceCreation);

    return Math.ceil(remainingMinutes);
  };

  const shouldShowCancelButton = (order) => {
    // Don't show cancel if order already has OTP
    if (order.otp) return false;

    // Show cancel if order is expired
    if (isOrderExpired(order)) return true;

    // Show cancel if order is still pending_sms, not expired, and 5 minutes have passed
    if (order.status === "pending_sms" && canCancelOrder(order)) return true;

    return false;
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-24 md:pb-8">
      <AppHeader title="My Orders" />

      <div className="max-w-4xl mx-auto px-4 py-6">
        {/* Tabs */}
        <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
          {tabs.map((tab) => (
            <motion.button
              key={tab.id}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-xl font-semibold whitespace-nowrap transition-colors text-sm ${
                activeTab === tab.id
                  ? "bg-primary-purple text-white shadow-lg shadow-purple-500/30"
                  : "bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700"
              }`}
            >
              {tab.label} <span className="opacity-70">({tab.count})</span>
            </motion.button>
          ))}
        </div>

        {/* Loading State */}
        {loading && !orders.length && (
          <div className="flex items-center justify-center py-16">
            <Loader2 className="w-8 h-8 text-primary-purple animate-spin" />
          </div>
        )}

        {/* Orders List */}
        <div className="space-y-2">
          {currentOrders.length === 0 && !loading ? (
            <div className="text-center py-16 bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700">
              <div className="w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-gray-400" />
              </div>
              <p className="text-gray-500 dark:text-gray-400 font-medium">
                No {activeTab} orders
              </p>
              <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">
                Your {activeTab} orders will appear here
              </p>
            </div>
          ) : (
            currentOrders.map((order) => {
              const IconComponent = getServiceIcon(order.service_name);

              return (
                <motion.div
                  key={order.number_order_id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => viewOrderDetails(order)}
                  className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-100 dark:border-gray-700 cursor-pointer hover:shadow-md transition-all"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      <div className="w-10 h-10 bg-linear-to-br from-purple-100 to-purple-50 dark:from-purple-900/30 dark:to-purple-800/30 rounded-lg flex items-center justify-center shrink-0">
                        <IconComponent className="w-5 h-5 text-primary-purple" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-0.5">
                          <h3 className="font-semibold text-gray-900 dark:text-white text-sm">
                            {order.service_name}
                          </h3>
                          {order.status === "pending_sms" && (
                            <span className="flex items-center gap-1 text-xs bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 px-1.5 py-0.5 rounded-full">
                              <div className="w-1 h-1 bg-blue-600 rounded-full animate-pulse" />
                              Live
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                          <p className="truncate">
                            {order.number || "Waiting for number..."}
                          </p>
                          {order.created_at && (
                            <>
                              <span>•</span>
                              <p>{new Date(order.created_at).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })}</p>
                            </>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      {order.otp && (
                        <div className="flex items-center gap-1 bg-green-50 dark:bg-green-900/20 px-2 py-1 rounded-lg">
                          <MessageCircle className="w-3 h-3 text-green-600 dark:text-green-400" />
                          <span className="text-xs font-semibold text-green-600 dark:text-green-400">
                            OTP
                          </span>
                        </div>
                      )}
                      <ChevronRight className="w-4 h-4 text-gray-400" />
                    </div>
                  </div>
                </motion.div>
              );
            })
          )}
        </div>
      </div>

      {/* Order Details Bottom Sheet */}
      <BottomSheet
        isOpen={selectedOrder !== null}
        onClose={() => setSelectedOrder(null)}
        title="Order Details"
      >
        {selectedOrder && (
          <div className="space-y-4">
            {/* Header */}
            <div className="bg-linear-to-br from-[#8942FE] to-[#6B2FDB] rounded-2xl p-5 text-white">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                  {(() => {
                    const IconComponent = getServiceIcon(
                      selectedOrder.service_name,
                    );
                    return <IconComponent className="w-6 h-6 text-white" />;
                  })()}
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-lg">
                    {selectedOrder.service_name}
                  </h3>
                  <p className="text-sm opacity-90">
                    {selectedOrder.server_service}
                  </p>
                  {selectedOrder.created_at && (
                    <p className="text-xs opacity-80 mt-0.5 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {new Date(selectedOrder.created_at).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })}
                    </p>
                  )}
                </div>
                <StatusBadge status={selectedOrder.status} />
              </div>
            </div>

            {/* Phone Number */}
            {selectedOrder.number && (
              <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-medium text-gray-600 dark:text-gray-400 uppercase">
                    Phone Number
                  </span>
                  <motion.button
                    whileTap={{ scale: 0.9 }}
                    onClick={() =>
                      copyToClipboard(
                        selectedOrder.number,
                        `number-${selectedOrder.number_order_id}`,
                      )
                    }
                    className="p-1.5 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg transition-colors"
                  >
                    {copiedText ===
                    `number-${selectedOrder.number_order_id}` ? (
                      <CheckCircle2 className="w-4 h-4 text-green-600" />
                    ) : (
                      <Copy className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                    )}
                  </motion.button>
                </div>
                <p className="font-mono text-lg font-bold text-gray-900 dark:text-white">
                  {selectedOrder.number}
                </p>
              </div>
            )}

            {/* OTP Code */}
            {selectedOrder.otp && (
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Shield className="w-4 h-4 text-primary-purple" />
                  <h4 className="font-semibold text-gray-900 dark:text-white">
                    OTP Code
                  </h4>
                </div>
                <div className="bg-linear-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-xl p-4 border border-green-200 dark:border-green-800">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-medium text-green-700 dark:text-green-400">
                      From {selectedOrder.service_name}
                    </span>
                    <motion.button
                      whileTap={{ scale: 0.9 }}
                      onClick={() =>
                        copyToClipboard(
                          selectedOrder.otp,
                          `otp-${selectedOrder.number_order_id}`,
                        )
                      }
                      className="p-1.5 hover:bg-green-200 dark:hover:bg-green-800 rounded-lg transition-colors"
                    >
                      {copiedText === `otp-${selectedOrder.number_order_id}` ? (
                        <CheckCircle2 className="w-4 h-4 text-green-600" />
                      ) : (
                        <Copy className="w-4 h-4 text-green-700 dark:text-green-400" />
                      )}
                    </motion.button>
                  </div>
                  <p className="font-mono text-2xl font-bold text-green-900 dark:text-green-300 tracking-wider">
                    {selectedOrder.otp}
                  </p>
                </div>
              </div>
            )}

            {/* Order Information */}
            <div className="bg-white dark:bg-gray-800 rounded-xl p-4 space-y-3 border border-gray-100 dark:border-gray-700">
              <h4 className="font-semibold text-gray-900 dark:text-white mb-3">
                Order Information
              </h4>

              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600 dark:text-gray-400 flex items-center gap-2">
                  <Hash className="w-4 h-4" />
                  Order ID
                </span>
                <span className="font-mono font-semibold text-gray-900 dark:text-white text-xs">
                  {selectedOrder.number_order_id}
                </span>
              </div>

              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600 dark:text-gray-400 flex items-center gap-2">
                  <Globe className="w-4 h-4" />
                  Server
                </span>
                <span className="font-semibold text-gray-900 dark:text-white">
                  {selectedOrder.server_service}
                </span>
              </div>

              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600 dark:text-gray-400 flex items-center gap-2">
                  <Globe className="w-4 h-4" />
                  Country
                </span>
                <span className="font-semibold text-gray-900 dark:text-white">
                  {selectedOrder.country_name}
                </span>
              </div>

              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600 dark:text-gray-400 flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  Order Type
                </span>
                <span className="font-semibold text-gray-900 dark:text-white capitalize">
                  {selectedOrder.order_type}
                </span>
              </div>

              {selectedOrder.created_at && (
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400 flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    Order Time
                  </span>
                  <span className="font-semibold text-gray-900 dark:text-white">
                    {new Date(selectedOrder.created_at).toLocaleString('en-US', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                      hour: 'numeric',
                      minute: '2-digit',
                      second: '2-digit'
                    })}
                  </span>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            {selectedOrder.status === "pending_sms" && (
              <div className="flex gap-3 pt-2">
                {/* Refresh OTP Button - Always show for pending orders */}
                <motion.button
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleRefreshOTP(selectedOrder.number)}
                  disabled={
                    refreshingOTP === selectedOrder.number || selectedOrder.otp
                  }
                  className={`${
                    shouldShowCancelButton(selectedOrder) ? "flex-1" : "w-full"
                  } bg-primary-purple hover:bg-[#7030E0] text-white font-semibold py-3 rounded-xl transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed`}
                >
                  {refreshingOTP === selectedOrder.number ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Checking...
                    </>
                  ) : selectedOrder.otp ? (
                    <>
                      <CheckCircle2 className="w-4 h-4" />
                      OTP Received
                    </>
                  ) : (
                    <>
                      <RefreshCw className="w-4 h-4" />
                      Refresh OTP
                    </>
                  )}
                </motion.button>

                {/* Cancel Button - Only show if no OTP and 5 minutes have passed, or if expired */}
                {shouldShowCancelButton(selectedOrder) && (
                  <motion.button
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleCancelOrder(selectedOrder)}
                    disabled={loading}
                    className="flex-1 bg-red-500 hover:bg-red-600 text-white font-semibold py-3 rounded-xl transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    <XCircle className="w-4 h-4" />
                    {isOrderExpired(selectedOrder)
                      ? "Cancel Expired"
                      : "Cancel"}
                  </motion.button>
                )}

                {/* Show waiting message if cancel is not yet available */}
                {selectedOrder.status === "pending_sms" &&
                  !selectedOrder.otp &&
                  !isOrderExpired(selectedOrder) &&
                  !canCancelOrder(selectedOrder) && (
                    <div className="w-full bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 font-semibold py-3 rounded-xl flex items-center justify-center gap-2">
                      <Clock className="w-4 h-4" />
                      Cancel in {getTimeUntilCancelable(selectedOrder)} min
                    </div>
                  )}
              </div>
            )}

            {/* Show expiry warning if order is expired */}
            {selectedOrder.status === "pending_sms" &&
              isOrderExpired(selectedOrder) &&
              !selectedOrder.otp && (
                <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-3 flex items-start gap-2">
                  <Clock className="w-4 h-4 text-red-600 dark:text-red-400 mt-0.5 shrink-0" />
                  <div>
                    <p className="text-sm font-semibold text-red-900 dark:text-red-300">
                      Order Expired
                    </p>
                    <p className="text-xs text-red-700 dark:text-red-400 mt-0.5">
                      This order has expired. You can cancel it to get a refund.
                    </p>
                  </div>
                </div>
              )}
          </div>
        )}
      </BottomSheet>
    </div>
  );
}
