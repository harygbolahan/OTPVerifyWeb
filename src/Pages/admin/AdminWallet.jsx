import { useState, useEffect } from "react";
import {
  Wallet,
  ArrowDownCircle,
  ArrowUpCircle,
  User,
  DollarSign,
  Hash,
  FileText,
  RefreshCw,
} from "lucide-react";
import { useAdmin } from "../../contexts/AdminContext";
import { useToast } from "../../contexts/ToastContext";

export default function AdminWallet() {
  const { loading, manualCreditDebit } = useAdmin();
  const { success: showSuccess, error: showError } = useToast();

  const [processing, setProcessing] = useState(false);
  const [transactionType, setTransactionType] = useState("credit");

  // Form data
  const [formData, setFormData] = useState({
    email: "",
    amount: "",
    type: "credit",
    reference: "",
    description: "",
  });

  // Generate random reference
  const generateReference = () => {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let reference = "";
    for (let i = 0; i < 10; i++) {
      reference += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setFormData({ ...formData, reference });
  };

  // Generate reference on mount
  useEffect(() => {
    generateReference();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    
    if (name === "type") {
      setTransactionType(value);
    }
    
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const validateForm = () => {
    if (!formData.email.trim()) {
      showError("Please enter user email");
      return false;
    }
    
    if (!formData.amount || parseFloat(formData.amount) <= 0) {
      showError("Please enter a valid amount");
      return false;
    }
    
    if (!formData.reference.trim()) {
      showError("Please enter a reference");
      return false;
    }
    
    if (!formData.description.trim()) {
      showError("Please enter a description");
      return false;
    }
    
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setProcessing(true);
    
    try {
      const transactionData = {
        email: formData.email.trim(),
        amount: parseFloat(formData.amount),
        type: formData.type,
        reference: formData.reference.trim(),
        description: formData.description.trim(),
      };
      
      const result = await manualCreditDebit(transactionData);
      
      if (result.success) {
        showSuccess(result.message || "Wallet transaction completed successfully");
        
        // Reset form
        setFormData({
          email: "",
          amount: "",
          type: "credit",
          reference: "",
          description: "",
        });
        generateReference();
        setTransactionType("credit");
      } else {
        showError(result.error || "Transaction failed");
      }
    } catch (error) {
      showError("An unexpected error occurred");
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-3 sm:p-4 md:p-6">
      <div className="max-w-4xl mx-auto space-y-4 sm:space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
            Wallet Management
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1 text-sm">
            Credit or debit user wallets manually
          </p>
        </div>

        {/* Content */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-4 sm:p-6 shadow-sm border border-gray-100 dark:border-gray-700">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Transaction Type Selection */}
            <div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                Transaction Type
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => {
                    setTransactionType("credit");
                    setFormData({ ...formData, type: "credit" });
                  }}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    transactionType === "credit"
                      ? "border-green-500 bg-green-50 dark:bg-green-900/20"
                      : "border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700"
                  }`}
                >
                  <ArrowDownCircle className={`w-8 h-8 mx-auto mb-2 ${
                    transactionType === "credit" ? "text-green-500" : "text-gray-400"
                  }`} />
                  <h3 className={`font-semibold ${
                    transactionType === "credit" ? "text-green-700 dark:text-green-300" : "text-gray-700 dark:text-gray-300"
                  }`}>
                    Credit Wallet
                  </h3>
                  <p className={`text-sm mt-1 ${
                    transactionType === "credit" ? "text-green-600 dark:text-green-400" : "text-gray-500 dark:text-gray-400"
                  }`}>
                    Add funds to user wallet
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setTransactionType("debit");
                    setFormData({ ...formData, type: "debit" });
                  }}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    transactionType === "debit"
                      ? "border-red-500 bg-red-50 dark:bg-red-900/20"
                      : "border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700"
                  }`}
                >
                  <ArrowUpCircle className={`w-8 h-8 mx-auto mb-2 ${
                    transactionType === "debit" ? "text-red-500" : "text-gray-400"
                  }`} />
                  <h3 className={`font-semibold ${
                    transactionType === "debit" ? "text-red-700 dark:text-red-300" : "text-gray-700 dark:text-gray-300"
                  }`}>
                    Debit Wallet
                  </h3>
                  <p className={`text-sm mt-1 ${
                    transactionType === "debit" ? "text-red-600 dark:text-red-400" : "text-gray-500 dark:text-gray-400"
                  }`}>
                    Remove funds from user wallet
                  </p>
                </button>
              </div>
            </div>

            {/* Transaction Details */}
            <div className="space-y-4 pt-4 border-t border-gray-200 dark:border-gray-700">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                <Wallet className="w-5 h-5" />
                Transaction Details
              </h3>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  User Email
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="user@example.com"
                    className="w-full pl-11 pr-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-purple focus:outline-none"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Amount (₦)
                </label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="number"
                    name="amount"
                    value={formData.amount}
                    onChange={handleInputChange}
                    placeholder="500"
                    min="1"
                    step="0.01"
                    className="w-full pl-11 pr-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-purple focus:outline-none"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Reference
                </label>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Hash className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      name="reference"
                      value={formData.reference}
                      onChange={handleInputChange}
                      placeholder="GY27U24306"
                      className="w-full pl-11 pr-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-purple focus:outline-none"
                      required
                    />
                  </div>
                  <button
                    type="button"
                    onClick={generateReference}
                    className="px-4 py-3 bg-gray-100 dark:bg-gray-600 hover:bg-gray-200 dark:hover:bg-gray-500 text-gray-700 dark:text-gray-300 rounded-xl transition-colors"
                  >
                    <RefreshCw className="w-5 h-5" />
                  </button>
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                  Unique transaction reference (10-12 characters)
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Description
                </label>
                <div className="relative">
                  <FileText className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    placeholder="Manual bonus credit"
                    rows={3}
                    className="w-full pl-11 pr-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-purple focus:outline-none resize-none"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Hidden input for transaction type */}
            <input type="hidden" name="type" value={formData.type} />

            {/* Submit Button */}
            <div className="pt-6 border-t border-gray-200 dark:border-gray-700">
              <button
                type="submit"
                disabled={processing || loading}
                className={`w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${
                  transactionType === "credit"
                    ? "bg-green-500 hover:bg-green-600 text-white"
                    : "bg-red-500 hover:bg-red-600 text-white"
                }`}
              >
                {processing ? (
                  <>
                    <RefreshCw className="w-5 h-5 animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    {transactionType === "credit" ? (
                      <ArrowDownCircle className="w-5 h-5" />
                    ) : (
                      <ArrowUpCircle className="w-5 h-5" />
                    )}
                    {transactionType === "credit" ? "Credit Wallet" : "Debit Wallet"}
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Info Card */}
        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl p-4">
          <div className="flex gap-3">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/50 rounded-lg flex items-center justify-center">
                <Wallet className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-blue-900 dark:text-blue-100">
                Important Information
              </h4>
              <ul className="text-sm text-blue-700 dark:text-blue-300 mt-2 space-y-1">
                <li>• Double-check all details before processing transactions</li>
                <li>• Credit transactions add funds to user wallets</li>
                <li>• Debit transactions remove funds from user wallets</li>
                <li>• All transactions are logged for audit purposes</li>
                <li>• Reference must be unique for each transaction</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
