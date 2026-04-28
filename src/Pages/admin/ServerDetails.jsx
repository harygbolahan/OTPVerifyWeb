import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  RefreshCw,
  Server,
  Globe,
  List,
  ChevronDown,
  ChevronUp,
  DollarSign,
  Activity,
  Edit2,
  Download,
} from "lucide-react";
import { useAdmin } from "../../contexts/AdminContext";
import { useToast } from "../../contexts/ToastContext";

export default function ServerDetails() {
  const { serverId } = useParams();
  const navigate = useNavigate();
  const {
    loading,
    fetchServerById,
    fetchServerCountries,
    fetchServerServices,
    refreshServerBalance,
    syncServerCountries,
    syncServerServices,
  } = useAdmin();
  const { success: showSuccess } = useToast();

  const [server, setServer] = useState(null);
  const [serverCountries, setServerCountries] = useState(null);
  const [serverServices, setServerServices] = useState(null);
  const [expandedCountries, setExpandedCountries] = useState(false);
  const [expandedServices, setExpandedServices] = useState(false);
  const [activeCountriesOnly, setActiveCountriesOnly] = useState(false);
  const [activeServicesOnly, setActiveServicesOnly] = useState(false);

  useEffect(() => {
    loadServerDetails();
  }, [serverId]);

  const loadServerDetails = async () => {
    const result = await fetchServerById(serverId);
    if (result.success) {
      setServer(result.data);
    }

    const countriesResult = await fetchServerCountries(serverId);
    if (countriesResult.success) {
      setServerCountries(countriesResult.data);
    }

    const servicesResult = await fetchServerServices(serverId);
    if (servicesResult.success) {
      setServerServices(servicesResult.data);
    }
  };

  const handleRefreshBalance = async () => {
    const result = await refreshServerBalance(serverId);
    if (result.success) {
      showSuccess(
        result.data?.message || "Server balance refreshed successfully",
      );
      loadServerDetails();
    }
  };

  const handleSyncCountries = async () => {
    const result = await syncServerCountries(serverId);
    if (result.success) {
      showSuccess(result.message);
      // Reload countries after sync
      const countriesResult = await fetchServerCountries(serverId);
      if (countriesResult.success) {
        setServerCountries(countriesResult.data);
      }
    }
  };

  const handleSyncServices = async () => {
    const result = await syncServerServices(serverId);
    if (result.success) {
      showSuccess(result.message);
      // Reload services after sync
      const servicesResult = await fetchServerServices(serverId);
      if (servicesResult.success) {
        setServerServices(servicesResult.data);
      }
    }
  };

  const filteredCountries =
    serverCountries?.countries?.filter(
      (country) => !activeCountriesOnly || country.is_active === "1",
    ) || [];

  const filteredServices =
    serverServices?.services?.filter(
      (service) => !activeServicesOnly || service.is_active === "1",
    ) || [];

  if (loading && !server) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <RefreshCw className="w-12 h-12 text-primary-purple animate-spin mx-auto mb-4" />
          <p className="text-gray-600 dark:text-gray-400">
            Loading server details...
          </p>
        </div>
      </div>
    );
  }

  if (!server) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 dark:text-gray-400">Server not found</p>
          <button
            onClick={() => navigate("/controller/servers")}
            className="mt-4 px-4 py-2 bg-primary-purple text-white rounded-lg hover:bg-[#7030E0] transition-colors"
          >
            Back to Servers
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-3 sm:p-4 md:p-6">
      <div className="max-w-7xl mx-auto space-y-4 md:space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate("/controller/servers")}
              className="p-2 hover:bg-white dark:hover:bg-gray-800 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-gray-600 dark:text-gray-400" />
            </button>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
                Server Details
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-1 text-sm">
                {server.name}
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            <button
              onClick={handleRefreshBalance}
              disabled={loading}
              className="flex items-center gap-2 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 px-4 py-2 rounded-xl font-semibold border border-blue-200 dark:border-blue-800 hover:bg-blue-200 dark:hover:bg-blue-900/50 transition-colors disabled:opacity-50"
            >
              <RefreshCw
                className={`w-4 h-4 ${loading ? "animate-spin" : ""}`}
              />
              <span className="hidden sm:inline">Balance</span>
            </button>
            <button
              onClick={loadServerDetails}
              disabled={loading}
              className="flex items-center gap-2 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-xl font-semibold border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors disabled:opacity-50"
            >
              <RefreshCw
                className={`w-4 h-4 ${loading ? "animate-spin" : ""}`}
              />
              <span className="hidden sm:inline">Refresh</span>
            </button>
            {/* <button
              onClick={() => navigate(`/controller/servers/${serverId}/edit`)}
              className="flex items-center gap-2 bg-primary-purple text-white px-4 py-2 rounded-xl font-semibold hover:bg-[#7030E0] transition-colors"
            >
              <Edit2 className="w-4 h-4" />
              <span className="hidden sm:inline">Edit</span>
            </button> */}
          </div>
        </div>

        {/* Server Info Card */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-4 md:p-6 shadow-sm border border-gray-100 dark:border-gray-700">
          <div className="flex items-center gap-3 mb-6">
            <div
              className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                (server.status || "active") === "active"
                  ? "bg-green-100 dark:bg-green-900/30"
                  : "bg-red-100 dark:bg-red-900/30"
              }`}
            >
              <Server
                className={`w-6 h-6 ${
                  (server.status || "active") === "active"
                    ? "text-green-600"
                    : "text-red-600"
                }`}
              />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                {server.name}
              </h2>
              <span
                className={`text-xs px-2 py-1 rounded-full ${
                  (server.status || "active") === "active"
                    ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                    : "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
                }`}
              >
                {server.status || "active"}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <Activity className="w-4 h-4 text-primary-purple" />
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Service
                </p>
              </div>
              <p className="font-semibold text-gray-900 dark:text-white">
                {server.service}
              </p>
            </div>

            <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <DollarSign className="w-4 h-4 text-primary-purple" />
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Balance
                </p>
              </div>
              <p className="font-semibold text-gray-900 dark:text-white">
                {parseFloat(server.balance).toFixed(2)}
              </p>
            </div>

            <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-4">
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                Type
              </p>
              <p className="font-semibold text-gray-900 dark:text-white uppercase">
                {server.type}
              </p>
            </div>

            <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-4">
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                To Naira
              </p>
              <p className="font-semibold text-gray-900 dark:text-white">
                {server.to_naira}
              </p>
            </div>

            <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-4">
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                Profit Type
              </p>
              <p className="font-semibold text-gray-900 dark:text-white capitalize">
                {server.profit_type}
              </p>
            </div>

            <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-4">
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                Profit Margin
              </p>
              <p className="font-semibold text-gray-900 dark:text-white">
                ₦{parseFloat(server.profit_margin).toFixed(2)}
              </p>
            </div>

            <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-4">
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                API Margin
              </p>
              <p className="font-semibold text-gray-900 dark:text-white">
                {server.api_margin}%
              </p>
            </div>

            <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-4">
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                Reseller Margin
              </p>
              <p className="font-semibold text-gray-900 dark:text-white">
                {server.reseller_margin}%
              </p>
            </div>
          </div>

          <div className="mt-6 bg-gray-50 dark:bg-gray-700/50 rounded-xl p-4">
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
              Description
            </p>
            <p className="text-gray-900 dark:text-white">
              {server.description}
            </p>
          </div>

          <div className="mt-6 bg-gray-50 dark:bg-gray-700/50 rounded-xl p-4">
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
              API Key
            </p>
            <p className="text-gray-900 dark:text-white font-mono text-sm break-all">
              {server.apikey}
            </p>
          </div>
        </div>

        {/* Countries Section */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
          <button
            onClick={() => setExpandedCountries(!expandedCountries)}
            className="w-full flex items-center justify-between p-4 md:p-6 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors rounded-t-2xl"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary-purple/10 rounded-xl flex items-center justify-center">
                <Globe className="w-5 h-5 text-primary-purple" />
              </div>
              <div className="text-left">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                  Countries
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {filteredCountries.length}{" "}
                  {activeCountriesOnly ? "active" : "total"} countries
                </p>
              </div>
            </div>
            {expandedCountries ? (
              <ChevronUp className="w-5 h-5" />
            ) : (
              <ChevronDown className="w-5 h-5" />
            )}
          </button>

          {expandedCountries && (
            <div className="p-4 md:p-6 pt-0 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={activeCountriesOnly}
                    onChange={(e) => setActiveCountriesOnly(e.target.checked)}
                    className="w-4 h-4 text-primary-purple rounded focus:ring-primary-purple"
                  />
                  <span className="text-sm text-gray-700 dark:text-gray-300">
                    Show active only
                  </span>
                </label>
                <button
                  onClick={handleSyncCountries}
                  disabled={loading}
                  className="flex items-center gap-2 px-3 py-2 bg-primary-purple text-white rounded-lg hover:bg-[#7030E0] transition-colors text-sm disabled:opacity-50"
                >
                  <Download className="w-4 h-4" />
                  Sync Countries
                </button>
              </div>

              {serverCountries ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2 max-h-96 overflow-y-auto">
                  {filteredCountries.map((country) => (
                    <div
                      key={country.id}
                      className={`px-3 py-2 rounded-lg text-sm ${
                        country.is_active === "1"
                          ? "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400"
                          : "bg-gray-200 dark:bg-gray-600 text-gray-600 dark:text-gray-400"
                      }`}
                    >
                      {country.name}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <RefreshCw className="w-8 h-8 text-gray-400 animate-spin mx-auto mb-2" />
                  <p className="text-gray-500 dark:text-gray-400">
                    Loading countries...
                  </p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Services Section */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
          <button
            onClick={() => setExpandedServices(!expandedServices)}
            className="w-full flex items-center justify-between p-4 md:p-6 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors rounded-t-2xl"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary-purple/10 rounded-xl flex items-center justify-center">
                <List className="w-5 h-5 text-primary-purple" />
              </div>
              <div className="text-left">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                  Services
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {filteredServices.length}{" "}
                  {activeServicesOnly ? "active" : "total"} services
                </p>
              </div>
            </div>
            {expandedServices ? (
              <ChevronUp className="w-5 h-5" />
            ) : (
              <ChevronDown className="w-5 h-5" />
            )}
          </button>

          {expandedServices && (
            <div className="p-4 md:p-6 pt-0 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={activeServicesOnly}
                    onChange={(e) => setActiveServicesOnly(e.target.checked)}
                    className="w-4 h-4 text-primary-purple rounded focus:ring-primary-purple"
                  />
                  <span className="text-sm text-gray-700 dark:text-gray-300">
                    Show active only
                  </span>
                </label>
                <button
                  onClick={handleSyncServices}
                  disabled={loading}
                  className="flex items-center gap-2 px-3 py-2 bg-primary-purple text-white rounded-lg hover:bg-[#7030E0] transition-colors text-sm disabled:opacity-50"
                >
                  <Download className="w-4 h-4" />
                  Sync Services
                </button>
              </div>

              {serverServices ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2 max-h-96 overflow-y-auto">
                  {filteredServices.map((service) => (
                    <div
                      key={service.id}
                      className={`px-3 py-2 rounded-lg text-sm ${
                        service.is_active === "1"
                          ? "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400"
                          : "bg-gray-200 dark:bg-gray-600 text-gray-600 dark:text-gray-400"
                      }`}
                    >
                      {service.name}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <RefreshCw className="w-8 h-8 text-gray-400 animate-spin mx-auto mb-2" />
                  <p className="text-gray-500 dark:text-gray-400">
                    Loading services...
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
