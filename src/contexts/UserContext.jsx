import { createContext, useContext, useState, useEffect } from "react";
import { apiClient, APIError } from "../lib/api";
import { useAuth } from "./AuthContext";

const UserContext = createContext(null);

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error("useUser must be used within UserProvider");
  }
  return context;
};

export const UserProvider = ({ children }) => {
  const {
    isAuthenticated,
    user: authUser,
    updateUser: updateAuthUser,
    logout: authLogout,
  } = useAuth();
  const [profile, setProfile] = useState(null);
  const [referrals, setReferrals] = useState(null);
  const [supportLinks, setSupportLinks] = useState(null);
  const [transactions, setTransactions] = useState(null);
  const [notifications, setNotifications] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch user profile
  const fetchProfile = async () => {
    try {
      setLoading(true);
      setError(null);

      console.log("UserContext: Fetching profile...");

      const response = await apiClient.get("/user/account/profile");

      if (response.user) {
        setProfile(response.user);
        // Update auth context with latest user data
        updateAuthUser(response.user);
      }

      return { success: true, user: response.user };
    } catch (error) {
      console.error("UserContext: Profile fetch error:", error);
      const errorMessage =
        error instanceof APIError ? error.message : "Failed to fetch profile";
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  // Fetch notifications
  const fetchNotifications = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await apiClient.get("/user/notification");
      const items = Array.isArray(response?.notifications)
        ? response.notifications
        : [];
      setNotifications(items);

      return { success: true, data: items };
    } catch (error) {
      const errorMessage =
        error instanceof APIError
          ? error.message
          : "Failed to fetch notifications";
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  // Fetch tutorials
  const fetchTutorials = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await apiClient.get("/user/tutorials");
      const items = Array.isArray(response?.tutorials)
        ? response.tutorials
        : [];

      return { success: true, data: items };
    } catch (error) {
      const errorMessage =
        error instanceof APIError ? error.message : "Failed to fetch tutorials";
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  // Fetch referrals
  const fetchReferrals = async () => {
    try {
      setLoading(true);
      setError(null);

      console.log("UserContext: Fetching referrals...");
      console.log("UserContext: isAuthenticated:", isAuthenticated);

      const response = await apiClient.get("/user/account/referrals");
      console.log("UserContext: Referrals response:", response);
      setReferrals(response);

      return { success: true, data: response };
    } catch (error) {
      console.error("UserContext: Referrals fetch error:", error);
      const errorMessage =
        error instanceof APIError ? error.message : "Failed to fetch referrals";
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  // Fetch support links
  const fetchSupportLinks = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await apiClient.get("/user/account/support");
      setSupportLinks(response);

      return { success: true, data: response };
    } catch (error) {
      const errorMessage =
        error instanceof APIError
          ? error.message
          : "Failed to fetch support links";
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  // Fetch transactions
  const fetchTransactions = async () => {
    try {
      setLoading(true);
      setError(null);

      console.log("UserContext: Fetching transactions...");
      console.log("UserContext: isAuthenticated:", isAuthenticated);
      console.log("UserContext: authUser:", authUser);

      const response = await apiClient.get("/user/transactions");
      console.log("UserContext: Transactions response:", response);

      // The response is an array of transactions
      setTransactions(response);

      return { success: true, data: response };
    } catch (error) {
      console.error("UserContext: Transactions fetch error:", error);
      const errorMessage =
        error instanceof APIError
          ? error.message
          : "Failed to fetch transactions";
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  // Change password
  const changePassword = async (passwordData) => {
    try {
      setLoading(true);
      setError(null);

      const response = await apiClient.post("/user/account/password", {
        old_password: passwordData.old_password,
        password: passwordData.password,
        password_confirmation: passwordData.password_confirmation,
      });

      return { success: true, message: response.message };
    } catch (error) {
      const errorMessage =
        error instanceof APIError ? error.message : "Failed to change password";
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  // Delete account
  const deleteAccount = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await apiClient.post("/user/account/delete");

      // Clear all data and logout
      setProfile(null);
      setReferrals(null);
      setSupportLinks(null);
      setNotifications(null);
      authLogout();

      return { success: true, message: response.message };
    } catch (error) {
      const errorMessage =
        error instanceof APIError ? error.message : "Failed to delete account";
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  // Fetch API key
  const fetchApiKey = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await apiClient.get("/user/account/api");

      return { success: true, data: response.user };
    } catch (error) {
      const errorMessage =
        error instanceof APIError ? error.message : "Failed to fetch API key";
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  // Update API key (regenerate or update webhook)
  const updateApiKey = async (data) => {
    try {
      setLoading(true);
      setError(null);

      const response = await apiClient.post("/user/account/api", data);

      return { success: true, data: response.user };
    } catch (error) {
      const errorMessage =
        error instanceof APIError ? error.message : "Failed to update API key";
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  // Fetch Upgrade info
  const fetchUpgradeInfo = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await apiClient.get("/user/upgrade");

      if (response.status === "fail") {
        return { success: false, error: response.message || "Failed to fetch upgrade info" };
      }

      return { success: true, data: response };
    } catch (error) {
      const errorMessage = error instanceof APIError ? error.message : "Failed to fetch upgrade info";
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  // Upgrade user account
  const upgradeAccount = async (upgradeType = 1) => {
    try {
      setLoading(true);
      setError(null);
      const response = await apiClient.post("/user/upgrade", { upgrade: upgradeType });

      if (response.status === "fail") {
        return { success: false, error: response.message || "Failed to upgrade account" };
      }

      // Refresh profile after upgrade
      await fetchProfile();
      return { success: true, message: response.message };
    } catch (error) {
      const errorMessage = error instanceof APIError ? error.message : "Failed to upgrade account";
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  // Logout
  const logout = async () => {
    try {
      setLoading(true);

      // Call API logout endpoint
      await apiClient.post("/user/account/logout");

      // Clear user data
      setProfile(null);
      setReferrals(null);
      setSupportLinks(null);
      setNotifications(null);

      // Call auth logout
      authLogout();

      return { success: true };
    } catch (error) {
      // Even if API call fails, still logout locally
      setProfile(null);
      setReferrals(null);
      setSupportLinks(null);
      authLogout();

      return { success: true };
    } finally {
      setLoading(false);
    }
  };

  // ── Telegram Account Linking ──────────────────────────────────────────────────

  const generateTelegramLinkToken = async () => {
    try {
      const response = await apiClient.post("/user/telegram/link-token");
      return { success: true, data: response };
    } catch (error) {
      const msg = error instanceof APIError ? error.message : "Failed to generate Telegram link";
      return { success: false, error: msg };
    }
  };

  const getTelegramStatus = async () => {
    try {
      const response = await apiClient.get("/user/telegram/status");
      return { success: true, data: response };
    } catch (error) {
      const msg = error instanceof APIError ? error.message : "Failed to fetch Telegram status";
      return { success: false, error: msg };
    }
  };

  const unlinkTelegram = async () => {
    try {
      await apiClient.post("/user/telegram/unlink");
      await fetchProfile();
      return { success: true };
    } catch (error) {
      const msg = error instanceof APIError ? error.message : "Failed to unlink Telegram";
      return { success: false, error: msg };
    }
  };

  // Fetch profile on mount if authenticated
  useEffect(() => {
    if (isAuthenticated && !profile) {
      fetchProfile();
    }
  }, [isAuthenticated]);

  // Sync profile with auth user
  useEffect(() => {
    if (authUser && !profile) {
      setProfile(authUser);
    }
  }, [authUser]);

  const value = {
    profile,
    user: profile, // Alias for easier access
    balance: profile?.balance || 0, // Direct access to balance
    referrals,
    supportLinks,
    transactions,
    notifications,
    loading,
    error,
    fetchProfile,
    fetchReferrals,
    fetchSupportLinks,
    fetchTransactions,
    fetchNotifications,
    fetchTutorials,
    changePassword,
    deleteAccount,
    logout,
    fetchApiKey,
    updateApiKey,
    fetchUpgradeInfo,
    upgradeAccount,
    generateTelegramLinkToken,
    getTelegramStatus,
    unlinkTelegram,
  };

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
};
