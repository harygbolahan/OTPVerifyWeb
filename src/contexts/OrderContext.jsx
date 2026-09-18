import { createContext, useContext, useState, useCallback } from "react";
import { useToast } from "./ToastContext";
import { apiClient } from "../lib/api";

const OrderContext = createContext(null);

export const useOrders = () => {
  const context = useContext(OrderContext);
  if (!context) {
    throw new Error("useOrders must be used within OrderProvider");
  }
  return context;
};

export const OrderProvider = ({ children }) => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const { success, error: showError } = useToast();

  // Fetch all servers
  const fetchServers = useCallback(async () => {
    try {
      setLoading(true);
      const response = await apiClient.get("/user/service/servers");
      return response;
    } catch (err) {
      showError(err.message || "Failed to fetch servers");
      return [];
    } finally {
      setLoading(false);
    }
  }, [showError]);

  // Fetch countries for a specific server
  const fetchCountries = useCallback(
    async (serverId) => {
      try {
        setLoading(true);
        const response = await apiClient.get(
          `/user/service/${serverId}/countries`,
        );
        return response;
      } catch (err) {
        showError(err.message || "Failed to fetch countries");
        return null;
      } finally {
        setLoading(false);
      }
    },
    [showError],
  );

  // Fetch services for a specific server
  const fetchServices = useCallback(
    async (serverId, provider = null) => {
      try {
        setLoading(true);
        let url = `/user/service/${serverId}/services`;

        // Server 3, 5, and 7 support provider/country filtering
        if (provider && (serverId === 3 || serverId === 5 || serverId === 7)) {
          url += `?provider=${encodeURIComponent(provider)}`;
        }

        const response = await apiClient.get(url);
        return response;
      } catch (err) {
        showError(err.message || "Failed to fetch services");
        return null;
      } finally {
        setLoading(false);
      }
    },
    [showError],
  );

  // Fetch provider for a specific server
  const fetchProvider = useCallback(
    async (serverId, country = null, service = null) => {
      try {
        setLoading(true);

        // Server 3: Get provider options (swift/all_countries)
        if (serverId === 3) {
          const response = await apiClient.get(
            `/user/service/${serverId}/provider`,
          );
          return response;
        }

        // Server 5: Get providers based on country and service
        if (serverId === 5 && country && service) {
          const response = await apiClient.get(
            `/user/service/${serverId}/provider?country=${country}&service=${service}`,
          );
          return response;
        }

        return null;
      } catch (err) {
        showError(err.message || "Failed to fetch providers");
        return null;
      } finally {
        setLoading(false);
      }
    },
    [showError],
  );

  // Get price for country and service
  const getPrice = useCallback(
    async (serverId, countryCode, serviceCode, provider = null) => {
      try {
        setLoading(true);
        const payload = {
          country: countryCode || "0",
          service: serviceCode,
        };

        // Server 5 requires provider in price request
        if (serverId === 5 && provider) {
          payload.provider = provider;
        }

        const response = await apiClient.post(
          `/user/service/${serverId}/price`,
          payload,
        );

        // Check if the response indicates an error
        if (response.status === "error") {
          showError(response.message || "Service unavailable");
          return null;
        }

        return response;
      } catch (err) {
        showError(err.message || "Failed to fetch price");
        return null;
      } finally {
        setLoading(false);
      }
    },
    [showError],
  );

  // Fetch all orders/numbers
  const fetchOrders = useCallback(async () => {
    try {
      setLoading(true);
      const response = await apiClient.get("/user/service/numbers");
      const safeOrders = Array.isArray(response)
        ? response
        : Array.isArray(response?.numbers)
        ? response.numbers
        : Array.isArray(response?.orders)
        ? response.orders
        : Array.isArray(response?.data)
        ? response.data
        : [];
      setOrders(safeOrders);
      return safeOrders;
    } catch (err) {
      showError(err.message || "Failed to fetch orders");
      setOrders([]);
      return [];
    } finally {
      setLoading(false);
    }
  }, [showError]);

  // Purchase a number
  const purchaseNumber = useCallback(
    async (serverId, countryCode, serviceCode, provider = null) => {
      try {
        setLoading(true);
        const payload = {
          country: countryCode,
          service: serviceCode,
        };

        // Server 5 requires provider in purchase request
        if (serverId === 5 && provider) {
          payload.provider = provider;
        }

        const response = await apiClient.post(
          `/user/service/${serverId}/purchase`,
          payload,
        );

        // Check if the response indicates an error
        if (response.status === "error") {
          showError(response.message || "Failed to purchase number");
          return null;
        }

        if (response.status === "success") {
          success("Number purchased successfully!");
          // Refresh orders list
          await fetchOrders();
          return response;
        }
        return null;
      } catch (err) {
        showError(err.message || "Failed to purchase number");
        return null;
      } finally {
        setLoading(false);
      }
    },
    [showError, success, fetchOrders],
  );

  // Get OTP for a number
  const getNumberOTP = useCallback(
    async (number) => {
      try {
        const response = await apiClient.post("/user/service/number/otp", {
          number,
        });

        // Check if the response indicates an error
        if (response.status === "error") {
          showError(response.message || "No OTP received yet");
          return null;
        }

        if (response.otp) {
          success("OTP received!");
          // Refresh orders to update the OTP
          await fetchOrders();
          // Return the full response which should contain the updated order data
          return response;
        }

        showError("No OTP received yet");
        return null;
      } catch (err) {
        showError(err.message || "No OTP received yet");
        return null;
      }
    },
    [showError, success, fetchOrders],
  );

  // Cancel an order
  const cancelOrder = useCallback(
    async (serverId, numberOrderId) => {
      try {
        setLoading(true);
        const response = await apiClient.post(
          `/user/service/${serverId}/cancel`,
          {
            number_order_id: numberOrderId,
          },
        );

        // Check if the response indicates an error
        if (response.status === "error") {
          showError(response.message || "Failed to cancel order");
          return null;
        }

        if (response.status === "success") {
          success("Order cancelled successfully");
          // Refresh orders list
          await fetchOrders();
          return response;
        }
        return null;
      } catch (err) {
        showError(err.message || "Failed to cancel order");
        return null;
      } finally {
        setLoading(false);
      }
    },
    [showError, success, fetchOrders],
  );

  const value = {
    orders,
    loading,
    fetchServers,
    fetchCountries,
    fetchServices,
    fetchProvider,
    getPrice,
    purchaseNumber,
    fetchOrders,
    getNumberOTP,
    cancelOrder,
  };

  return (
    <OrderContext.Provider value={value}>{children}</OrderContext.Provider>
  );
};
