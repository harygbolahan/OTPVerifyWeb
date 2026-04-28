import { useState } from "react";
import {
  Search,
  Gift,
  Users,
  DollarSign,
  TrendingUp,
  Download,
} from "lucide-react";
import { formatNaira } from "../../lib/utils";

export default function ReferralManagement() {
  const [referrers] = useState([
    {
      id: 1,
      name: "John Doe",
      email: "john@example.com",
      referrals: 45,
      earnings: 22500,
      status: "active",
    },
    {
      id: 2,
      name: "Jane Smith",
      email: "jane@example.com",
      referrals: 32,
      earnings: 16000,
      status: "active",
    },
  ]);

  const stats = {
    totalReferrers: 156,
    totalReferrals: 892,
    totalEarnings: 446000,
    conversionRate: 68.5,
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-4 md:p-6">
      <div className="max-w-7xl mx-auto space-y-4 md:space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
              Referral Management
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1 text-sm">
              Track and manage referral program
            </p>
          </div>
          <button className="flex items-center justify-center gap-2 bg-primary-purple text-white px-4 py-2 rounded-xl font-semibold">
            <Download className="w-4 h-4" />
            Export
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                <Users className="w-6 h-6 text-white" />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
              {stats.totalReferrers}
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Total Referrers
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                <Gift className="w-6 h-6 text-white" />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
              {stats.totalReferrals}
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Total Referrals
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-white" />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
              {formatNaira(stats.totalEarnings)}
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Total Earnings
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-yellow-500 flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
              {stats.conversionRate}%
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Conversion Rate
            </p>
          </div>
        </div>

        {/* Search */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-sm">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search referrers..."
              className="w-full pl-12 pr-4 py-3 bg-gray-50 dark:bg-gray-700 rounded-xl"
            />
          </div>
        </div>

        {/* Desktop Table */}
        <div className="hidden lg:block bg-white dark:bg-gray-800 rounded-2xl shadow-sm overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-700/50">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 dark:text-gray-400">
                  Referrer
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 dark:text-gray-400">
                  Email
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 dark:text-gray-400">
                  Referrals
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 dark:text-gray-400">
                  Earnings
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 dark:text-gray-400">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {referrers.map((referrer) => (
                <tr
                  key={referrer.id}
                  className="hover:bg-gray-50 dark:hover:bg-gray-700/50"
                >
                  <td className="px-6 py-4 font-semibold text-gray-900 dark:text-white">
                    {referrer.name}
                  </td>
                  <td className="px-6 py-4 text-sm">{referrer.email}</td>
                  <td className="px-6 py-4 font-semibold">
                    {referrer.referrals}
                  </td>
                  <td className="px-6 py-4 font-semibold text-green-600">
                    {formatNaira(referrer.earnings)}
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700">
                      {referrer.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="lg:hidden space-y-4">
          {referrers.map((referrer) => (
            <div
              key={referrer.id}
              className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-sm border border-gray-100 dark:border-gray-700"
            >
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-bold text-gray-900 dark:text-white">
                    {referrer.name}
                  </h3>
                  <p className="text-sm text-gray-500">{referrer.email}</p>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700">
                  {referrer.status}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-gray-500 mb-1">Referrals</p>
                  <p className="font-bold text-lg text-gray-900 dark:text-white">
                    {referrer.referrals}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">Earnings</p>
                  <p className="font-bold text-lg text-green-600">
                    {formatNaira(referrer.earnings)}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
