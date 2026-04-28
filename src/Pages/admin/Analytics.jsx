import { useState } from "react";
import {
  TrendingUp,
  Users,
  ShoppingBag,
  DollarSign,
  Download,
  Calendar,
} from "lucide-react";
import { formatNaira } from "../../lib/utils";

export default function Analytics() {
  const [timeRange, setTimeRange] = useState("7days");

  const stats = {
    revenue: { current: 2847500, change: 15.3, trend: "up" },
    users: { current: 1247, change: 12.5, trend: "up" },
    orders: { current: 5643, change: 8.2, trend: "up" },
    avgOrder: { current: 504, change: 3.1, trend: "up" },
  };

  const topServices = [
    { name: "WhatsApp", orders: 2341, revenue: 1170500, percentage: 41 },
    { name: "Telegram", orders: 1456, revenue: 655200, percentage: 26 },
    { name: "Facebook", orders: 892, revenue: 535200, percentage: 16 },
    { name: "Gmail", orders: 654, revenue: 523200, percentage: 12 },
  ];

  const topCountries = [
    { name: "Nigeria", orders: 3245, revenue: 1622500 },
    { name: "United States", orders: 1234, revenue: 987200 },
    { name: "United Kingdom", orders: 567, revenue: 425250 },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-4 md:p-6">
      <div className="max-w-7xl mx-auto space-y-4 md:space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
              Analytics & Reports
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1 text-sm">
              Platform performance insights
            </p>
          </div>
          <div className="flex items-center gap-2">
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm"
            >
              <option value="24hours">Last 24 Hours</option>
              <option value="7days">Last 7 Days</option>
              <option value="30days">Last 30 Days</option>
              <option value="90days">Last 90 Days</option>
            </select>
            <button className="flex items-center gap-2 bg-primary-purple text-white px-4 py-2 rounded-xl font-semibold">
              <Download className="w-4 h-4" />
              <span className="hidden sm:inline">Export</span>
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-white" />
              </div>
              <span className="text-sm font-semibold text-green-600">
                +{stats.revenue.change}%
              </span>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
              {formatNaira(stats.revenue.current)}
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Total Revenue
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                <Users className="w-6 h-6 text-white" />
              </div>
              <span className="text-sm font-semibold text-blue-600">
                +{stats.users.change}%
              </span>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
              {stats.users.current}
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Total Users
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                <ShoppingBag className="w-6 h-6 text-white" />
              </div>
              <span className="text-sm font-semibold text-purple-600">
                +{stats.orders.change}%
              </span>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
              {stats.orders.current}
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Total Orders
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-yellow-500 flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <span className="text-sm font-semibold text-orange-600">
                +{stats.avgOrder.change}%
              </span>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
              {formatNaira(stats.avgOrder.current)}
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Avg Order Value
            </p>
          </div>
        </div>

        {/* Charts Placeholder */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
              Revenue Trend
            </h3>
            <div className="h-64 flex items-center justify-center bg-gray-50 dark:bg-gray-700/50 rounded-xl">
              <p className="text-gray-500 dark:text-gray-400">
                Chart placeholder - Integrate chart library
              </p>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
              Orders Trend
            </h3>
            <div className="h-64 flex items-center justify-center bg-gray-50 dark:bg-gray-700/50 rounded-xl">
              <p className="text-gray-500 dark:text-gray-400">
                Chart placeholder - Integrate chart library
              </p>
            </div>
          </div>
        </div>

        {/* Top Services & Countries */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Top Services */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
              Top Services
            </h3>
            <div className="space-y-4">
              {topServices.map((service, index) => (
                <div key={index}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold text-gray-900 dark:text-white">
                      {service.name}
                    </span>
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      {service.percentage}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div
                      className="bg-primary-purple h-2 rounded-full"
                      style={{ width: `${service.percentage}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-xs text-gray-500">
                      {service.orders} orders
                    </span>
                    <span className="text-xs font-semibold text-gray-900 dark:text-white">
                      {formatNaira(service.revenue)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Top Countries */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
              Top Countries
            </h3>
            <div className="space-y-4">
              {topCountries.map((country, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl"
                >
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white">
                      {country.name}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {country.orders} orders
                    </p>
                  </div>
                  <p className="font-bold text-gray-900 dark:text-white">
                    {formatNaira(country.revenue)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
