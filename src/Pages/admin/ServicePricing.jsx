import { useState } from "react";
import {
  Search,
  Plus,
  Edit,
  Trash2,
  DollarSign,
  Globe,
  TrendingUp,
} from "lucide-react";
import { formatNaira } from "../../lib/utils";

export default function ServicePricing() {
  const [services] = useState([
    {
      id: 1,
      name: "WhatsApp",
      countries: 45,
      basePrice: 500,
      avgPrice: 650,
      totalOrders: 1234,
      status: "active",
    },
    {
      id: 2,
      name: "Telegram",
      countries: 38,
      basePrice: 450,
      avgPrice: 580,
      totalOrders: 892,
      status: "active",
    },
    {
      id: 3,
      name: "Facebook",
      countries: 52,
      basePrice: 600,
      avgPrice: 750,
      totalOrders: 567,
      status: "active",
    },
  ]);

  const [countries] = useState([
    { id: 1, name: "Nigeria", code: "NG", services: 12, avgPrice: 500 },
    { id: 2, name: "United States", code: "US", services: 15, avgPrice: 800 },
    { id: 3, name: "United Kingdom", code: "GB", services: 14, avgPrice: 750 },
  ]);

  const [activeTab, setActiveTab] = useState("services");

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-4 md:p-6">
      <div className="max-w-7xl mx-auto space-y-4 md:space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
              Service & Pricing
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1 text-sm">
              Manage services and pricing
            </p>
          </div>
          <button className="flex items-center justify-center gap-2 bg-primary-purple text-white px-4 py-2 rounded-xl font-semibold">
            <Plus className="w-4 h-4" />
            Add New
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-2">
          <button
            onClick={() => setActiveTab("services")}
            className={`px-4 py-2 rounded-xl font-semibold whitespace-nowrap ${
              activeTab === "services"
                ? "bg-primary-purple text-white"
                : "bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300"
            }`}
          >
            Services ({services.length})
          </button>
          <button
            onClick={() => setActiveTab("countries")}
            className={`px-4 py-2 rounded-xl font-semibold whitespace-nowrap ${
              activeTab === "countries"
                ? "bg-primary-purple text-white"
                : "bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300"
            }`}
          >
            Countries ({countries.length})
          </button>
        </div>

        {/* Search */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-sm">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder={`Search ${activeTab}...`}
              className="w-full pl-12 pr-4 py-3 bg-gray-50 dark:bg-gray-700 rounded-xl"
            />
          </div>
        </div>

        {/* Services Tab */}
        {activeTab === "services" && (
          <>
            {/* Desktop Table */}
            <div className="hidden lg:block bg-white dark:bg-gray-800 rounded-2xl shadow-sm overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-50 dark:bg-gray-700/50">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 dark:text-gray-400">
                      Service
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 dark:text-gray-400">
                      Countries
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 dark:text-gray-400">
                      Base Price
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 dark:text-gray-400">
                      Avg Price
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 dark:text-gray-400">
                      Orders
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 dark:text-gray-400">
                      Status
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 dark:text-gray-400">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                  {services.map((service) => (
                    <tr
                      key={service.id}
                      className="hover:bg-gray-50 dark:hover:bg-gray-700/50"
                    >
                      <td className="px-6 py-4 font-semibold text-gray-900 dark:text-white">
                        {service.name}
                      </td>
                      <td className="px-6 py-4">{service.countries}</td>
                      <td className="px-6 py-4 font-semibold">
                        {formatNaira(service.basePrice)}
                      </td>
                      <td className="px-6 py-4 font-semibold">
                        {formatNaira(service.avgPrice)}
                      </td>
                      <td className="px-6 py-4">{service.totalOrders}</td>
                      <td className="px-6 py-4">
                        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700">
                          {service.status}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-600 rounded-lg">
                            <Edit className="w-4 h-4" />
                          </button>
                          <button className="p-2 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-lg">
                            <Trash2 className="w-4 h-4 text-red-600" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Cards */}
            <div className="lg:hidden space-y-4">
              {services.map((service) => (
                <div
                  key={service.id}
                  className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-sm border border-gray-100 dark:border-gray-700"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="font-bold text-lg text-gray-900 dark:text-white">
                        {service.name}
                      </h3>
                      <span className="inline-block px-2 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700 mt-1">
                        {service.status}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                        <Edit className="w-5 h-5" />
                      </button>
                      <button className="p-2 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-lg">
                        <Trash2 className="w-5 h-5 text-red-600" />
                      </button>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs text-gray-500 mb-1">Countries</p>
                      <p className="font-semibold text-gray-900 dark:text-white">
                        {service.countries}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 mb-1">Base Price</p>
                      <p className="font-semibold text-gray-900 dark:text-white">
                        {formatNaira(service.basePrice)}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 mb-1">Avg Price</p>
                      <p className="font-semibold text-gray-900 dark:text-white">
                        {formatNaira(service.avgPrice)}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 mb-1">Total Orders</p>
                      <p className="font-semibold text-gray-900 dark:text-white">
                        {service.totalOrders}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* Countries Tab */}
        {activeTab === "countries" && (
          <>
            {/* Desktop Table */}
            <div className="hidden lg:block bg-white dark:bg-gray-800 rounded-2xl shadow-sm overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-50 dark:bg-gray-700/50">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 dark:text-gray-400">
                      Country
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 dark:text-gray-400">
                      Code
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 dark:text-gray-400">
                      Services
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 dark:text-gray-400">
                      Avg Price
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 dark:text-gray-400">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                  {countries.map((country) => (
                    <tr
                      key={country.id}
                      className="hover:bg-gray-50 dark:hover:bg-gray-700/50"
                    >
                      <td className="px-6 py-4 font-semibold text-gray-900 dark:text-white">
                        {country.name}
                      </td>
                      <td className="px-6 py-4 font-mono">{country.code}</td>
                      <td className="px-6 py-4">{country.services}</td>
                      <td className="px-6 py-4 font-semibold">
                        {formatNaira(country.avgPrice)}
                      </td>
                      <td className="px-6 py-4">
                        <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-600 rounded-lg">
                          <Edit className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Cards */}
            <div className="lg:hidden space-y-4">
              {countries.map((country) => (
                <div
                  key={country.id}
                  className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-sm border border-gray-100 dark:border-gray-700"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="font-bold text-lg text-gray-900 dark:text-white">
                        {country.name}
                      </h3>
                      <p className="text-sm text-gray-500 font-mono">
                        {country.code}
                      </p>
                    </div>
                    <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                      <Edit className="w-5 h-5" />
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs text-gray-500 mb-1">Services</p>
                      <p className="font-semibold text-gray-900 dark:text-white">
                        {country.services}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 mb-1">Avg Price</p>
                      <p className="font-semibold text-gray-900 dark:text-white">
                        {formatNaira(country.avgPrice)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
