import { useState, useEffect } from "react";
import { useAdmin } from "../../contexts/AdminContext";
import { formatCurrency, formatDate } from "../../lib/utils";

const SalesAnalysis = () => {
  const { fetchSalesAnalysis, loading } = useAdmin();
  const [analysisData, setAnalysisData] = useState(null);
  const [dateRange, setDateRange] = useState({
    from: "",
    to: "",
  });

  useEffect(() => {
    loadAnalysis();
  }, []);

  const loadAnalysis = async (range = null) => {
    const result = await fetchSalesAnalysis(range);
    if (result.success) {
      setAnalysisData(result.data);
    }
  };

  const handleDateFilter = () => {
    if (dateRange.from && dateRange.to) {
      loadAnalysis(dateRange);
    }
  };

  const handleResetFilter = () => {
    setDateRange({ from: "", to: "" });
    loadAnalysis();
  };

  if (loading && !analysisData) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="p-3 sm:p-4 md:p-6 space-y-4 md:space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
            Sales Analysis
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1 text-sm">
            Comprehensive sales and revenue analytics
          </p>
        </div>
      </div>

      {/* Date Range Filter */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-3 sm:p-4">
        <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 sm:gap-4 sm:items-end">
          <div className="flex-1 min-w-full sm:min-w-[200px]">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              From Date
            </label>
            <input
              type="date"
              value={dateRange.from}
              onChange={(e) =>
                setDateRange({ ...dateRange, from: e.target.value })
              }
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white text-sm"
            />
          </div>
          <div className="flex-1 min-w-full sm:min-w-[200px]">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              To Date
            </label>
            <input
              type="date"
              value={dateRange.to}
              onChange={(e) =>
                setDateRange({ ...dateRange, to: e.target.value })
              }
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white text-sm"
            />
          </div>
          <div className="flex gap-2 w-full sm:w-auto">
            <button
              onClick={handleDateFilter}
              disabled={!dateRange.from || !dateRange.to || loading}
              className="flex-1 sm:flex-none px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-sm font-medium"
            >
              Apply
            </button>
            <button
              onClick={handleResetFilter}
              disabled={loading}
              className="flex-1 sm:flex-none px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 text-sm font-medium"
            >
              Reset
            </button>
          </div>
        </div>
        {analysisData && (
          <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mt-3">
            Showing data from {formatDate(analysisData.from, true)} to{" "}
            {formatDate(analysisData.to, true)}
          </p>
        )}
      </div>

      {analysisData && (
        <>
          {/* Key Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-4 sm:p-6">
              <div className="flex items-center gap-3">
                <div className="p-2 sm:p-3 bg-green-100 dark:bg-green-900 rounded-lg shrink-0">
                  <svg
                    className="w-5 h-5 sm:w-6 sm:h-6 text-green-600 dark:text-green-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                    Total Revenue
                  </p>
                  <p className="text-lg sm:text-2xl font-bold text-gray-900 dark:text-white mt-1 wrap-break-word">
                    {formatCurrency(analysisData.total_cost)}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-4 sm:p-6">
              <div className="flex items-center gap-3">
                <div className="p-2 sm:p-3 bg-blue-100 dark:bg-blue-900 rounded-lg shrink-0">
                  <svg
                    className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600 dark:text-blue-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                    />
                  </svg>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                    Total Profit
                  </p>
                  <p className="text-lg sm:text-2xl font-bold text-gray-900 dark:text-white mt-1 wrap-break-word">
                    {formatCurrency(analysisData.total_profit)}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-4 sm:p-6">
              <div className="flex items-center gap-3">
                <div className="p-2 sm:p-3 bg-purple-100 dark:bg-purple-900 rounded-lg shrink-0">
                  <svg
                    className="w-5 h-5 sm:w-6 sm:h-6 text-purple-600 dark:text-purple-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                    />
                  </svg>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                    Total Orders
                  </p>
                  <p className="text-lg sm:text-2xl font-bold text-gray-900 dark:text-white mt-1">
                    {analysisData.total_number_orders}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                    {analysisData.pending_otp} pending
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-4 sm:p-6">
              <div className="flex items-center gap-3">
                <div className="p-2 sm:p-3 bg-orange-100 dark:bg-orange-900 rounded-lg shrink-0">
                  <svg
                    className="w-5 h-5 sm:w-6 sm:h-6 text-orange-600 dark:text-orange-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                    />
                  </svg>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                    Active Users
                  </p>
                  <p className="text-lg sm:text-2xl font-bold text-gray-900 dark:text-white mt-1">
                    {analysisData.active_users}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                    of {analysisData.total_users} total
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Additional Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-4 sm:p-6">
              <div className="flex items-center gap-3">
                <div className="p-2 sm:p-3 bg-cyan-100 dark:bg-cyan-900 rounded-lg shrink-0">
                  <svg
                    className="w-5 h-5 sm:w-6 sm:h-6 text-cyan-600 dark:text-cyan-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
                    />
                  </svg>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                    Total Users Balance
                  </p>
                  <p className="text-lg sm:text-2xl font-bold text-gray-900 dark:text-white mt-1 wrap-break-word">
                    {formatCurrency(analysisData.total_users_balance)}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-4 sm:p-6">
              <div className="flex items-center gap-3">
                <div className="p-2 sm:p-3 bg-green-100 dark:bg-green-900 rounded-lg shrink-0">
                  <svg
                    className="w-5 h-5 sm:w-6 sm:h-6 text-green-600 dark:text-green-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                    Completed OTP
                  </p>
                  <p className="text-lg sm:text-2xl font-bold text-gray-900 dark:text-white mt-1">
                    {analysisData.completed_otp || 0}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-4 sm:p-6">
              <div className="flex items-center gap-3">
                <div className="p-2 sm:p-3 bg-red-100 dark:bg-red-900 rounded-lg shrink-0">
                  <svg
                    className="w-5 h-5 sm:w-6 sm:h-6 text-red-600 dark:text-red-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                    Cancelled OTP
                  </p>
                  <p className="text-lg sm:text-2xl font-bold text-gray-900 dark:text-white mt-1">
                    {analysisData.cancelled_otp || 0}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-4 sm:p-6">
              <div className="flex items-center gap-3">
                <div className="p-2 sm:p-3 bg-yellow-100 dark:bg-yellow-900 rounded-lg shrink-0">
                  <svg
                    className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-600 dark:text-yellow-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                    Pending OTP
                  </p>
                  <p className="text-lg sm:text-2xl font-bold text-gray-900 dark:text-white mt-1">
                    {analysisData.pending_otp || 0}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Funding Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-4 sm:p-6">
              <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white mb-3 sm:mb-4">
                Total Auto Funding
              </h3>
              <p className="text-2xl sm:text-3xl font-bold text-blue-600 dark:text-blue-400 overflow-wrap-anywhere">
                {formatCurrency(analysisData.total_auto_funding)}
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-4 sm:p-6">
              <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white mb-3 sm:mb-4">
                Total Manual Funding
              </h3>
              <p className="text-2xl sm:text-3xl font-bold text-green-600 dark:text-green-400 overflow-wrap-anywhere">
                {formatCurrency(analysisData.total_manual_funding)}
              </p>
            </div>
          </div>

          {/* Average Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-4 sm:p-6">
              <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white mb-3 sm:mb-4">
                Average Order Value
              </h3>
              <p className="text-2xl sm:text-3xl font-bold text-blue-600 dark:text-blue-400 overflow-wrap-anywhere">
                {formatCurrency(analysisData.average_order_value)}
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-4 sm:p-6">
              <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white mb-3 sm:mb-4">
                Average Profit Per Order
              </h3>
              <p className="text-2xl sm:text-3xl font-bold text-green-600 dark:text-green-400 overflow-wrap-anywhere">
                {formatCurrency(analysisData.average_profit_per_order)}
              </p>
            </div>
          </div>

          {/* Daily Revenue Chart */}
          {analysisData.daily_revenue &&
            analysisData.daily_revenue.length > 0 && (
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-3 sm:p-6">
                <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white mb-3 sm:mb-4">
                  Daily Revenue
                </h3>

                {/* Mobile Card View */}
                <div className="block sm:hidden space-y-3">
                  {analysisData.daily_revenue.map((day, index) => (
                    <div
                      key={index}
                      className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3 space-y-2"
                    >
                      <div className="flex justify-between items-center pb-2 border-b border-gray-200 dark:border-gray-600">
                        <span className="text-xs font-medium text-gray-500 dark:text-gray-400">
                          Date
                        </span>
                        <span className="text-sm font-semibold text-gray-900 dark:text-white">
                          {formatDate(day.date)}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-xs text-gray-600 dark:text-gray-400">
                          Revenue
                        </span>
                        <span className="text-sm font-medium text-gray-900 dark:text-white">
                          {formatCurrency(day.revenue)}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-xs text-gray-600 dark:text-gray-400">
                          Profit
                        </span>
                        <span className="text-sm font-medium text-green-600 dark:text-green-400">
                          {formatCurrency(day.profit)}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-xs text-gray-600 dark:text-gray-400">
                          Orders
                        </span>
                        <span className="text-sm font-medium text-gray-900 dark:text-white">
                          {day.total_orders}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Desktop Table View */}
                <div className="hidden sm:block overflow-x-auto">
                  <table className="min-w-full">
                    <thead>
                      <tr className="border-b border-gray-200 dark:border-gray-700">
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-700 dark:text-gray-300">
                          Date
                        </th>
                        <th className="text-right py-3 px-4 text-sm font-medium text-gray-700 dark:text-gray-300">
                          Revenue
                        </th>
                        <th className="text-right py-3 px-4 text-sm font-medium text-gray-700 dark:text-gray-300">
                          Profit
                        </th>
                        <th className="text-right py-3 px-4 text-sm font-medium text-gray-700 dark:text-gray-300">
                          Orders
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {analysisData.daily_revenue.map((day, index) => (
                        <tr
                          key={index}
                          className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700"
                        >
                          <td className="py-3 px-4 text-sm text-gray-900 dark:text-white">
                            {formatDate(day.date)}
                          </td>
                          <td className="py-3 px-4 text-sm text-right text-gray-900 dark:text-white">
                            {formatCurrency(day.revenue)}
                          </td>
                          <td className="py-3 px-4 text-sm text-right text-green-600 dark:text-green-400">
                            {formatCurrency(day.profit)}
                          </td>
                          <td className="py-3 px-4 text-sm text-right text-gray-900 dark:text-white">
                            {day.total_orders}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

          {/* Recent Numbers */}
          {analysisData.recent_numbers &&
            analysisData.recent_numbers.length > 0 && (
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-3 sm:p-6">
                <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white mb-3 sm:mb-4">
                  Recent Number Orders
                </h3>

                {/* Mobile Card View */}
                <div className="block sm:hidden space-y-3">
                  {analysisData.recent_numbers.map((item, index) => (
                    <div
                      key={index}
                      className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3 space-y-2"
                    >
                      <div className="flex justify-between items-center pb-2 border-b border-gray-200 dark:border-gray-600">
                        <span className="text-xs font-medium text-gray-500 dark:text-gray-400">
                          Date
                        </span>
                        <span className="text-sm font-semibold text-gray-900 dark:text-white">
                          {formatDate(item.date)}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-xs text-gray-600 dark:text-gray-400">
                          Revenue
                        </span>
                        <span className="text-sm font-medium text-gray-900 dark:text-white">
                          {formatCurrency(item.revenue)}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-xs text-gray-600 dark:text-gray-400">
                          Profit
                        </span>
                        <span className="text-sm font-medium text-green-600 dark:text-green-400">
                          {formatCurrency(item.profit)}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-xs text-gray-600 dark:text-gray-400">
                          Orders
                        </span>
                        <span className="text-sm font-medium text-gray-900 dark:text-white">
                          {item.total_orders}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-xs text-gray-600 dark:text-gray-400">
                          User
                        </span>
                        <span className="text-sm font-medium text-gray-900 dark:text-white truncate ml-2">
                          {item.user?.full_name || "N/A"}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Desktop Table View */}
                <div className="hidden sm:block overflow-x-auto">
                  <table className="min-w-full">
                    <thead>
                      <tr className="border-b border-gray-200 dark:border-gray-700">
                        <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 dark:text-gray-400">
                          Date & User
                        </th>
                        <th className="text-right py-3 px-4 text-xs font-semibold text-gray-600 dark:text-gray-400">
                          Financials
                        </th>
                        <th className="text-right py-3 px-4 text-xs font-semibold text-gray-600 dark:text-gray-400">
                          Orders
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {analysisData.recent_numbers.map((item, index) => (
                        <tr
                          key={index}
                          className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700"
                        >
                          <td className="py-3 px-4">
                            <p className="text-sm font-bold text-gray-900 dark:text-white">
                              {formatDate(item.date)}
                            </p>
                            <p className="text-[11px] text-gray-500 truncate max-w-[150px]">
                              {item.user?.full_name || "N/A"}
                            </p>
                          </td>
                          <td className="py-3 px-4 text-right">
                            <p className="text-sm font-bold text-gray-900 dark:text-white">
                              {formatCurrency(item.revenue)}
                            </p>
                            <p className="text-[10px] text-green-600 font-semibold">
                              Profit: {formatCurrency(item.profit)}
                            </p>
                          </td>
                          <td className="py-3 px-4 text-sm text-right text-gray-900 dark:text-white font-mono font-bold">
                            {item.total_orders}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

          {/* Recent Transactions */}
          {analysisData.recent_transactions &&
            analysisData.recent_transactions.length > 0 && (
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-3 sm:p-6">
                <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white mb-3 sm:mb-4">
                  Recent Transactions
                </h3>

                {/* Mobile Card View */}
                <div className="block lg:hidden space-y-3">
                  {analysisData.recent_transactions.map((transaction) => (
                    <div
                      key={transaction.id}
                      className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3 space-y-2"
                    >
                      <div className="flex justify-between items-center pb-2 border-b border-gray-200 dark:border-gray-600">
                        <span className="text-xs font-medium text-gray-500 dark:text-gray-400">
                          Reference
                        </span>
                        <span className="text-xs font-semibold text-gray-900 dark:text-white truncate ml-2">
                          {transaction.reference}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-xs text-gray-600 dark:text-gray-400">
                          User
                        </span>
                        <span className="text-xs font-medium text-gray-900 dark:text-white truncate ml-2">
                          {transaction.user?.full_name || "N/A"}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-xs text-gray-600 dark:text-gray-400">
                          Type
                        </span>
                        <span
                          className={`px-2 py-1 rounded-full text-xs ${
                            transaction.type === "credit"
                              ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                              : "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
                          }`}
                        >
                          {transaction.type}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-xs text-gray-600 dark:text-gray-400">
                          Amount
                        </span>
                        <span className="text-sm font-medium text-gray-900 dark:text-white">
                          {formatCurrency(transaction.amount)}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-xs text-gray-600 dark:text-gray-400">
                          Profit
                        </span>
                        <span className="text-sm font-medium text-green-600 dark:text-green-400">
                          {formatCurrency(transaction.profit)}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-xs text-gray-600 dark:text-gray-400">
                          Service
                        </span>
                        <span className="text-xs font-medium text-gray-900 dark:text-white truncate ml-2">
                          {transaction.service}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-xs text-gray-600 dark:text-gray-400">
                          Status
                        </span>
                        <span
                          className={`px-2 py-1 rounded-full text-xs ${
                            transaction.status === "success"
                              ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                              : transaction.status === "pending"
                                ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
                                : "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
                          }`}
                        >
                          {transaction.status}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-xs text-gray-600 dark:text-gray-400">
                          Description
                        </span>
                        <span className="text-xs font-medium text-gray-900 dark:text-white truncate ml-2 max-w-[60%]">
                          {transaction.description || "N/A"}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-xs text-gray-600 dark:text-gray-400">
                          Date
                        </span>
                        <span className="text-xs font-medium text-gray-900 dark:text-white">
                          {formatDate(transaction.created_at)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Desktop Table View */}
                <div className="hidden lg:block overflow-x-auto">
                  <table className="min-w-full">
                    <thead>
                      <tr className="border-b border-gray-200 dark:border-gray-700">
                        <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 dark:text-gray-400">
                          Transaction
                        </th>
                        <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 dark:text-gray-400">
                          User & Details
                        </th>
                        <th className="text-right py-3 px-4 text-xs font-semibold text-gray-600 dark:text-gray-400">
                          Amount
                        </th>
                        <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 dark:text-gray-400">
                          Status
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {analysisData.recent_transactions.map((transaction) => (
                        <tr
                          key={transaction.id}
                          className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700"
                        >
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-2">
                              <span
                                className={`w-2 h-2 rounded-full ${
                                  transaction.type === "credit"
                                    ? "bg-green-500"
                                    : "bg-red-500"
                                }`}
                              />
                              <div>
                                <p className="font-mono text-[11px] font-bold text-gray-900 dark:text-white truncate max-w-[120px]">
                                  {transaction.reference}
                                </p>
                                <p className="text-[10px] text-gray-500">
                                  {formatDate(transaction.created_at)}
                                </p>
                              </div>
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <p className="text-sm font-semibold text-gray-900 dark:text-white truncate max-w-[150px]">
                              {transaction.user?.full_name || "N/A"}
                            </p>
                            <p className="text-[10px] text-gray-500 truncate max-w-[150px] uppercase font-bold tracking-tight">
                              {transaction.service?.replace(/_/g, " ")}
                            </p>
                          </td>
                          <td className="py-3 px-4 text-right">
                            <p
                              className={`text-sm font-bold ${
                                transaction.type === "credit"
                                  ? "text-green-600 dark:text-green-400"
                                  : "text-red-600 dark:text-red-400"
                              }`}
                            >
                              {transaction.type === "credit" ? "+" : "-"}
                              {formatCurrency(transaction.amount)}
                            </p>
                            <p className="text-[10px] text-purple-600 font-semibold">
                              Profit: {formatCurrency(transaction.profit)}
                            </p>
                          </td>
                          <td className="py-3 px-4">
                            <span
                              className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                                transaction.status === "success"
                                  ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400"
                                  : transaction.status === "pending"
                                    ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400"
                                    : "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400"
                              }`}
                            >
                              {transaction.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
        </>
      )}
    </div>
  );
};

export default SalesAnalysis;
