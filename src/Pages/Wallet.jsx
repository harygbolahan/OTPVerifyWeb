import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Plus,
  ArrowUpRight,
  ArrowDownLeft,
  CheckCircle2,
  Loader2,
  Shield,
  AlertCircle,
  RefreshCw,
  Copy,
  Building2,
  Wallet as WalletIcon,
  ChevronRight,
} from "lucide-react";
import AppHeader from "../components/ui/AppHeader";
import BottomSheet from "../components/ui/BottomSheet";
import { formatNaira } from "../lib/utils";
import { useUser } from "../contexts/UserContext";
import { useToast } from "../contexts/ToastContext";
import { useWallet } from "../contexts/WalletContext";

// Bank provider configurations with logos from Google Favicon API
const bankProviders = {
  paga: {
    name: "Paga",
    logo: "https://www.google.com/s2/favicons?domain=mypaga.com&sz=128",
    color: "from-red-500 to-orange-500",
  },
  kuda: {
    name: "Kuda Bank",
    logo: "https://www.google.com/s2/favicons?domain=kuda.com&sz=128",
    color: "from-purple-600 to-purple-800",
  },
  palmpay: {
    name: "PalmPay",
    logo: "https://www.google.com/s2/favicons?domain=palmpay.com&sz=128",
    color: "from-green-500 to-emerald-600",
  },
};

// Helper function to format date
const formatTransactionDate = (dateString) => {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now - date;
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return "Just now";
  if (diffMins < 60) return `${diffMins} min${diffMins > 1 ? "s" : ""} ago`;
  if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? "s" : ""} ago`;
  if (diffDays < 7) return `${diffDays} day${diffDays > 1 ? "s" : ""} ago`;

  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

export default function Wallet() {
  const { profile, transactions, fetchTransactions, fetchProfile, loading } =
    useUser();
  const {
    virtualAccounts,
    accountStatus,
    fetchVirtualAccounts,
    fetchAccountStatus,
    createVirtualAccount,
  } = useWallet();
  const toast = useToast();

  const [showWalletSheet, setShowWalletSheet] = useState(false);
  const [activeTab, setActiveTab] = useState("accounts"); // 'accounts' or 'create'
  const [selectedBank, setSelectedBank] = useState(null);
  const [isCreatingAccount, setIsCreatingAccount] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isLoadingData, setIsLoadingData] = useState(true);
  const [copiedAccount, setCopiedAccount] = useState(null);

  const balance = profile?.balance ? parseFloat(profile.balance) : 0;

  // Fetch data on mount
  useEffect(() => {
    const loadData = async () => {
      setIsLoadingData(true);

      const [profileResult, transactionsResult, accountsResult, statusResult] =
        await Promise.all([
          fetchProfile(),
          fetchTransactions(),
          fetchVirtualAccounts(),
          fetchAccountStatus(),
        ]);

      if (!profileResult.success) {
        toast.error(profileResult.error || "Failed to load profile");
      }

      if (!transactionsResult.success) {
        toast.error(transactionsResult.error || "Failed to load transactions");
      }

      if (!accountsResult.success) {
        toast.error(accountsResult.error || "Failed to load virtual accounts");
      }

      if (!statusResult.success) {
        toast.error(statusResult.error || "Failed to load account status");
      }

      setIsLoadingData(false);
    };

    loadData();
  }, []);

  // Handle manual refresh
  const handleRefresh = async () => {
    setIsRefreshing(true);

    const [profileResult, transactionsResult, accountsResult, statusResult] =
      await Promise.all([
        fetchProfile(),
        fetchTransactions(),
        fetchVirtualAccounts(),
        fetchAccountStatus(),
      ]);

    if (
      transactionsResult.success &&
      profileResult.success &&
      accountsResult.success &&
      statusResult.success
    ) {
      toast.success("Data refreshed");
    } else {
      toast.error("Failed to refresh data");
    }

    setIsRefreshing(false);
  };

  // Handle creating virtual account
  const handleCreateAccount = async (bank) => {
    setIsCreatingAccount(true);
    setSelectedBank(bank);

    const result = await createVirtualAccount(bank);

    if (result.success) {
      toast.success(result.message || "Virtual account created successfully");
      setActiveTab("accounts");
    } else {
      toast.error(result.error || "Failed to create virtual account");
    }

    setIsCreatingAccount(false);
    setSelectedBank(null);
  };

  // Handle copy account number
  const handleCopyAccount = (accountNumber, accountId) => {
    navigator.clipboard.writeText(accountNumber);
    setCopiedAccount(accountId);
    toast.success("Account number copied");

    setTimeout(() => {
      setCopiedAccount(null);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-24 md:pb-8">
      <AppHeader title="Wallet" />

      <div className="max-w-7xl mx-auto px-6 py-6 space-y-6">
        {/* Balance Card */}
        <motion.div
          whileHover={{ scale: isLoadingData ? 1 : 1.02 }}
          className="bg-gradient-primary-br rounded-[24px] p-8 shadow-xl text-white"
        >
          <p className="text-sm opacity-90 mb-2">Available Balance</p>
          {isLoadingData ? (
            <div className="mb-6">
              <div className="h-12 w-48 bg-white/20 rounded-lg animate-pulse mb-6" />
            </div>
          ) : (
            <h2 className="text-3xl font-bold mb-6">{formatNaira(balance)}</h2>
          )}

          <div className="flex gap-3">
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                setActiveTab(
                  virtualAccounts?.length > 0 ? "accounts" : "create",
                );
                setShowWalletSheet(true);
              }}
              disabled={isLoadingData}
              className="flex-1 bg-gold hover:bg-gold/90 text-gray-900 font-semibold py-4 rounded-[14px] transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {/* <Plus className="w-5 h-5" /> */}
              View Accounts
            </motion.button>

            {/* <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                setActiveTab("accounts");
                setShowWalletSheet(true);
              }}
              disabled={isLoadingData}
              className="flex-1 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-semibold py-4 rounded-[14px] transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed border border-white/20"
            >
              <WalletIcon className="w-5 h-5" />
              My Accounts
            </motion.button> */}
          </div>
        </motion.div>

        {/* Virtual Accounts Quick View */}
        {!isLoadingData && virtualAccounts && virtualAccounts.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white dark:bg-gray-800 rounded-[18px] p-5 shadow-md border border-gray-100 dark:border-gray-700"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
                Quick Transfer
              </h3>
              <button
                onClick={() => {
                  setActiveTab("accounts");
                  setShowWalletSheet(true);
                }}
                className="text-xs text-primary-purple hover:text-secondary-purple font-medium flex items-center gap-1"
              >
                View All
                <ChevronRight className="w-3 h-3" />
              </button>
            </div>

            <div className="space-y-3">
              {virtualAccounts.slice(0, 2).map((account) => {
                const providerKey = account.provider?.toLowerCase() || "";
                const provider = bankProviders[providerKey] || {
                  name: account.provider || "Unknown Bank",
                  color: "from-gray-500 to-gray-700",
                  logo: null,
                };

                return (
                  <div
                    key={account.id}
                    className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700/50 rounded-xl"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-10 h-10 bg-gradient-to-br ${provider.color} rounded-lg flex items-center justify-center overflow-hidden`}
                      >
                        {provider.logo ? (
                          <img
                            src={provider.logo}
                            alt={provider.name}
                            className="w-6 h-6 object-contain"
                            onError={(e) => {
                              e.target.style.display = "none";
                              e.target.nextSibling.style.display = "block";
                            }}
                          />
                        ) : null}
                        <Building2
                          className="w-5 h-5 text-white"
                          style={{ display: provider.logo ? "none" : "block" }}
                        />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-gray-900 dark:text-white">
                          {provider.name}
                        </p>
                        <p className="text-xs text-gray-600 dark:text-gray-400">
                          {account.account_name}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-500 font-mono mt-0.5">
                          {account.account_number}
                        </p>
                      </div>
                    </div>
                    <motion.button
                      whileTap={{ scale: 0.9 }}
                      onClick={() =>
                        handleCopyAccount(account.account_number, account.id)
                      }
                      className="p-2 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg transition-colors"
                    >
                      {copiedAccount === account.id ? (
                        <CheckCircle2 className="w-4 h-4 text-green-600 dark:text-green-400" />
                      ) : (
                        <Copy className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                      )}
                    </motion.button>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* Transaction History */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">
              Transaction History
            </h3>
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={handleRefresh}
              disabled={isRefreshing}
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors disabled:opacity-50"
            >
              <RefreshCw
                className={`w-5 h-5 text-gray-600 dark:text-gray-400 ${isRefreshing ? "animate-spin" : ""}`}
              />
            </motion.button>
          </div>

          <div className="space-y-3">
            {isLoadingData ? (
              // Loading skeleton
              Array.from({ length: 3 }).map((_, index) => (
                <div
                  key={index}
                  className="bg-white dark:bg-gray-800 rounded-[18px] p-5 shadow-md border border-gray-100 dark:border-gray-700"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 flex-1">
                      <div className="w-10 h-10 bg-gray-200 dark:bg-gray-700 rounded-[14px] animate-pulse" />
                      <div className="flex-1">
                        <div className="h-4 w-32 bg-gray-200 dark:bg-gray-700 rounded animate-pulse mb-2" />
                        <div className="h-3 w-20 bg-gray-200 dark:bg-gray-700 rounded animate-pulse" />
                      </div>
                    </div>
                    <div className="h-5 w-24 bg-gray-200 dark:bg-gray-700 rounded animate-pulse" />
                  </div>
                </div>
              ))
            ) : transactions && transactions.length > 0 ? (
              transactions.map((transaction, index) => (
                <motion.div
                  key={transaction.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-white dark:bg-gray-800 rounded-[18px] p-5 shadow-md border border-gray-100 dark:border-gray-700"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div
                        className={`w-10 h-10 rounded-[14px] flex items-center justify-center ${transaction.type === "credit"
                            ? "bg-green-100 dark:bg-green-900/30"
                            : "bg-red-100 dark:bg-red-900/30"
                          }`}
                      >
                        {transaction.type === "credit" ? (
                          <ArrowDownLeft className="w-5 h-5 text-green-600 dark:text-green-400" />
                        ) : (
                          <ArrowUpRight className="w-5 h-5 text-red-600 dark:text-red-400" />
                        )}
                      </div>
                      <div>
                        <h4 className="font-semibold text-sm text-gray-900 dark:text-white">
                          {transaction.description}
                        </h4>
                        <div className="flex items-center gap-2 mt-1">
                          <p className="text-xs text-gray-600 dark:text-gray-400">
                            {formatTransactionDate(transaction.created_at)}
                          </p>
                          <span
                            className={`text-xs px-2 py-0.5 rounded-full font-medium ${transaction.status === "success"
                                ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                                : transaction.status === "pending"
                                  ? "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400"
                                  : "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
                              }`}
                          >
                            {transaction.status}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <span
                        className={`text-lg font-bold ${transaction.type === "credit"
                            ? "text-green-600 dark:text-green-400"
                            : "text-red-600 dark:text-red-400"
                          }`}
                      >
                        {transaction.type === "credit" ? "+" : "-"}
                        {formatNaira(transaction.amount)}
                      </span>
                      {transaction.fee > 0 && (
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                          Fee: {formatNaira(transaction.fee)}
                        </p>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="bg-white dark:bg-gray-800 rounded-[18px] p-12 shadow-md border border-gray-100 dark:border-gray-700 text-center">
                <div className="w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
                  <ArrowUpRight className="w-8 h-8 text-gray-400" />
                </div>
                <p className="text-gray-600 dark:text-gray-400 mb-2 font-semibold">
                  No transactions yet
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-500">
                  Your transaction history will appear here
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Merged Wallet Bottom Sheet */}
      <BottomSheet
        isOpen={showWalletSheet}
        onClose={() => setShowWalletSheet(false)}
        title="Wallet Management"
      >
        <div className="space-y-4">
          {/* Tab Navigation */}
          <div className="flex gap-2 p-1 bg-gray-100 dark:bg-gray-800 rounded-xl">
            <button
              onClick={() => setActiveTab("accounts")}
              className={`flex-1 py-2.5 px-4 rounded-lg font-medium text-sm transition-all ${activeTab === "accounts"
                  ? "bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm"
                  : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                }`}
            >
              My Accounts{" "}
              {virtualAccounts?.length > 0 && `(${virtualAccounts.length})`}
            </button>
            <button
              onClick={() => setActiveTab("create")}
              className={`flex-1 py-2.5 px-4 rounded-lg font-medium text-sm transition-all ${activeTab === "create"
                  ? "bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm"
                  : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                }`}
            >
              Create Account
            </button>
          </div>

          {/* Tab Content */}
          <AnimatePresence mode="wait">
            {activeTab === "accounts" ? (
              <motion.div
                key="accounts"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.2 }}
                className="space-y-4"
              >
                {virtualAccounts && virtualAccounts.length > 0 ? (
                  <>
                    {/* Info Banner */}
                    <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-4 border border-blue-200 dark:border-blue-800">
                      <div className="flex items-start gap-3">
                        <Shield className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                        <div>
                          <p className="text-sm font-semibold text-blue-900 dark:text-blue-300 mb-1">
                            Instant Funding
                          </p>
                          <p className="text-xs text-blue-700 dark:text-blue-400">
                            Transfer to any account below to fund your wallet
                            instantly
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Account Cards */}
                    {virtualAccounts.map((account) => {
                      const providerKey = account.provider?.toLowerCase() || "";
                      const provider = bankProviders[providerKey] || {
                        name: account.provider || "Unknown Bank",
                        color: "from-gray-500 to-gray-700",
                        logo: null,
                      };

                      return (
                        <motion.div
                          key={account.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-700 rounded-xl p-5 border border-gray-200 dark:border-gray-600"
                        >
                          <div className="flex items-start justify-between mb-4">
                            <div className="flex items-center gap-3">
                              <div
                                className={`w-12 h-12 bg-gradient-to-br ${provider.color} rounded-lg flex items-center justify-center overflow-hidden p-2`}
                              >
                                {provider.logo ? (
                                  <img
                                    src={provider.logo}
                                    alt={provider.name}
                                    className="w-full h-full object-contain"
                                    onError={(e) => {
                                      e.target.style.display = "none";
                                      e.target.nextSibling.style.display =
                                        "block";
                                    }}
                                  />
                                ) : null}
                                <Building2
                                  className="w-6 h-6 text-white"
                                  style={{
                                    display: provider.logo ? "none" : "block",
                                  }}
                                />
                              </div>
                              <div>
                                <p className="text-sm font-semibold text-gray-900 dark:text-white">
                                  {provider.name}
                                </p>
                                <span
                                  className={`text-xs px-2 py-0.5 rounded-full font-medium ${account.status === "active"
                                      ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                                      : "bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-400"
                                    }`}
                                >
                                  {account.status}
                                </span>
                              </div>
                            </div>
                          </div>

                          <div className="space-y-3">
                            <div>
                              <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">
                                Account Name
                              </p>
                              <p className="text-sm font-semibold text-gray-900 dark:text-white">
                                {account.account_name}
                              </p>
                            </div>

                            <div>
                              <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">
                                Account Number
                              </p>
                              <div className="flex items-center justify-between bg-white dark:bg-gray-900 rounded-lg p-3">
                                <p className="text-lg font-bold font-mono text-gray-900 dark:text-white">
                                  {account.account_number}
                                </p>
                                <motion.button
                                  whileTap={{ scale: 0.9 }}
                                  onClick={() =>
                                    handleCopyAccount(
                                      account.account_number,
                                      account.id,
                                    )
                                  }
                                  className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
                                >
                                  {copiedAccount === account.id ? (
                                    <CheckCircle2 className="w-5 h-5 text-green-600 dark:text-green-400" />
                                  ) : (
                                    <Copy className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                                  )}
                                </motion.button>
                              </div>
                            </div>
                          </div>

                          <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-600">
                            <p className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1">
                              <Shield className="w-3 h-3" />
                              Transfer to this account to fund your wallet
                              instantly
                            </p>
                          </div>
                        </motion.div>
                      );
                    })}
                  </>
                ) : (
                  <div className="text-center py-8">
                    <div className="w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
                      <WalletIcon className="w-8 h-8 text-gray-400" />
                    </div>
                    <p className="text-gray-600 dark:text-gray-400 mb-2 font-semibold">
                      No virtual accounts yet
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-500 mb-4">
                      Create a virtual account to start funding your wallet
                    </p>
                    <motion.button
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setActiveTab("create")}
                      className="bg-primary-purple hover:bg-secondary-purple text-white font-semibold py-3 px-6 rounded-[14px] transition-colors"
                    >
                      Create Account
                    </motion.button>
                  </div>
                )}
              </motion.div>
            ) : (
              <motion.div
                key="create"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
                className="space-y-6"
              >
                {/* Info Banner */}
                <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-4 border border-blue-200 dark:border-blue-800">
                  <div className="flex items-start gap-3">
                    <Shield className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-semibold text-blue-900 dark:text-blue-300 mb-1">
                        Instant Funding
                      </p>
                      <p className="text-xs text-blue-700 dark:text-blue-400">
                        Create a virtual account and fund your wallet instantly
                        via bank transfer
                      </p>
                    </div>
                  </div>
                </div>

                {/* Bank Selection */}
                <div>
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                    Select Bank Provider
                  </p>
                  <div className="space-y-3">
                    {Object.entries(bankProviders).map(([key, provider]) => {
                      const hasAccount = virtualAccounts?.some(
                        (acc) => acc.provider.toLowerCase() === key,
                      );

                      // Check if this provider is available based on status
                      // API returns: KudaStatus, PagaStatus, PalmpayStatus
                      const statusKey = `${key.charAt(0).toUpperCase() + key.slice(1)}Status`;
                      const isAvailable = accountStatus?.[statusKey] === "On";

                      // Don't show if provider is not available
                      if (!isAvailable && !hasAccount) {
                        return null;
                      }

                      return (
                        <motion.button
                          key={key}
                          whileTap={{ scale: 0.98 }}
                          onClick={() =>
                            !hasAccount &&
                            isAvailable &&
                            handleCreateAccount(key)
                          }
                          disabled={
                            isCreatingAccount || hasAccount || !isAvailable
                          }
                          className={`w-full border rounded-xl p-4 transition-all text-left ${hasAccount || !isAvailable
                              ? "bg-gray-50 dark:bg-gray-700/50 border-gray-200 dark:border-gray-600 opacity-60"
                              : "bg-white dark:bg-gray-700 border-gray-200 dark:border-gray-600 hover:border-primary-purple"
                            } disabled:cursor-not-allowed`}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div
                                className={`w-12 h-12 bg-gradient-to-br ${provider.color} rounded-lg flex items-center justify-center overflow-hidden p-2`}
                              >
                                {provider.logo ? (
                                  <img
                                    src={provider.logo}
                                    alt={provider.name}
                                    className="w-full h-full object-contain"
                                    onError={(e) => {
                                      e.target.style.display = "none";
                                      e.target.nextSibling.style.display =
                                        "block";
                                    }}
                                  />
                                ) : null}
                                <Building2
                                  className="w-6 h-6 text-white"
                                  style={{
                                    display: provider.logo ? "none" : "block",
                                  }}
                                />
                              </div>
                              <div>
                                <span className="font-semibold text-gray-900 dark:text-white block">
                                  {provider.name}
                                </span>
                                <span className="text-xs text-gray-500 dark:text-gray-400">
                                  {hasAccount
                                    ? "Account already created"
                                    : !isAvailable
                                      ? "Currently unavailable"
                                      : "Create virtual account"}
                                </span>
                              </div>
                            </div>
                            {isCreatingAccount && selectedBank === key ? (
                              <Loader2 className="w-5 h-5 text-primary-purple animate-spin" />
                            ) : hasAccount ? (
                              <CheckCircle2 className="w-5 h-5 text-green-600 dark:text-green-400" />
                            ) : !isAvailable ? (
                              <AlertCircle className="w-5 h-5 text-gray-400" />
                            ) : (
                              <ChevronRight className="w-5 h-5 text-gray-400" />
                            )}
                          </div>
                        </motion.button>
                      );
                    })}
                  </div>
                </div>

                {/* Existing Accounts Notice */}
                {virtualAccounts && virtualAccounts.length > 0 && (
                  <div className="bg-green-50 dark:bg-green-900/20 rounded-xl p-4 border border-green-200 dark:border-green-800">
                    <div className="flex items-start gap-3">
                      <AlertCircle className="w-5 h-5 text-green-600 dark:text-green-400 shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-semibold text-green-900 dark:text-green-300 mb-1">
                          You have {virtualAccounts.length} active account
                          {virtualAccounts.length > 1 ? "s" : ""}
                        </p>
                        <button
                          onClick={() => setActiveTab("accounts")}
                          className="text-xs text-green-700 dark:text-green-400 underline hover:no-underline"
                        >
                          View your accounts
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </BottomSheet>
    </div>
  );
}
