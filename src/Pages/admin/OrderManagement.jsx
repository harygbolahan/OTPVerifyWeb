import { useState, useEffect } from "react";
import {
  Search,
  Eye,
  XCircle,
  Globe,
  Hash,
  Calendar,
  RefreshCw,
  Phone,
  DollarSign,
  User,
  CheckCircle2,
  Clock,
  Server,
  TrendingUp,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { formatNaira, formatDate } from "../../lib/utils";
import { useAdmin } from "../../contexts/AdminContext";
import { useToast } from "../../contexts/ToastContext";

export default function OrderManagement() {
  const { orders, loading, fetchOrders, getNumberOtp, cancelOrder } =
    useAdmin();
  const { success: showSuccess } = useToast();

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [otpData, setOtpData] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  useEffect(() => {
    fetchOrders(currentPage, searchQuery);
  }, [fetchOrders, currentPage]);

  const handleSearch = (e) => {
    e?.preventDefault();
    setCurrentPage(1);
    fetchOrders(1, searchQuery);
  };

  const handleGetOtp = async (order) => {
    const result = await getNumberOtp(order.number);
    if (result.success) {
      setOtpData(result.data);
      setShowOtpModal(true);
    }
  };

  const handleCancelOrder = async () => {
    if (!selectedOrder) return;

    const result = await cancelOrder(
      selectedOrder.id,
      selectedOrder.number_order_id,
      selectedOrder.server_id,
    );
    if (result.success) {
      showSuccess(result.message);
      setShowCancelModal(false);
      setSelectedOrder(null);
    }
  };

  // Reset to page 1 when search query changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery]);

  const handlePageChange = (page) => {
    setCurrentPage(page);
    fetchOrders(page, searchQuery);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const getPageNumbers = () => {
    const pages = [];
    const maxVisiblePages = 5;
    const totalPagesCount = orders?.last_page || 1;

    if (totalPagesCount <= maxVisiblePages) {
      for (let i = 1; i <= totalPagesCount; i++) {
        pages.push(i);
      }
    } else {
      if (currentPage <= 3) {
        for (let i = 1; i <= 4; i++) pages.push(i);
        pages.push("...");
        pages.push(totalPagesCount);
      } else if (currentPage >= totalPagesCount - 2) {
        pages.push(1);
        pages.push("...");
        for (let i = totalPagesCount - 3; i <= totalPagesCount; i++) pages.push(i);
      } else {
        pages.push(1);
        pages.push("...");
        for (let i = currentPage - 1; i <= currentPage + 1; i++) pages.push(i);
        pages.push("...");
        pages.push(totalPagesCount);
      }
    }

    return pages;
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400";
      case "pending_sms":
        return "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400";
      case "cancelled":
        return "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400";
      default:
        return "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400";
    }
  };

  const getOrderTypeColor = (type) => {
    return type === "buy"
      ? "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400"
      : "bg-cyan-100 text-cyan-700 dark:bg-cyan-900/30 dark:text-cyan-400";
  };

  if (loading && !orders) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <RefreshCw className="w-12 h-12 text-primary-purple animate-spin mx-auto mb-4" />
          <p className="text-gray-600 dark:text-gray-400">Loading orders...</p>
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
              Order Management
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1 text-sm">
              {orders?.total || 0} orders found
            </p>
          </div>
          <button
            onClick={() => fetchOrders(currentPage, searchQuery)}
            disabled={loading}
            className="self-start sm:self-auto flex items-center gap-2 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-xl font-semibold border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
            <span className="hidden sm:inline">Refresh</span>
          </button>
        </div>

        {/* Search */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-sm border border-gray-100 dark:border-gray-700">
          <form onSubmit={handleSearch} className="relative flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by number, service, country, server, user..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-gray-50 dark:bg-gray-700 rounded-xl text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-purple focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="px-6 py-3 bg-primary-purple text-white rounded-xl font-semibold hover:bg-[#7030E0] transition-colors whitespace-nowrap"
            >
              Search
            </button>
          </form>
        </div>

        {/* Desktop Table */}
        <div className="hidden lg:block bg-white dark:bg-gray-800 rounded-2xl shadow-sm overflow-hidden border border-gray-100 dark:border-gray-700">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 dark:bg-gray-700/50">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 dark:text-gray-400">
                    Order Info
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 dark:text-gray-400">
                    User
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 dark:text-gray-400">
                    Service & Server
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 dark:text-gray-400">
                    Number
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 dark:text-gray-400">
                    Pricing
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
                {orders?.data?.length > 0 ? (
                  orders.data.map((order) => (
                    <tr
                      key={order.id}
                      className="hover:bg-gray-50 dark:hover:bg-gray-700/50"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <p className="font-mono text-sm font-bold text-gray-900 dark:text-white">
                            #{order.id}
                          </p>
                          <span className="text-[10px] px-1.5 py-0.5 rounded-md bg-gray-100 dark:bg-gray-700 text-gray-500 uppercase font-bold tracking-wider">
                            {order.order_type}
                          </span>
                        </div>
                        <p className="text-[11px] text-gray-500 mt-0.5">
                          {formatDate(order.created_at, true)}
                        </p>
                      </td>
                      <td className="px-6 py-4">
                        <p className="font-semibold text-gray-900 dark:text-white text-sm truncate max-w-[140px]">
                          {order.user?.full_name}
                        </p>
                        <p className="text-[11px] text-gray-500 truncate max-w-[140px]">
                          {order.user?.email}
                        </p>
                      </td>
                      <td className="px-6 py-4">
                        <p className="font-semibold text-gray-900 dark:text-white text-sm truncate max-w-[150px]">
                          {order.service_name}
                        </p>
                        <div className="flex items-center gap-1.5 mt-0.5">
                          <span className="text-[10px] text-gray-400 font-medium">
                            {order.country_name}
                          </span>
                          <span className="text-[10px] text-gray-300">•</span>
                          <span className="text-[10px] text-primary-purple font-semibold">
                            {order.server?.name}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <p className="font-mono text-sm font-semibold text-gray-900 dark:text-white">
                          {order.number}
                        </p>
                        {order.otp ? (
                          <p className="text-[11px] text-green-600 font-bold mt-0.5 bg-green-50 dark:bg-green-900/20 px-1.5 py-0.5 rounded inline-block">
                            OTP: {order.otp}
                          </p>
                        ) : (
                          <p className="text-[10px] text-gray-400 mt-0.5 italic">
                            Waiting for SMS...
                          </p>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        <p className="font-bold text-gray-900 dark:text-white text-sm">
                          {formatNaira(parseFloat(order.cost))}
                        </p>
                        <p className="text-[10px] text-green-600 font-semibold">
                          Profit: {formatNaira(parseFloat(order.profit))}
                        </p>
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold ${getStatusColor(order.status)}`}
                        >
                          {order.status === "completed" ? (
                            <>
                              <CheckCircle2 className="w-3 h-3" />
                              SUCCESS
                            </>
                          ) : order.status === "pending_sms" ? (
                            <>
                              <Clock className="w-3 h-3" />
                              PENDING
                            </>
                          ) : order.status === "cancelled" ? (
                            <>
                              <XCircle className="w-3 h-3" />
                              CANCELLED
                            </>
                          ) : (
                            order.status.toUpperCase()
                          )}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => {
                              setSelectedOrder(order);
                              setShowDetailsModal(true);
                            }}
                            className="p-2 hover:bg-purple-100 dark:hover:bg-purple-900/30 rounded-lg transition-colors"
                            title="View Details"
                          >
                            <Eye className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                          </button>
                          {order.status === "pending_sms" && (
                            <button
                              onClick={() => {
                                setSelectedOrder(order);
                                setShowCancelModal(true);
                              }}
                              className="p-2 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-lg transition-colors"
                              title="Cancel Order"
                            >
                              <XCircle className="w-4 h-4 text-red-600 dark:text-red-400" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="7"
                      className="px-6 py-12 text-center text-gray-500 dark:text-gray-400"
                    >
                      No orders found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Mobile Cards */}
        <div className="lg:hidden space-y-4">
          {orders?.data?.length > 0 ? (
            orders.data.map((order) => (
              <div
                key={order.id}
                className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-sm border border-gray-100 dark:border-gray-700"
              >
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <Hash className="w-4 h-4 text-gray-400" />
                      <span className="font-mono text-sm font-semibold text-gray-900 dark:text-white">
                        #{order.id}
                      </span>
                    </div>
                    <div className="flex gap-2 mt-2">
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold ${getStatusColor(order.status)}`}
                      >
                        {order.status === "completed" ? (
                          <>
                            <CheckCircle2 className="w-3 h-3" />
                            Completed
                          </>
                        ) : order.status === "pending_sms" ? (
                          <>
                            <Clock className="w-3 h-3" />
                            Pending
                          </>
                        ) : order.status === "cancelled" ? (
                          <>
                            <XCircle className="w-3 h-3" />
                            Cancelled
                          </>
                        ) : (
                          order.status
                        )}
                      </span>
                      <span
                        className={`inline-block px-2 py-1 rounded-full text-xs font-semibold ${getOrderTypeColor(order.order_type)}`}
                      >
                        {order.order_type}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4 text-gray-400" />
                    <div>
                      <p className="font-semibold text-gray-900 dark:text-white text-sm">
                        {order.user?.full_name}
                      </p>
                      <p className="text-xs text-gray-500">
                        {order.user?.email}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Globe className="w-4 h-4 text-gray-400" />
                    <div>
                      <p className="font-semibold text-gray-900 dark:text-white">
                        {order.service_name}
                      </p>
                      <p className="text-xs text-gray-500">
                        {order.country_name}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Server className="w-4 h-4 text-gray-400" />
                    <div>
                      <p className="font-semibold text-gray-900 dark:text-white text-sm">
                        {order.server?.name}
                      </p>
                      <p className="text-xs text-gray-500">
                        {order.server_service}
                      </p>
                    </div>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1 flex items-center gap-1">
                      <Phone className="w-3 h-3" />
                      Phone Number
                    </p>
                    <p className="font-mono text-sm text-gray-900 dark:text-white">
                      {order.number}
                    </p>
                    {order.otp && (
                      <p className="text-sm text-primary-purple font-semibold mt-1">
                        OTP: {order.otp}
                      </p>
                    )}
                  </div>
                  <div className="grid grid-cols-3 gap-3 pt-3 border-t border-gray-200 dark:border-gray-700">
                    <div>
                      <p className="text-xs text-gray-500 flex items-center gap-1 mb-1">
                        <DollarSign className="w-3 h-3" />
                        Cost
                      </p>
                      <p className="font-bold text-gray-900 dark:text-white text-sm">
                        {formatNaira(parseFloat(order.cost))}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 mb-1">API Cost</p>
                      <p className="font-bold text-blue-600 dark:text-blue-400 text-sm">
                        {formatNaira(parseFloat(order.api_cost))}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 mb-1">Profit</p>
                      <p className="font-bold text-green-600 dark:text-green-400 text-sm">
                        {formatNaira(parseFloat(order.profit))}
                      </p>
                    </div>
                  </div>
                  <div className="text-xs text-gray-500 flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {formatDate(order.created_at, true)}
                  </div>
                  <div className="flex gap-2 pt-3 border-t border-gray-200 dark:border-gray-700">
                    <button
                      onClick={() => {
                        setSelectedOrder(order);
                        setShowDetailsModal(true);
                      }}
                      className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-purple-100 dark:bg-purple-900/30 hover:bg-purple-200 dark:hover:bg-purple-900/50 text-purple-700 dark:text-purple-400 rounded-lg transition-colors"
                    >
                      <Eye className="w-4 h-4" />
                      <span className="text-sm font-medium">View Details</span>
                    </button>
                    {order.status === "pending_sms" && (
                      <button
                        onClick={() => {
                          setSelectedOrder(order);
                          setShowCancelModal(true);
                        }}
                        className="px-3 py-2 bg-red-100 dark:bg-red-900/30 hover:bg-red-200 dark:hover:bg-red-900/50 text-red-700 dark:text-red-400 rounded-lg transition-colors"
                      >
                        <XCircle className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-12 text-center border border-gray-100 dark:border-gray-700">
              <p className="text-gray-500 dark:text-gray-400">
                No orders found
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Pagination */}
      {orders && orders.last_page > 1 && (
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-sm border border-gray-100 dark:border-gray-700">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            {/* Items per page selector */}
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600 dark:text-gray-400">
                Show
              </span>
              <select
                value={itemsPerPage}
                onChange={(e) => {
                  setItemsPerPage(Number(e.target.value));
                  setCurrentPage(1);
                }}
                className="px-3 py-1.5 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-purple focus:outline-none"
              >
                <option value={5}>5</option>
                <option value={10}>10</option>
                <option value={25}>25</option>
                <option value={50}>50</option>
                <option value={100}>100</option>
              </select>
              <span className="text-sm text-gray-600 dark:text-gray-400">
                of {orders.total} orders
              </span>
            </div>

            {/* Page info and navigation */}
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600 dark:text-gray-400 mr-2">
                Page {currentPage} of {orders.last_page}
              </span>

              {/* Previous button */}
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="p-2 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                title="Previous page"
              >
                <ChevronLeft className="w-4 h-4 text-gray-600 dark:text-gray-400" />
              </button>

              {/* Page numbers */}
              <div className="hidden sm:flex items-center gap-1">
                {getPageNumbers().map((page, index) =>
                  page === "..." ? (
                    <span
                      key={`ellipsis-${index}`}
                      className="px-3 py-1.5 text-gray-500"
                    >
                      ...
                    </span>
                  ) : (
                    <button
                      key={page}
                      onClick={() => handlePageChange(page)}
                      className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                        currentPage === page
                          ? "bg-primary-purple text-white"
                          : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                      }`}
                    >
                      {page}
                    </button>
                  ),
                )}
              </div>

              {/* Next button */}
              <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === orders?.last_page}
                className="p-2 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                title="Next page"
              >
                <ChevronRight className="w-4 h-4 text-gray-600 dark:text-gray-400" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* OTP Modal */}
      {showOtpModal && otpData && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-gray-800 rounded-2xl max-w-md w-full p-6">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              OTP Details
            </h2>
            <div className="space-y-4">
              <div>
                <label className="text-sm text-gray-500 dark:text-gray-400">
                  Phone Number
                </label>
                <p className="font-mono text-lg font-semibold text-gray-900 dark:text-white">
                  {otpData.number}
                </p>
              </div>
              <div>
                <label className="text-sm text-gray-500 dark:text-gray-400">
                  OTP Code
                </label>
                <p className="font-mono text-3xl font-bold text-primary-purple">
                  {otpData.otp || "Not available yet"}
                </p>
              </div>
              {otpData.expire_at && (
                <div>
                  <label className="text-sm text-gray-500 dark:text-gray-400">
                    Expires At
                  </label>
                  <p className="text-sm text-gray-900 dark:text-white">
                    {formatDate(otpData.expire_at, true)}
                  </p>
                </div>
              )}
            </div>
            <button
              onClick={() => {
                setShowOtpModal(false);
                setOtpData(null);
              }}
              className="w-full mt-6 px-4 py-2 bg-primary-purple text-white rounded-lg font-medium hover:bg-[#7030E0] transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Cancel Confirmation Modal */}
      {showCancelModal && selectedOrder && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-gray-800 rounded-2xl max-w-md w-full p-6">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Cancel Order
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Are you sure you want to cancel order{" "}
              <span className="font-semibold">#{selectedOrder.id}</span> for
              number{" "}
              <span className="font-mono font-semibold">
                {selectedOrder.number}
              </span>
              ? This action cannot be undone.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => {
                  setShowCancelModal(false);
                  setSelectedOrder(null);
                }}
                className="flex-1 px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
              >
                No, Keep It
              </button>
              <button
                onClick={handleCancelOrder}
                disabled={loading}
                className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-colors disabled:opacity-50"
              >
                {loading ? "Cancelling..." : "Yes, Cancel"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Order Details Modal/Drawer */}
      {showDetailsModal && selectedOrder && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end md:items-center md:justify-center">
          <div
            className="bg-white dark:bg-gray-800 w-full md:max-w-2xl md:rounded-2xl rounded-t-3xl max-h-[90vh] md:max-h-[85vh] overflow-y-auto animate-slide-up md:animate-none"
            style={{
              animation: "slideUp 0.3s ease-out",
            }}
          >
            <div className="sticky top-0 bg-white dark:bg-gray-800 z-10 p-4 md:p-6 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between">
                <h2 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">
                  Order Details
                </h2>
                <button
                  onClick={() => {
                    setShowDetailsModal(false);
                    setSelectedOrder(null);
                  }}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                >
                  <XCircle className="w-5 h-5 text-gray-500" />
                </button>
              </div>
            </div>

            <div className="p-4 md:p-6 space-y-4 md:space-y-6">
              {/* Order Info */}
              <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-3 md:p-4">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2 text-sm md:text-base">
                  <Hash className="w-4 h-4" />
                  Order Information
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Order ID
                    </p>
                    <p className="font-mono font-semibold text-gray-900 dark:text-white">
                      #{selectedOrder.id}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      External Order ID
                    </p>
                    <p className="font-mono text-sm text-gray-900 dark:text-white break-all">
                      {selectedOrder.number_order_id}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Order Type
                    </p>
                    <span
                      className={`inline-block px-2 py-1 rounded-full text-xs font-semibold ${getOrderTypeColor(selectedOrder.order_type)}`}
                    >
                      {selectedOrder.order_type}
                    </span>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Status
                    </p>
                    <span
                      className={`inline-block px-2 py-1 rounded-full text-xs font-semibold ${getStatusColor(selectedOrder.status)}`}
                    >
                      {selectedOrder.status}
                    </span>
                  </div>
                  {selectedOrder.created_at && (
                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        Order Time
                      </p>
                      <p className="font-semibold text-sm text-gray-900 dark:text-white">
                        {formatDate(selectedOrder.created_at, true)}
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* User Info */}
              <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-3 md:p-4">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2 text-sm md:text-base">
                  <User className="w-4 h-4" />
                  User Information
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                      Full Name
                    </p>
                    <p className="font-semibold text-gray-900 dark:text-white text-sm md:text-base">
                      {selectedOrder.user?.full_name}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                      Email
                    </p>
                    <p className="text-xs md:text-sm text-gray-900 dark:text-white break-all">
                      {selectedOrder.user?.email}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                      Phone
                    </p>
                    <p className="text-sm text-gray-900 dark:text-white">
                      {selectedOrder.user?.phone_number}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                      Balance
                    </p>
                    <p className="font-semibold text-gray-900 dark:text-white text-sm md:text-base">
                      {formatNaira(selectedOrder.user?.balance)}
                    </p>
                  </div>
                </div>
              </div>

              {/* Server Info */}
              <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-3 md:p-4">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2 text-sm md:text-base">
                  <Server className="w-4 h-4" />
                  Server Information
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                      Server Name
                    </p>
                    <p className="font-semibold text-gray-900 dark:text-white text-sm md:text-base">
                      {selectedOrder.server?.name}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                      Service Type
                    </p>
                    <p className="text-xs md:text-sm text-gray-900 dark:text-white">
                      {selectedOrder.server_service}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                      Server Balance
                    </p>
                    <p className="font-semibold text-gray-900 dark:text-white text-sm md:text-base">
                      {formatNaira(
                        parseFloat(selectedOrder.server?.balance || 0),
                      )}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                      Server Status
                    </p>
                    <span
                      className={`inline-block px-2 py-1 rounded-full text-xs font-semibold ${
                        selectedOrder.server?.status === "active"
                          ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                          : "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
                      }`}
                    >
                      {selectedOrder.server?.status}
                    </span>
                  </div>
                </div>
              </div>

              {/* Service Details */}
              <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-3 md:p-4">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2 text-sm md:text-base">
                  <Globe className="w-4 h-4" />
                  Service Details
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                      Service Name
                    </p>
                    <p className="font-semibold text-gray-900 dark:text-white text-sm md:text-base">
                      {selectedOrder.service_name}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                      Country
                    </p>
                    <p className="text-sm text-gray-900 dark:text-white">
                      {selectedOrder.country_name}
                    </p>
                  </div>
                  <div className="sm:col-span-2">
                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                      Phone Number
                    </p>
                    <p className="font-mono text-base md:text-lg font-semibold text-gray-900 dark:text-white">
                      {selectedOrder.number}
                    </p>
                  </div>
                  {selectedOrder.otp && (
                    <div className="sm:col-span-2">
                      <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                        OTP Code
                      </p>
                      <p className="font-mono text-xl md:text-2xl font-bold text-primary-purple">
                        {selectedOrder.otp}
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Financial Details */}
              <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-3 md:p-4">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2 text-sm md:text-base">
                  <TrendingUp className="w-4 h-4" />
                  Financial Details
                </h3>
                <div className="grid grid-cols-3 gap-3 md:gap-4">
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                      Cost
                    </p>
                    <p className="font-bold text-gray-900 dark:text-white text-sm md:text-base">
                      {formatNaira(parseFloat(selectedOrder.cost))}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                      API Cost
                    </p>
                    <p className="font-bold text-blue-600 dark:text-blue-400 text-sm md:text-base">
                      {formatNaira(parseFloat(selectedOrder.api_cost))}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                      Profit
                    </p>
                    <p className="font-bold text-green-600 dark:text-green-400 text-sm md:text-base">
                      {formatNaira(parseFloat(selectedOrder.profit))}
                    </p>
                  </div>
                </div>
              </div>

              {/* Timestamps */}
              <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-3 md:p-4">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2 text-sm md:text-base">
                  <Calendar className="w-4 h-4" />
                  Timestamps
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                      Created At
                    </p>
                    <p className="text-xs md:text-sm text-gray-900 dark:text-white">
                      {formatDate(selectedOrder.created_at, true)}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                      Updated At
                    </p>
                    <p className="text-xs md:text-sm text-gray-900 dark:text-white">
                      {formatDate(selectedOrder.updated_at, true)}
                    </p>
                  </div>
                  {selectedOrder.expire_at && (
                    <div className="sm:col-span-2">
                      <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                        Expires At
                      </p>
                      <p className="text-xs md:text-sm text-gray-900 dark:text-white">
                        {formatDate(selectedOrder.expire_at, true)}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="sticky bottom-0 bg-white dark:bg-gray-800 p-4 md:p-6 border-t border-gray-200 dark:border-gray-700">
              <button
                onClick={() => {
                  setShowDetailsModal(false);
                  setSelectedOrder(null);
                }}
                className="w-full px-4 py-3 bg-primary-purple text-white rounded-xl font-semibold hover:bg-[#7030E0] transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes slideUp {
          from {
            transform: translateY(100%);
          }
          to {
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}
