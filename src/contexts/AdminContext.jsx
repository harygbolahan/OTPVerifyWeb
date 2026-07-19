import { createContext, useContext, useState, useCallback } from "react";
import { apiClient, APIError } from "../lib/api";
import { useToast } from "./ToastContext";

const AdminContext = createContext(null);

export const useAdmin = () => {
  const context = useContext(AdminContext);
  if (!context) {
    throw new Error("useAdmin must be used within AdminProvider");
  }
  return context;
};

export const AdminProvider = ({ children }) => {
  const { error: showError } = useToast();
  const [dashboardStats, setDashboardStats] = useState(null);
  const [users, setUsers] = useState(null);
  const [orders, setOrders] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch dashboard statistics
  const fetchDashboardStats = useCallback(
    async (dateRange = null) => {
      try {
        setLoading(true);
        setError(null);

        console.log("AdminContext: Fetching dashboard stats...");

        let endpoint = "/admin/dashboard";
        if (dateRange?.from && dateRange?.to) {
          // Format dates to include time for proper API filtering
          const fromDate = `${dateRange.from}T00:00:00.000000Z`;
          const toDate = `${dateRange.to}T23:59:59.999999Z`;

          const params = new URLSearchParams({
            from: fromDate,
            to: toDate,
          });
          endpoint = `${endpoint}?${params.toString()}`;
          console.log("AdminContext: Filtering with date range:", {
            from: fromDate,
            to: toDate,
          });
        }

        const response = await apiClient.get(endpoint);
        console.log("AdminContext: Dashboard stats response:", response);

        setDashboardStats(response);

        return { success: true, data: response };
      } catch (error) {
        console.error("AdminContext: Dashboard stats fetch error:", error);
        const errorMessage =
          error instanceof APIError
            ? error.message
            : "Failed to fetch dashboard statistics";
        setError(errorMessage);
        showError(errorMessage);
        return { success: false, error: errorMessage };
      } finally {
        setLoading(false);
      }
    },
    [showError],
  );

  // Fetch all users
  const fetchUsers = useCallback(
    async (page = 1, search = "") => {
      try {
        setLoading(true);
        setError(null);

        console.log("AdminContext: Fetching users...", { page, search });

        let endpoint = `/admin/users?page=${page}`;
        if (search) {
          endpoint += `&search=${encodeURIComponent(search)}`;
        }
        
        const response = await apiClient.get(endpoint);
        console.log("AdminContext: Users response:", response);

        setUsers(response);

        return { success: true, data: response };
      } catch (error) {
        console.error("AdminContext: Users fetch error:", error);
        const errorMessage =
          error instanceof APIError ? error.message : "Failed to fetch users";
        setError(errorMessage);
        showError(errorMessage);
        return { success: false, error: errorMessage };
      } finally {
        setLoading(false);
      }
    },
    [showError],
  );

  // Fetch single user by ID
  const fetchUserById = useCallback(
    async (userId, silent = false) => {
      try {
        if (!silent) setLoading(true);
        setError(null);

        console.log("AdminContext: Fetching user by ID:", userId);

        const response = await apiClient.get(`/admin/users/${userId}`);
        console.log("AdminContext: User details response:", response);

        return { success: true, data: response };
      } catch (error) {
        console.error("AdminContext: User fetch error:", error);
        const errorMessage =
          error instanceof APIError
            ? error.message
            : "Failed to fetch user details";
        setError(errorMessage);
        showError(errorMessage);
        return { success: false, error: errorMessage };
      } finally {
        if (!silent) setLoading(false);
      }
    },
    [showError],
  );

  // Update user
  const updateUser = useCallback(
    async (userId, userData) => {
      try {
        setLoading(true);
        setError(null);

        console.log("AdminContext: Updating user:", userId, userData);

        const response = await apiClient.post(
          `/admin/users/${userId}`,
          userData,
        );
        console.log("AdminContext: Update user response:", response);

        // Refresh users list
        await fetchUsers();

        return { success: true, message: response.message };
      } catch (error) {
        console.error("AdminContext: User update error:", error);
        const errorMessage =
          error instanceof APIError ? error.message : "Failed to update user";
        setError(errorMessage);
        showError(errorMessage);
        return { success: false, error: errorMessage };
      } finally {
        setLoading(false);
      }
    },
    [showError, fetchUsers],
  );

  // Delete user
  const deleteUser = useCallback(
    async (userId) => {
      try {
        setLoading(true);
        setError(null);

        console.log("AdminContext: Deleting user:", userId);

        const response = await apiClient.delete(`/admin/users/${userId}`);
        console.log("AdminContext: Delete user response:", response);

        // Refresh users list
        await fetchUsers();

        return { success: true, message: response.message };
      } catch (error) {
        console.error("AdminContext: User delete error:", error);
        const errorMessage =
          error instanceof APIError ? error.message : "Failed to delete user";
        setError(errorMessage);
        showError(errorMessage);
        return { success: false, error: errorMessage };
      } finally {
        setLoading(false);
      }
    },
    [showError, fetchUsers],
  );

  // Fetch all orders
  const fetchOrders = useCallback(async (page = 1, search = "", status = "") => {
    try {
      setLoading(true);
      setError(null);

      console.log("AdminContext: Fetching orders...", { page, search, status });

      let endpoint = `/admin/numbers?page=${page}`;
      if (search) {
        endpoint += `&search=${encodeURIComponent(search)}`;
      }
      if (status) {
        endpoint += `&status=${encodeURIComponent(status)}`;
      }

      const response = await apiClient.get(endpoint);
      console.log("AdminContext: Orders response:", response);

      setOrders(response);

      return { success: true, data: response };
    } catch (error) {
      console.error("AdminContext: Orders fetch error:", error);
      const errorMessage =
        error instanceof APIError ? error.message : "Failed to fetch orders";
      setError(errorMessage);
      showError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  }, [showError]);

  // Fetch single order by ID
  const fetchOrderById = useCallback(
    async (orderId) => {
      try {
        setLoading(true);
        setError(null);

        console.log("AdminContext: Fetching order by ID:", orderId);

        const response = await apiClient.get(`/admin/numbers/${orderId}`);
        console.log("AdminContext: Order details response:", response);

        return { success: true, data: response };
      } catch (error) {
        console.error("AdminContext: Order fetch error:", error);
        const errorMessage =
          error instanceof APIError
            ? error.message
            : "Failed to fetch order details";
        setError(errorMessage);
        showError(errorMessage);
        return { success: false, error: errorMessage };
      } finally {
        setLoading(false);
      }
    },
    [showError],
  );

  // Get OTP for a number
  const getNumberOtp = useCallback(
    async (number) => {
      try {
        setLoading(true);
        setError(null);

        console.log("AdminContext: Getting OTP for number:", number);

        const response = await apiClient.post("/admin/numbers/otp", { number });
        console.log("AdminContext: OTP response:", response);

        return { success: true, data: response };
      } catch (error) {
        console.error("AdminContext: OTP fetch error:", error);
        const errorMessage =
          error instanceof APIError ? error.message : "Failed to get OTP";
        setError(errorMessage);
        showError(errorMessage);
        return { success: false, error: errorMessage };
      } finally {
        setLoading(false);
      }
    },
    [showError],
  );

  // Cancel order
  const cancelOrder = useCallback(
    async (orderId, numberOrderId, serverId) => {
      try {
        setLoading(true);
        setError(null);

        console.log("AdminContext: Cancelling order:", orderId, numberOrderId, serverId);

        const response = await apiClient.post(
          `/admin/numbers/cancel/${serverId}`,
          {
            number_order_id: numberOrderId,
          },
        );
        console.log("AdminContext: Cancel order response:", response);

        // Refresh orders list
        await fetchOrders();

        return {
          success: true,
          message: response.data?.message || "Order cancelled successfully",
        };
      } catch (error) {
        console.error("AdminContext: Order cancel error:", error);
        const errorMessage =
          error instanceof APIError ? error.message : "Failed to cancel order";
        setError(errorMessage);
        showError(errorMessage);
        return { success: false, error: errorMessage };
      } finally {
        setLoading(false);
      }
    },
    [showError, fetchOrders],
  );

  // Fetch settings
  const fetchSettings = useCallback(
    async (key = null) => {
      try {
        setLoading(true);
        setError(null);

        console.log("AdminContext: Fetching settings:", key);

        const endpoint = key ? `/admin/settings/${key}` : "/admin/settings";
        const response = await apiClient.get(endpoint);
        console.log("AdminContext: Settings response:", response);

        return { success: true, data: response };
      } catch (error) {
        console.error("AdminContext: Settings fetch error:", error);
        const errorMessage =
          error instanceof APIError
            ? error.message
            : "Failed to fetch settings";
        setError(errorMessage);
        showError(errorMessage);
        return { success: false, error: errorMessage };
      } finally {
        setLoading(false);
      }
    },
    [showError],
  );

  // Update settings
  const updateSettings = useCallback(
    async (settingsData) => {
      try {
        setLoading(true);
        setError(null);

        console.log("AdminContext: Updating settings:", settingsData);

        const response = await apiClient.post("/admin/settings", settingsData);
        console.log("AdminContext: Update settings response:", response);

        return { success: true, message: response.message };
      } catch (error) {
        console.error("AdminContext: Settings update error:", error);
        const errorMessage =
          error instanceof APIError
            ? error.message
            : "Failed to update settings";
        setError(errorMessage);
        showError(errorMessage);
        return { success: false, error: errorMessage };
      } finally {
        setLoading(false);
      }
    },
    [showError],
  );

  // Fetch notifications
  const fetchNotifications = useCallback(
    async (page = 1) => {
      try {
        setLoading(true);
        setError(null);

        console.log("AdminContext: Fetching notifications...");

        const endpoint = `/admin/notifications?page=${page}`;
        const response = await apiClient.get(endpoint);
        console.log("AdminContext: Notifications response:", response);

        return { success: true, data: response };
      } catch (error) {
        console.error("AdminContext: Notifications fetch error:", error);
        const errorMessage =
          error instanceof APIError
            ? error.message
            : "Failed to fetch notifications";
        setError(errorMessage);
        showError(errorMessage);
        return { success: false, error: errorMessage };
      } finally {
        setLoading(false);
      }
    },
    [showError],
  );

  // Create notification
  const createNotification = useCallback(
    async (notificationData) => {
      try {
        setLoading(true);
        setError(null);

        console.log("AdminContext: Creating notification:", notificationData);

        const response = await apiClient.post(
          "/admin/notifications",
          notificationData,
        );
        console.log("AdminContext: Create notification response:", response);

        return {
          success: true,
          message: response.message,
          data: response.data,
        };
      } catch (error) {
        console.error("AdminContext: Notification create error:", error);
        const errorMessage =
          error instanceof APIError
            ? error.message
            : "Failed to create notification";
        setError(errorMessage);
        showError(errorMessage);
        return { success: false, error: errorMessage };
      } finally {
        setLoading(false);
      }
    },
    [showError],
  );

  // Update notification
  const updateNotification = useCallback(
    async (notificationId, notificationData) => {
      try {
        setLoading(true);
        setError(null);

        console.log(
          "AdminContext: Updating notification:",
          notificationId,
          notificationData,
        );

        const response = await apiClient.put(
          `/admin/notifications/${notificationId}`,
          notificationData,
        );
        console.log("AdminContext: Update notification response:", response);

        return { success: true, data: response };
      } catch (error) {
        console.error("AdminContext: Notification update error:", error);
        const errorMessage =
          error instanceof APIError
            ? error.message
            : "Failed to update notification";
        setError(errorMessage);
        showError(errorMessage);
        return { success: false, error: errorMessage };
      } finally {
        setLoading(false);
      }
    },
    [showError],
  );

  // Delete notification
  const deleteNotification = useCallback(
    async (notificationId) => {
      try {
        setLoading(true);
        setError(null);

        console.log("AdminContext: Deleting notification:", notificationId);

        const response = await apiClient.delete(
          `/admin/notifications/${notificationId}`,
        );
        console.log("AdminContext: Delete notification response:", response);

        return { success: true, message: response.message };
      } catch (error) {
        console.error("AdminContext: Notification delete error:", error);
        const errorMessage =
          error instanceof APIError
            ? error.message
            : "Failed to delete notification";
        setError(errorMessage);
        showError(errorMessage);
        return { success: false, error: errorMessage };
      } finally {
        setLoading(false);
      }
    },
    [showError],
  );

  // Fetch all servers
  const fetchServers = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      console.log("AdminContext: Fetching servers...");

      const response = await apiClient.get("/admin/servers");
      console.log("AdminContext: Servers response:", response);

      return { success: true, data: response };
    } catch (error) {
      console.error("AdminContext: Servers fetch error:", error);
      const errorMessage =
        error instanceof APIError ? error.message : "Failed to fetch servers";
      setError(errorMessage);
      showError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  }, [showError]);

  // Fetch single server by ID
  const fetchServerById = useCallback(
    async (serverId) => {
      try {
        setLoading(true);
        setError(null);

        console.log("AdminContext: Fetching server by ID:", serverId);

        const response = await apiClient.get(`/admin/servers/${serverId}`);
        console.log("AdminContext: Server details response:", response);

        return { success: true, data: response };
      } catch (error) {
        console.error("AdminContext: Server fetch error:", error);
        const errorMessage =
          error instanceof APIError
            ? error.message
            : "Failed to fetch server details";
        setError(errorMessage);
        showError(errorMessage);
        return { success: false, error: errorMessage };
      } finally {
        setLoading(false);
      }
    },
    [showError],
  );

  // Fetch server countries
  const fetchServerCountries = useCallback(
    async (serverId) => {
      try {
        setLoading(true);
        setError(null);

        console.log("AdminContext: Fetching countries for server:", serverId);

        const response = await apiClient.get(
          `/admin/servers/${serverId}/countries`,
        );
        console.log("AdminContext: Server countries response:", response);

        return { success: true, data: response };
      } catch (error) {
        console.error("AdminContext: Server countries fetch error:", error);
        const errorMessage =
          error instanceof APIError
            ? error.message
            : "Failed to fetch server countries";
        setError(errorMessage);
        showError(errorMessage);
        return { success: false, error: errorMessage };
      } finally {
        setLoading(false);
      }
    },
    [showError],
  );

  // Fetch server services
  const fetchServerServices = useCallback(
    async (serverId) => {
      try {
        setLoading(true);
        setError(null);

        console.log("AdminContext: Fetching services for server:", serverId);

        const response = await apiClient.get(
          `/admin/servers/${serverId}/services`,
        );
        console.log("AdminContext: Server services response:", response);

        return { success: true, data: response };
      } catch (error) {
        console.error("AdminContext: Server services fetch error:", error);
        const errorMessage =
          error instanceof APIError
            ? error.message
            : "Failed to fetch server services";
        setError(errorMessage);
        showError(errorMessage);
        return { success: false, error: errorMessage };
      } finally {
        setLoading(false);
      }
    },
    [showError],
  );

  // Update server
  const updateServer = useCallback(
    async (serverId, serverData) => {
      try {
        setLoading(true);
        setError(null);

        console.log("AdminContext: Updating server:", serverId, serverData);

        const response = await apiClient.put(
          `/admin/servers/${serverId}`,
          serverData,
        );
        console.log("AdminContext: Update server response:", response);

        return {
          success: true,
          message: response.message,
          data: response.data,
        };
      } catch (error) {
        console.error("AdminContext: Server update error:", error);
        const errorMessage =
          error instanceof APIError ? error.message : "Failed to update server";
        setError(errorMessage);
        showError(errorMessage);
        return { success: false, error: errorMessage };
      } finally {
        setLoading(false);
      }
    },
    [showError],
  );

  // Update server status
  const updateServerStatus = useCallback(
    async (serverId, status) => {
      try {
        setLoading(true);
        setError(null);

        console.log("AdminContext: Updating server status:", serverId, status);

        const response = await apiClient.put(
          `/admin/servers/${serverId}/status`,
          { status },
        );
        console.log("AdminContext: Update server status response:", response);

        return {
          success: true,
          message: response.message,
          data: response.data,
        };
      } catch (error) {
        console.error("AdminContext: Server status update error:", error);
        const errorMessage =
          error instanceof APIError
            ? error.message
            : "Failed to update server status";
        setError(errorMessage);
        showError(errorMessage);
        return { success: false, error: errorMessage };
      } finally {
        setLoading(false);
      }
    },
    [showError],
  );

  // Refresh server balance
  const refreshServerBalance = useCallback(
    async (serverId) => {
      try {
        setLoading(true);
        setError(null);

        console.log("AdminContext: Refreshing server balance:", serverId);

        const response = await apiClient.get(
          `/admin/servers/${serverId}/balance`,
        );
        console.log("AdminContext: Refresh server balance response:", response);

        return {
          success: true,
          message: response.message,
          data: response,
        };
      } catch (error) {
        console.error("AdminContext: Server balance refresh error:", error);
        const errorMessage =
          error instanceof APIError
            ? error.message
            : "Failed to refresh server balance";
        setError(errorMessage);
        showError(errorMessage);
        return { success: false, error: errorMessage };
      } finally {
        setLoading(false);
      }
    },
    [showError],
  );

  // Sync server countries
  const syncServerCountries = useCallback(
    async (serverId) => {
      try {
        setLoading(true);
        setError(null);

        console.log("AdminContext: Syncing server countries:", serverId);

        const response = await apiClient.get(
          `/admin/servers/${serverId}/countries/sync`,
        );
        console.log("AdminContext: Sync server countries response:", response);

        return {
          success: true,
          message: response.message || "Server countries synced successfully",
        };
      } catch (error) {
        console.error("AdminContext: Server countries sync error:", error);
        const errorMessage =
          error instanceof APIError
            ? error.message
            : "Failed to sync server countries";
        setError(errorMessage);
        showError(errorMessage);
        return { success: false, error: errorMessage };
      } finally {
        setLoading(false);
      }
    },
    [showError],
  );

  // Sync server services
  const syncServerServices = useCallback(
    async (serverId) => {
      try {
        setLoading(true);
        setError(null);

        console.log("AdminContext: Syncing server services:", serverId);

        const response = await apiClient.get(
          `/admin/servers/${serverId}/services/sync`,
        );
        console.log("AdminContext: Sync server services response:", response);

        return {
          success: true,
          message: response.message || "Server services synced successfully",
        };
      } catch (error) {
        console.error("AdminContext: Server services sync error:", error);
        const errorMessage =
          error instanceof APIError
            ? error.message
            : "Failed to sync server services";
        setError(errorMessage);
        showError(errorMessage);
        return { success: false, error: errorMessage };
      } finally {
        setLoading(false);
      }
    },
    [showError],
  );

  // Fetch all transactions
  const fetchTransactions = useCallback(
    async (dateRange = null, page = 1, perPage = 200, search = "") => {
      try {
        setLoading(true);
        setError(null);

        console.log("AdminContext: Fetching transactions...", { page, search });

        let endpoint = `/admin/transactions?page=${page}&per_page=${perPage}`;

        if (search) {
          endpoint += `&search=${encodeURIComponent(search)}`;
        }

        if (dateRange?.from && dateRange?.to) {
          const fromDate = `${dateRange.from}T00:00:00.000000Z`;
          const toDate = `${dateRange.to}T23:59:59.999999Z`;
          endpoint += `&from=${encodeURIComponent(fromDate)}&to=${encodeURIComponent(toDate)}`;
          console.log("AdminContext: Filtering transactions with date range:", {
            from: fromDate,
            to: toDate,
          });
        }

        const response = await apiClient.get(endpoint);
        console.log("AdminContext: Transactions response:", response);

        return { success: true, data: response };
      } catch (error) {
        console.error("AdminContext: Transactions fetch error:", error);
        const errorMessage =
          error instanceof APIError
            ? error.message
            : "Failed to fetch transactions";
        setError(errorMessage);
        showError(errorMessage);
        return { success: false, error: errorMessage };
      } finally {
        setLoading(false);
      }
    },
    [showError],
  );

  // Fetch sales analysis
  const fetchSalesAnalysis = useCallback(
    async (dateRange = null) => {
      try {
        setLoading(true);
        setError(null);

        console.log("AdminContext: Fetching sales analysis...");

        let endpoint = "/admin/analysis";

        if (dateRange?.from && dateRange?.to) {
          const fromDate = `${dateRange.from}T00:00:00.000000Z`;
          const toDate = `${dateRange.to}T23:59:59.999999Z`;
          const params = new URLSearchParams({
            from: fromDate,
            to: toDate,
          });
          endpoint = `${endpoint}?${params.toString()}`;
          console.log(
            "AdminContext: Filtering sales analysis with date range:",
            {
              from: fromDate,
              to: toDate,
            },
          );
        }

        const response = await apiClient.get(endpoint);
        console.log("AdminContext: Sales analysis response:", response);

        return { success: true, data: response };
      } catch (error) {
        console.error("AdminContext: Sales analysis fetch error:", error);
        const errorMessage =
          error instanceof APIError
            ? error.message
            : "Failed to fetch sales analysis";
        setError(errorMessage);
        showError(errorMessage);
        return { success: false, error: errorMessage };
      } finally {
        setLoading(false);
      }
    },
    [showError],
  );

  // Fetch all tutorials
  const fetchTutorials = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      console.log("AdminContext: Fetching tutorials...");

      const response = await apiClient.get("/admin/tutorials");
      console.log("AdminContext: Tutorials response:", response);

      return { success: true, data: response.tutorials || [] };
    } catch (error) {
      console.error("AdminContext: Tutorials fetch error:", error);
      const errorMessage =
        error instanceof APIError ? error.message : "Failed to fetch tutorials";
      setError(errorMessage);
      showError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  }, [showError]);

  // Create tutorial
  const createTutorial = useCallback(
    async (tutorialData) => {
      try {
        setLoading(true);
        setError(null);

        console.log("AdminContext: Creating tutorial:", tutorialData);

        const response = await apiClient.post("/admin/tutorials", tutorialData);
        console.log("AdminContext: Create tutorial response:", response);

        return {
          success: true,
          message: response.message || "Tutorial created successfully",
          data: response.tutorial,
        };
      } catch (error) {
        console.error("AdminContext: Tutorial create error:", error);
        const errorMessage =
          error instanceof APIError
            ? error.message
            : "Failed to create tutorial";
        setError(errorMessage);
        showError(errorMessage);
        return { success: false, error: errorMessage };
      } finally {
        setLoading(false);
      }
    },
    [showError],
  );

  // Delete tutorial
  const deleteTutorial = useCallback(
    async (tutorialId) => {
      try {
        setLoading(true);
        setError(null);

        console.log("AdminContext: Deleting tutorial:", tutorialId);

        const response = await apiClient.delete(
          `/admin/tutorials/${tutorialId}`,
        );
        console.log("AdminContext: Delete tutorial response:", response);

        return {
          success: true,
          message: response.message || "Tutorial deleted successfully",
        };
      } catch (error) {
        console.error("AdminContext: Tutorial delete error:", error);
        const errorMessage =
          error instanceof APIError
            ? error.message
            : "Failed to delete tutorial";
        setError(errorMessage);
        showError(errorMessage);
        return { success: false, error: errorMessage };
      } finally {
        setLoading(false);
      }
    },
    [showError],
  );

  // Manual credit/debit wallet
  const manualCreditDebit = useCallback(
    async (walletData) => {
      try {
        setLoading(true);
        setError(null);

        console.log("AdminContext: Processing manual credit/debit:", walletData);

        const response = await apiClient.post("/admin/manual-credit", walletData);
        console.log("AdminContext: Manual credit/debit response:", response);

        return { success: true, message: response.message };
      } catch (error) {
        console.error("AdminContext: Manual credit/debit error:", error);
        const errorMessage =
          error instanceof APIError
            ? error.message
            : "Failed to process wallet transaction";
        setError(errorMessage);
        showError(errorMessage);
        return { success: false, error: errorMessage };
      } finally {
        setLoading(false);
      }
    },
    [showError],
  );

  // Fetch admin assistants and available routes
  const fetchAdminAssists = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await apiClient.get("/admin/assist");
      return { success: true, data: response };
    } catch (error) {
      const errorMessage = error instanceof APIError ? error.message : "Failed to fetch admin assistants";
      setError(errorMessage);
      showError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  }, [showError]);

  // Fetch registration analysis (Nigeria time)
  const fetchRegistrationAnalysis = useCallback(
    async (month = null, year = null) => {
      try {
        setLoading(true);
        setError(null);

        console.log("AdminContext: Fetching registration analysis...", { month, year });

        let endpoint = "/admin/registration-analysis";
        const params = new URLSearchParams();
        if (month) params.append("month", month);
        if (year) params.append("year", year);

        const queryString = params.toString();
        if (queryString) {
          endpoint = `${endpoint}?${queryString}`;
        }

        const response = await apiClient.get(endpoint);
        console.log("AdminContext: Registration analysis response:", response);

        return response;
      } catch (error) {
        console.error("AdminContext: Registration analysis fetch error:", error);
        const errorMessage =
          error instanceof APIError
            ? error.message
            : "Failed to fetch registration analysis";
        setError(errorMessage);
        showError(errorMessage);
        return { success: false, error: errorMessage };
      } finally {
        setLoading(false);
      }
    },
    [showError],
  );

  // Update admin permissions/role/status
  const updateAdminPermissions = useCallback(async (userId, data) => {
    try {
      setLoading(true);
      setError(null);
      const response = await apiClient.post(`/admin/users/${userId}`, data);
      return { success: true, message: response.message, data: response.user };
    } catch (error) {
      const errorMessage = error instanceof APIError ? error.message : "Failed to update permissions";
      setError(errorMessage);
      showError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  }, [showError]);

  // ── Telegram Admin Functions ─────────────────────────────────────────────────

  const fetchTelegramSettings = useCallback(async () => {
    try {
      const res = await apiClient.get("/admin/telegram/settings");
      return { success: true, data: res };
    } catch (e) {
      return { success: false, error: e.message };
    }
  }, []);

  const saveTelegramSettings = useCallback(async (settings) => {
    try {
      await apiClient.post("/admin/telegram/settings", settings);
      return { success: true };
    } catch (e) {
      return { success: false, error: e.message };
    }
  }, []);

  const registerTelegramWebhook = useCallback(async () => {
    try {
      const res = await apiClient.post("/admin/telegram/webhook/register");
      return { success: true, data: res };
    } catch (e) {
      return { success: false, error: e.message };
    }
  }, []);

  const fetchTelegramTriggers = useCallback(async () => {
    try {
      const res = await apiClient.get("/admin/telegram/triggers");
      return { success: true, data: res };
    } catch (e) {
      return { success: false, error: e.message };
    }
  }, []);

  const addTelegramTrigger = useCallback(async (trigger) => {
    try {
      const res = await apiClient.post("/admin/telegram/triggers", trigger);
      return { success: true, data: res };
    } catch (e) {
      return { success: false, error: e.message };
    }
  }, []);

  const deleteTelegramTrigger = useCallback(async (id) => {
    try {
      await apiClient.delete(`/admin/telegram/triggers/${id}`);
      return { success: true };
    } catch (e) {
      return { success: false, error: e.message };
    }
  }, []);

  const sendTelegramBroadcast = useCallback(async (payload) => {
    try {
      const res = await apiClient.post("/admin/telegram/broadcast", payload);
      return { success: true, data: res };
    } catch (e) {
      return { success: false, error: e.message };
    }
  }, []);

  const scheduleTelegramBroadcast = useCallback(async (payload) => {
    try {
      const res = await apiClient.post("/admin/telegram/broadcast/schedule", payload);
      return { success: true, data: res };
    } catch (e) {
      return { success: false, error: e.message };
    }
  }, []);

  const fetchScheduledBroadcasts = useCallback(async () => {
    try {
      const res = await apiClient.get("/admin/telegram/broadcast/scheduled");
      return { success: true, data: res };
    } catch (e) {
      return { success: false, error: e.message };
    }
  }, []);

  const fetchTelegramSessions = useCallback(async (search = "") => {
    try {
      const url = search ? `/admin/telegram/live-support?search=${encodeURIComponent(search)}` : "/admin/telegram/live-support";
      const res = await apiClient.get(url);
      return { success: true, data: res };
    } catch (e) {
      return { success: false, error: e.message };
    }
  }, []);

  const fetchTelegramSession = useCallback(async (chatId) => {
    try {
      const res = await apiClient.get(`/admin/telegram/live-support/${encodeURIComponent(chatId)}`);
      return { success: true, data: res };
    } catch (e) {
      return { success: false, error: e.message };
    }
  }, []);

  const replyTelegramSession = useCallback(async (chatId, message) => {
    try {
      const res = await apiClient.post("/admin/telegram/live-support/reply", { chat_id: chatId, message });
      return { success: true, data: res };
    } catch (e) {
      return { success: false, error: e.message };
    }
  }, []);

  const toggleTelegramAgent = useCallback(async (chatId) => {
    try {
      const res = await apiClient.post("/admin/telegram/live-support/toggle-agent", { chat_id: chatId });
      return { success: true, data: res };
    } catch (e) {
      return { success: false, error: e.message };
    }
  }, []);

  const claimTelegramSession = useCallback(async (chatId) => {
    try {
      await apiClient.post("/admin/telegram/live-support/claim", { chat_id: chatId });
      return { success: true };
    } catch (e) {
      return { success: false, error: e.message };
    }
  }, []);

  const releaseTelegramSession = useCallback(async (chatId) => {
    try {
      await apiClient.post("/admin/telegram/live-support/release", { chat_id: chatId });
      return { success: true };
    } catch (e) {
      return { success: false, error: e.message };
    }
  }, []);

  const closeTelegramSession = useCallback(async (chatId, tag = "") => {
    try {
      await apiClient.post("/admin/telegram/live-support/close", { chat_id: chatId, tag });
      return { success: true };
    } catch (e) {
      return { success: false, error: e.message };
    }
  }, []);

  const toggleTelegramBlock = useCallback(async (chatId) => {
    try {
      const res = await apiClient.post("/admin/telegram/live-support/block", { chat_id: chatId });
      return { success: true, data: res };
    } catch (e) {
      return { success: false, error: e.message };
    }
  }, []);

  const fetchTelegramAnalytics = useCallback(async () => {
    try {
      const res = await apiClient.get("/admin/telegram/analytics");
      return { success: true, data: res };
    } catch (e) {
      return { success: false, error: e.message };
    }
  }, []);

  const value = {
    dashboardStats,
    users,
    orders,
    loading,
    error,
    fetchDashboardStats,
    fetchUsers,
    fetchUserById,
    updateUser,
    deleteUser,
    fetchOrders,
    fetchOrderById,
    getNumberOtp,
    cancelOrder,
    fetchSettings,
    updateSettings,
    fetchNotifications,
    createNotification,
    updateNotification,
    deleteNotification,
    fetchServers,
    fetchServerById,
    fetchServerCountries,
    fetchServerServices,
    updateServer,
    updateServerStatus,
    refreshServerBalance,
    syncServerCountries,
    syncServerServices,
    fetchTransactions,
    fetchSalesAnalysis,
    fetchRegistrationAnalysis,
    fetchTutorials,
    createTutorial,
    deleteTutorial,
    manualCreditDebit,
    fetchAdminAssists,
    updateAdminPermissions,
    // Telegram
    fetchTelegramSettings,
    saveTelegramSettings,
    registerTelegramWebhook,
    fetchTelegramTriggers,
    addTelegramTrigger,
    deleteTelegramTrigger,
    sendTelegramBroadcast,
    scheduleTelegramBroadcast,
    fetchScheduledBroadcasts,
    fetchTelegramSessions,
    fetchTelegramSession,
    replyTelegramSession,
    toggleTelegramAgent,
    claimTelegramSession,
    releaseTelegramSession,
    closeTelegramSession,
    toggleTelegramBlock,
    fetchTelegramAnalytics,
  };

  return (
    <AdminContext.Provider value={value}>{children}</AdminContext.Provider>
  );
};
