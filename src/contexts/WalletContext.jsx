import { createContext, useContext, useState, useCallback } from "react";
import { apiClient, APIError } from "../lib/api";

const WalletContext = createContext(null);

export const useWallet = () => {
  const context = useContext(WalletContext);
  if (!context) {
    throw new Error("useWallet must be used within WalletProvider");
  }
  return context;
};

export const WalletProvider = ({ children }) => {
  const [profile, setProfile] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [virtualAccounts, setVirtualAccounts] = useState([]);
  const [accountStatus, setAccountStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  // Fetch user profile
  const fetchProfile = useCallback(async () => {
    try {
      setLoading(true);
      const response = await apiClient.get("/user/profile");

      if (response.status) {
        setProfile(response.data);
        return { success: true, data: response.data };
      }

      return {
        success: false,
        error: response.message || "Failed to fetch profile",
      };
    } catch (error) {
      const errorMessage =
        error instanceof APIError ? error.message : "Failed to fetch profile";
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch transactions
  const fetchTransactions = useCallback(async () => {
    try {
      setLoading(true);
      const response = await apiClient.get("/user/transactions");

      if (response.status) {
        setTransactions(response.data || []);
        return { success: true, data: response.data };
      }

      return {
        success: false,
        error: response.message || "Failed to fetch transactions",
      };
    } catch (error) {
      const errorMessage =
        error instanceof APIError
          ? error.message
          : "Failed to fetch transactions";
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch virtual accounts
  const fetchVirtualAccounts = useCallback(async () => {
    try {
      setLoading(true);
      const response = await apiClient.get("/user/account/virtual");

      if (response.status) {
        setVirtualAccounts(response.data || []);
        return { success: true, data: response.data };
      }

      return {
        success: false,
        error: response.message || "Failed to fetch virtual accounts",
      };
    } catch (error) {
      const errorMessage =
        error instanceof APIError
          ? error.message
          : "Failed to fetch virtual accounts";
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch virtual account status
  const fetchAccountStatus = useCallback(async () => {
    try {
      setLoading(true);
      const response = await apiClient.get("/user/account/virtual/status");

      // The API returns the status data directly without a wrapper
      if (
        response &&
        (response.KudaStatus || response.PagaStatus || response.PalmpayStatus)
      ) {
        setAccountStatus(response);
        return { success: true, data: response };
      }

      return {
        success: false,
        error: "Failed to fetch account status",
      };
    } catch (error) {
      const errorMessage =
        error instanceof APIError
          ? error.message
          : "Failed to fetch account status";
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  }, []);

  // Create virtual account
  const createVirtualAccount = useCallback(
    async (bank) => {
      try {
        setLoading(true);
        const response = await apiClient.post("/user/account/virtual", {
          bank,
        });

        if (response.status) {
          // Refresh virtual accounts after creation
          await fetchVirtualAccounts();
          return {
            success: true,
            data: response.data,
            message: response.message,
          };
        }

        return {
          success: false,
          error: response.message || "Failed to create virtual account",
        };
      } catch (error) {
        const errorMessage =
          error instanceof APIError
            ? error.message
            : "Failed to create virtual account";
        return { success: false, error: errorMessage };
      } finally {
        setLoading(false);
      }
    },
    [fetchVirtualAccounts],
  );

  const value = {
    profile,
    transactions,
    virtualAccounts,
    accountStatus,
    loading,
    fetchProfile,
    fetchTransactions,
    fetchVirtualAccounts,
    fetchAccountStatus,
    createVirtualAccount,
  };

  return (
    <WalletContext.Provider value={value}>{children}</WalletContext.Provider>
  );
};
