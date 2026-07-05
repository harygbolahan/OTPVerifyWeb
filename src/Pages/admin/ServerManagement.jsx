import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Server, Edit2, X, RefreshCw, Activity } from "lucide-react";
import { useAdmin } from "../../contexts/AdminContext";
import { useToast } from "../../contexts/ToastContext";

export default function ServerManagement() {
  const navigate = useNavigate();
  const {
    loading,
    fetchServers,
    updateServer,
    updateServerStatus,
    refreshServerBalance,
  } = useAdmin();
  const { success: showSuccess } = useToast();

  const [servers, setServers] = useState([]);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedServer, setSelectedServer] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    service: "",
    apikey: "",
    type: "buy",
    to_naira: "",
    profit_type: "flat",
    profit_margin: "",
    api_margin: "",
    reseller_margin: "",
    description: "",
    username: "",
  });

  useEffect(() => {
    loadServers();
  }, []);

  const loadServers = async () => {
    const result = await fetchServers();
    if (result.success) {
      setServers(result.data);
    }
  };

  const handleEdit = (server) => {
    setSelectedServer(server);
    setFormData({
      name: server.name,
      service: server.service,
      apikey: server.apikey,
      type: server.type,
      to_naira: server.to_naira,
      profit_type: server.profit_type,
      profit_margin: server.profit_margin,
      api_margin: server.api_margin,
      reseller_margin: server.reseller_margin,
      description: server.description,
      username: server.username || "",
    });
    setShowEditModal(true);
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    const payload = { ...formData };
    if (selectedServer?.id !== 6) {
      delete payload.username;
    }
    const result = await updateServer(selectedServer.id, payload);
    if (result.success) {
      showSuccess(result.message || "Server updated successfully");
      setShowEditModal(false);
      setSelectedServer(null);
      loadServers();
    }
  };

  const handleStatusToggle = async (server) => {
    const currentStatus = server.status || "active";
    const newStatus = currentStatus === "active" ? "inactive" : "active";
    const result = await updateServerStatus(server.id, newStatus);
    if (result.success) {
      showSuccess(result.message || "Server status updated successfully");
      loadServers();
    }
  };

  const handleRefreshBalance = async (server) => {
    const result = await refreshServerBalance(server.id);
    if (result.success) {
      showSuccess(
        result.data?.message || "Server balance refreshed successfully",
      );
      loadServers();
    }
  };

  if (loading && servers.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <RefreshCw className="w-12 h-12 text-primary-purple animate-spin mx-auto mb-4" />
          <p className="text-gray-600 dark:text-gray-400">Loading servers...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-3 sm:p-4 md:p-6">
      <div className="max-w-7xl mx-auto space-y-4 md:space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
              Server Management
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1 text-sm">
              {servers.length} servers configured
            </p>
          </div>
          <button
            onClick={loadServers}
            disabled={loading}
            className="flex items-center gap-2 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-xl font-semibold border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
            <span className="hidden sm:inline">Refresh</span>
          </button>
        </div>

        {/* Servers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {servers.map((server) => (
            <div
              key={server.id}
              className="bg-white dark:bg-gray-800 rounded-2xl p-4 md:p-6 shadow-sm border border-gray-100 dark:border-gray-700"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 md:w-12 md:h-12 rounded-xl flex items-center justify-center ${
                      (server.status || "active") === "active"
                        ? "bg-green-100 dark:bg-green-900/30"
                        : "bg-red-100 dark:bg-red-900/30"
                    }`}
                  >
                    <Server
                      className={`w-5 h-5 md:w-6 md:h-6 ${
                        (server.status || "active") === "active"
                          ? "text-green-600"
                          : "text-red-600"
                      }`}
                    />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 dark:text-white text-sm md:text-base">
                      {server.name}
                    </h3>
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
              </div>

              <div className="space-y-2 md:space-y-3 mb-4">
                <div className="flex items-center justify-between text-xs md:text-sm">
                  <span className="text-gray-600 dark:text-gray-400">
                    Service
                  </span>
                  <span className="font-semibold text-gray-900 dark:text-white text-right">
                    {server.service}
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs md:text-sm">
                  <span className="text-gray-600 dark:text-gray-400">
                    Balance
                  </span>
                  <span className="font-semibold text-gray-900 dark:text-white">
                    {parseFloat(server.balance).toFixed(2)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs md:text-sm">
                  <span className="text-gray-600 dark:text-gray-400">Type</span>
                  <span className="font-semibold text-gray-900 dark:text-white uppercase">
                    {server.type}
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs md:text-sm">
                  <span className="text-gray-600 dark:text-gray-400">
                    Profit Margin
                  </span>
                  <span className="font-semibold text-gray-900 dark:text-white">
                    ₦{parseFloat(server.profit_margin).toFixed(2)}
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-2 pt-4 border-t border-gray-200 dark:border-gray-700">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => navigate(`/controller/servers/${server.id}`)}
                    className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-primary-purple text-white rounded-lg hover:bg-[#7030E0] transition-colors text-sm"
                  >
                    <Activity className="w-4 h-4" />
                    Details
                  </button>
                  <button
                    onClick={() => handleEdit(server)}
                    className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors text-sm"
                  >
                    <Edit2 className="w-4 h-4" />
                    Edit
                  </button>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleRefreshBalance(server)}
                    disabled={loading}
                    className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-lg hover:bg-blue-200 dark:hover:bg-blue-900/50 transition-colors text-sm disabled:opacity-50"
                  >
                    <RefreshCw className="w-4 h-4" />
                    Balance
                  </button>
                  <button
                    onClick={() => handleStatusToggle(server)}
                    disabled={loading}
                    className={`flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg transition-colors text-sm disabled:opacity-50 ${
                      (server.status || "active") === "active"
                        ? "bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 hover:bg-red-200 dark:hover:bg-red-900/50"
                        : "bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 hover:bg-green-200 dark:hover:bg-green-900/50"
                    }`}
                  >
                    {(server.status || "active") === "active"
                      ? "Deactivate"
                      : "Activate"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Edit Modal */}
      {showEditModal && selectedServer && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 overflow-y-auto">
          <div className="bg-white dark:bg-gray-800 rounded-2xl max-w-3xl w-full my-8">
            <div className="sticky top-0 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 p-4 md:p-6 flex items-center justify-between rounded-t-2xl">
              <h2 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">
                Edit Server
              </h2>
              <button
                onClick={() => {
                  setShowEditModal(false);
                  setSelectedServer(null);
                }}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form
              onSubmit={handleUpdate}
              className="p-4 md:p-6 space-y-4 max-h-[calc(90vh-120px)] overflow-y-auto"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Server Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    required
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-purple focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Service <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.service}
                    onChange={(e) =>
                      setFormData({ ...formData, service: e.target.value })
                    }
                    required
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-purple focus:outline-none"
                  />
                </div>
              </div>

              <div className={selectedServer?.id === 6 ? "grid grid-cols-1 md:grid-cols-2 gap-4" : ""}>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    API Key <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.apikey}
                    onChange={(e) =>
                      setFormData({ ...formData, apikey: e.target.value })
                    }
                    required
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-purple focus:outline-none font-mono text-sm"
                  />
                </div>
                {selectedServer?.id === 6 && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Username <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.username}
                      onChange={(e) =>
                        setFormData({ ...formData, username: e.target.value })
                      }
                      required
                      className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-purple focus:outline-none text-sm"
                    />
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Type <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={formData.type}
                    onChange={(e) =>
                      setFormData({ ...formData, type: e.target.value })
                    }
                    required
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-purple focus:outline-none"
                  >
                    <option value="buy">Buy</option>
                    <option value="rent">Rent</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    To Naira <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={formData.to_naira}
                    onChange={(e) =>
                      setFormData({ ...formData, to_naira: e.target.value })
                    }
                    required
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-purple focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Profit Type <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={formData.profit_type}
                    onChange={(e) =>
                      setFormData({ ...formData, profit_type: e.target.value })
                    }
                    required
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-purple focus:outline-none"
                  >
                    <option value="flat">Flat</option>
                    <option value="percentage">Percentage</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Profit Margin <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={formData.profit_margin}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        profit_margin: e.target.value,
                      })
                    }
                    required
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-purple focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    API Margin <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={formData.api_margin}
                    onChange={(e) =>
                      setFormData({ ...formData, api_margin: e.target.value })
                    }
                    required
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-purple focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Reseller Margin <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={formData.reseller_margin}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        reseller_margin: e.target.value,
                      })
                    }
                    required
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-purple focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Description <span className="text-red-500">*</span>
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  required
                  rows={3}
                  className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-purple focus:outline-none resize-none"
                />
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setShowEditModal(false);
                    setSelectedServer(null);
                  }}
                  className="flex-1 px-4 py-3 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-xl font-medium hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 px-4 py-3 bg-primary-purple text-white rounded-xl font-medium hover:bg-[#7030E0] transition-colors disabled:opacity-50"
                >
                  {loading ? "Updating..." : "Update Server"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
