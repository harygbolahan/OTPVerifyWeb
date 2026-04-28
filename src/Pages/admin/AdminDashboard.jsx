import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Users,
  ShoppingBag,
  DollarSign,
  TrendingUp,
  Activity,
  AlertCircle,
  CheckCircle2,
  Clock,
  RefreshCw,
  Calendar,
  Phone,
  CreditCard,
  ChevronDown,
  ChevronUp,
  Filter,
} from "lucide-react";
import { formatNaira } from "../../lib/utils";
import { useAdmin } from "../../contexts/AdminContext";
import { useToast } from "../../contexts/ToastContext";

export default function AdminDashboard() {
  const { dashboardStats, loading, fetchDashboardStats } = useAdmin();
  const { success: showSuccess, error: showError } = useToast();
  const [refreshing, setRefreshing] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  // Date range state
  const [dateRange, setDateRange] = useState({
    from: "",
    to: "",
  });

  useEffect(() => {
    fetchDashboardStats();
  }, [fetchDashboardStats]);

  const handleRefresh = async () => {
    setRefreshing(true);
    const filters = dateRange.from && dateRange.to ? dateRange : null;
    const result = await fetchDashboardStats(filters);
    if (result.success) {
      showSuccess("Dashboard refreshed successfully");
    }
    setRefreshing(false);
  };

  const handleDateFilter = async () => {
    if (!dateRange.from || !dateRange.to) {
      showError("Please select both start and end dates");
      return;
    }

    // Validate date range
    const fromDate = new Date(dateRange.from);
    const toDate = new Date(dateRange.to);

    if (fromDate > toDate) {
      showError("Start date must be before end date");
      return;
    }

    setRefreshing(true);
    const result = await fetchDashboardStats(dateRange);
    if (result.success) {
      showSuccess("Filter applied successfully");
      setIsFilterOpen(false); // Close filter after applying
    }
    setRefreshing(false);
  };

  const handleClearFilter = async () => {
    setDateRange({ from: "", to: "" });
    setRefreshing(true);
    const result = await fetchDashboardStats();
    if (result.success) {
      showSuccess("Filter cleared");
    }
    setRefreshing(false);
  };

  const handleQuickFilter = async (days) => {
    const toDate = new Date();
    const fromDate = new Date();
    fromDate.setDate(fromDate.getDate() - days);

    const newDateRange = {
      from: fromDate.toISOString().split("T")[0],
      to: toDate.toISOString().split("T")[0],
    };

    setDateRange(newDateRange);
    setRefreshing(true);
    const result = await fetchDashboardStats(newDateRange);
    if (result.success) {
      showSuccess(`Showing last ${days} days`);
      setIsFilterOpen(false);
    }
    setRefreshing(false);
  };

  // Format recent numbers for display
  const recentNumbers =
    dashboardStats?.recent_numbers?.map((order) => ({
      id: order.id,
      user: order.user?.full_name || "Unknown User",
      email: order.user?.email || "",
      service: order.service_name,
      country: order.country_name,
      number: order.number,
      orderType: order.order_type,
      cost: order.cost,
      profit: order.profit,
      otp: order.otp,
      status: order.status,
      createdAt: order.created_at,
    })) || [];

  // Format recent transactions for display
  const recentTransactions =
    dashboardStats?.recent_transactions?.map((transaction) => ({
      id: transaction.id,
      user: transaction.user?.full_name || "Unknown User",
      email: transaction.user?.email || "",
      reference: transaction.reference,
      type: transaction.type,
      amount: transaction.amount,
      profit: transaction.profit,
      service: transaction.service,
      description: transaction.description,
      status: transaction.status,
      createdAt: transaction.created_at,
    })) || [];

  const statCards = [


    {
      title: "User Balance",
      value: formatNaira(parseFloat(dashboardStats?.total_users_balance || 0)),
      // subtitle: "Net earnings",
      icon: TrendingUp,
      color: "from-orange-500 to-yellow-500",
    },
    {
      title: "Total Users",
      value: dashboardStats?.total_users?.toLocaleString() || "0",
      subtitle: `${dashboardStats?.active_users || 0} active`,
      icon: Users,
      color: "from-blue-500 to-cyan-500",
    },
    {
      title: "Total Orders",
      value: dashboardStats?.total_number_order?.toLocaleString() || "0",
      subtitle: `${dashboardStats?.pending_otp || 0} pending OTP`,
      icon: ShoppingBag,
      color: "from-purple-500 to-pink-500",
    },
    {
      title: "Total Revenue",
      value: formatNaira(parseFloat(dashboardStats?.revenue_range || 0)),
      subtitle: `Cost: ${formatNaira(parseFloat(dashboardStats?.total_cost || 0))}`,
      icon: DollarSign,
      color: "from-green-500 to-emerald-500",
    },
  ];

  if (loading && !dashboardStats) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <RefreshCw className="w-12 h-12 text-primary-purple animate-spin mx-auto mb-4" />
          <p className="text-gray-600 dark:text-gray-400">
            Loading dashboard...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-3 sm:p-6">
      <div className="max-w-7xl mx-auto space-y-4 sm:space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-3 sm:gap-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
                Admin Dashboard
              </h1>

            </div>
            <div className="flex items-center gap-2 sm:gap-3">
              <button
                onClick={handleRefresh}
                disabled={refreshing}
                className="flex items-center gap-2 bg-white dark:bg-gray-800 px-3 sm:px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors disabled:opacity-50"
              >
                <RefreshCw
                  className={`w-4 h-4 text-gray-600 dark:text-gray-400 ${refreshing ? "animate-spin" : ""}`}
                />
                <span className="text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300">
                  Refresh
                </span>
              </button>
              <div className="flex items-center gap-2 bg-green-100 dark:bg-green-900/30 px-3 sm:px-4 py-2 rounded-xl">
                <Activity className="w-4 h-4 text-green-600 dark:text-green-400 animate-pulse" />
                <span className="text-xs sm:text-sm font-semibold text-green-700 dark:text-green-400">
                  Online
                </span>
              </div>
            </div>
          </div>


        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 sm:gap-6">
          {statCards.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700"
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`w-14 h-14 rounded-xl bg-linear-to-br ${stat.color} flex items-center justify-center shrink-0`}
                  >
                    <IconComponent className="w-7 h-7 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
                      {stat.value}
                    </h3>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                      {stat.title}
                    </p>
                    {stat.subtitle && (
                      <p className="text-xs text-gray-500 dark:text-gray-500 mt-0.5">
                        {stat.subtitle}
                      </p>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
          {/* Recent Numbers */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-4 sm:p-6 shadow-sm border border-gray-100 dark:border-gray-700">
            <div className="flex items-center justify-between mb-4 sm:mb-6">
              <div className="flex items-center gap-2">
                <Phone className="w-4 sm:w-5 h-4 sm:h-5 text-primary-purple" />
                <h2 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                  Recent Numbers
                </h2>
              </div>
              <span className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
                {recentNumbers.length} orders
              </span>
            </div>
            <div className="space-y-3 max-h-[400px] sm:max-h-[500px] overflow-y-auto">
              {recentNumbers.length > 0 ? (
                recentNumbers.map((order) => (
                  <div
                    key={order.id}
                    className="p-3 sm:p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl border border-gray-100 dark:border-gray-600"
                  >
                    <div className="flex items-start justify-between mb-2 gap-2">
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-gray-900 dark:text-white text-sm truncate">
                          {order.user}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                          {order.email}
                        </p>
                      </div>
                      <div
                        className={`px-2 py-1 rounded-lg text-xs font-medium whitespace-nowrap ${order.status === "completed"
                            ? "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400"
                            : order.status === "pending_sms"
                              ? "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400"
                              : "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400"
                          }`}
                      >
                        {order.status === "completed" ? (
                          <span className="flex items-center gap-1">
                            <CheckCircle2 className="w-3 h-3" />
                            <span className="hidden sm:inline">Completed</span>
                          </span>
                        ) : order.status === "pending_sms" ? (
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            <span className="hidden sm:inline">Pending</span>
                          </span>
                        ) : (
                          <span className="flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" />
                            <span className="hidden sm:inline">
                              {order.status}
                            </span>
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="space-y-1 text-sm">
                      <p className="text-gray-700 dark:text-gray-300 text-xs sm:text-sm">
                        <span className="font-medium">{order.service}</span> -{" "}
                        {order.country}
                      </p>
                      <p className="text-gray-600 dark:text-gray-400 font-mono text-xs break-all">
                        {order.number}
                      </p>
                      {order.otp && (
                        <p className="text-primary-purple font-semibold text-xs sm:text-sm">
                          OTP: {order.otp}
                        </p>
                      )}
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pt-2 border-t border-gray-200 dark:border-gray-600">
                        <span className="text-xs text-gray-500 dark:text-gray-400">
                          {new Date(order.createdAt).toLocaleString()}
                        </span>
                        <div className="flex items-center gap-2 sm:gap-3 text-xs">
                          <span className="text-gray-600 dark:text-gray-400">
                            Cost: ₦{parseFloat(order.cost).toLocaleString()}
                          </span>
                          <span className="font-semibold text-green-600 dark:text-green-400">
                            Profit: ₦{parseFloat(order.profit).toLocaleString()}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-8 sm:py-12">
                  <Phone className="w-10 h-10 sm:w-12 sm:h-12 text-gray-300 dark:text-gray-600 mx-auto mb-3" />
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    No recent number orders
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Recent Transactions */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-4 sm:p-6 shadow-sm border border-gray-100 dark:border-gray-700">
            <div className="flex items-center justify-between mb-4 sm:mb-6">
              <div className="flex items-center gap-2">
                <CreditCard className="w-4 sm:w-5 h-4 sm:h-5 text-primary-purple" />
                <h2 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                  Recent Transactions
                </h2>
              </div>
              <span className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
                {recentTransactions.length} transactions
              </span>
            </div>
            <div className="space-y-3 max-h-[400px] sm:max-h-[500px] overflow-y-auto">
              {recentTransactions.length > 0 ? (
                recentTransactions.map((transaction) => (
                  <div
                    key={transaction.id}
                    className="p-3 sm:p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl border border-gray-100 dark:border-gray-600"
                  >
                    <div className="flex items-start justify-between mb-2 gap-2">
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-gray-900 dark:text-white text-sm truncate">
                          {transaction.user}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                          {transaction.email}
                        </p>
                      </div>
                      <div
                        className={`px-2 py-1 rounded-lg text-xs font-medium whitespace-nowrap ${transaction.status === "success"
                            ? "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400"
                            : "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400"
                          }`}
                      >
                        {transaction.status === "success" ? (
                          <span className="flex items-center gap-1">
                            <CheckCircle2 className="w-3 h-3" />
                            <span className="hidden sm:inline">Success</span>
                          </span>
                        ) : (
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            <span className="hidden sm:inline">Pending</span>
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="space-y-1 text-sm">
                      <p className="text-gray-700 dark:text-gray-300 text-xs sm:text-sm">
                        {transaction.description ||
                          `${transaction.type} - ${transaction.service}`}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400 font-mono break-all">
                        Ref: {transaction.reference}
                      </p>
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pt-2 border-t border-gray-200 dark:border-gray-600">
                        <span className="text-xs text-gray-500 dark:text-gray-400">
                          {new Date(transaction.createdAt).toLocaleString()}
                        </span>
                        <div className="flex items-center gap-2 sm:gap-3">
                          <span
                            className={`text-xs sm:text-sm font-semibold ${transaction.type === "credit"
                                ? "text-green-600 dark:text-green-400"
                                : "text-red-600 dark:text-red-400"
                              }`}
                          >
                            {transaction.type === "credit" ? "+" : "-"}₦
                            {parseFloat(transaction.amount).toLocaleString()}
                          </span>
                          {transaction.profit > 0 && (
                            <span className="text-xs font-semibold text-primary-purple">
                              Profit: ₦
                              {parseFloat(transaction.profit).toLocaleString()}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-8 sm:py-12">
                  <CreditCard className="w-10 h-10 sm:w-12 sm:h-12 text-gray-300 dark:text-gray-600 mx-auto mb-3" />
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    No recent transactions
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Quick Stats Summary */}
        {/* <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-4 sm:p-6 shadow-sm border border-gray-100 dark:border-gray-700">
            <h3 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white mb-3 sm:mb-4">
              Quick Stats
            </h3>
            <div className="space-y-3 sm:space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                  <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                    Active Users
                  </span>
                </div>
                <span className="text-sm sm:text-base font-semibold text-gray-900 dark:text-white">
                  {dashboardStats?.active_users || 0}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                  <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                    Pending OTP
                  </span>
                </div>
                <span className="text-sm sm:text-base font-semibold text-gray-900 dark:text-white">
                  {dashboardStats?.pending_otp || 0}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                  <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                    Total Orders
                  </span>
                </div>
                <span className="text-sm sm:text-base font-semibold text-gray-900 dark:text-white">
                  {dashboardStats?.total_number_order || 0}
                </span>
              </div>
            </div>
          </div>

        
        </div> */}
      </div>
    </div>
  );
}
