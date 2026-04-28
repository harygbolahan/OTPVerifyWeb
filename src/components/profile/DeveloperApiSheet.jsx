import { motion } from "framer-motion";
import {
  Code,
  Copy,
  RefreshCw,
  Eye,
  EyeOff,
  ExternalLink,
  AlertTriangle,
} from "lucide-react";
import { useState, useEffect } from "react";
import BottomSheet from "../ui/BottomSheet";
import { useUser } from "../../contexts/UserContext";
import { useToast } from "../../contexts/ToastContext";
import { useSiteConfig } from "../../contexts/SiteConfigContext";

export default function DeveloperApiSheet({ isOpen, onClose }) {
  const { fetchApiKey, updateApiKey } = useUser();
  const toast = useToast();
  const { config } = useSiteConfig();

  const [apiKey, setApiKey] = useState("");
  const [webhook, setWebhook] = useState("");
  const [showApiKey, setShowApiKey] = useState(false);
  const [isLoadingApi, setIsLoadingApi] = useState(false);
  const [isRegenerating, setIsRegenerating] = useState(false);
  const [isSavingWebhook, setIsSavingWebhook] = useState(false);
  const [activeTab, setActiveTab] = useState("keys"); // 'keys' or 'docs'

  // Fetch API key when sheet opens
  useEffect(() => {
    if (isOpen) {
      loadApiKey();
    }
  }, [isOpen]);

  const loadApiKey = async () => {
    setIsLoadingApi(true);
    const result = await fetchApiKey();

    if (result.success) {
      setApiKey(result.data.api_key || "");
      setWebhook(result.data.webhook || "");
    } else {
      toast.error(result.error || "Failed to load API key");
    }
    setIsLoadingApi(false);
  };

  const handleCopyApiKey = () => {
    navigator.clipboard.writeText(apiKey);
    toast.success("API key copied to clipboard");
  };

  const handleRegenerateApiKey = async () => {
    if (
      !confirm(
        "Are you sure you want to regenerate your API key? This will invalidate your current key.",
      )
    ) {
      return;
    }

    setIsRegenerating(true);
    const result = await updateApiKey({ regen_api_key: true });

    if (result.success) {
      setApiKey(result.data.api_key);
      toast.success("API key regenerated successfully");
    } else {
      toast.error(result.error || "Failed to regenerate API key");
    }
    setIsRegenerating(false);
  };

  const handleSaveWebhook = async () => {
    setIsSavingWebhook(true);
    const result = await updateApiKey({ webhook });

    if (result.success) {
      toast.success("Webhook URL updated successfully");
    } else {
      toast.error(result.error || "Failed to update webhook");
    }
    setIsSavingWebhook(false);
  };

  return (
    <BottomSheet
      isOpen={isOpen}
      onClose={onClose}
      title="Developer API"
      height="90vh"
    >
      <div className="space-y-4">
        {/* Tabs */}
        <div className="flex gap-2 bg-gray-100 dark:bg-gray-800 rounded-[16px] p-1">
          <button
            onClick={() => setActiveTab("keys")}
            className={`flex-1 py-2 px-4 rounded-[12px] font-semibold transition-all ${
              activeTab === "keys"
                ? "bg-white dark:bg-gray-700 text-primary-purple shadow-sm"
                : "text-gray-600 dark:text-gray-400"
            }`}
          >
            API Keys
          </button>
          <button
            onClick={() => setActiveTab("docs")}
            className={`flex-1 py-2 px-4 rounded-[12px] font-semibold transition-all ${
              activeTab === "docs"
                ? "bg-white dark:bg-gray-700 text-primary-purple shadow-sm"
                : "text-gray-600 dark:text-gray-400"
            }`}
          >
            Documentation
          </button>
        </div>

        {/* API Keys Tab */}
        {activeTab === "keys" && (
          <div className="space-y-4">
            {/* Info Banner */}
            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-[16px] p-4 border border-blue-200 dark:border-blue-800">
              <div className="flex gap-3">
                <Code className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-1">
                    API Integration
                  </h4>
                  <p className="text-sm text-blue-800 dark:text-blue-300">
                    Use your API key to integrate {config.siteName} services
                    into your applications
                  </p>
                </div>
              </div>
            </div>

            {/* API Key Section */}
            <div className="bg-gray-50 dark:bg-gray-700 rounded-[16px] p-4">
              <label className="text-sm text-gray-600 dark:text-gray-400 mb-2 block font-semibold">
                Your API Key
              </label>

              {isLoadingApi ? (
                <div className="flex items-center justify-center py-8">
                  <motion.div
                    className="w-8 h-8 border-2 border-primary-purple/30 border-t-[#8942FE] rounded-full"
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 1,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  />
                </div>
              ) : (
                <>
                  <div className="flex items-center gap-2 bg-white dark:bg-gray-800 rounded-[12px] p-3 mb-3">
                    <Code className="w-4 h-4 text-gray-400 flex-shrink-0" />
                    <input
                      type={showApiKey ? "text" : "password"}
                      value={apiKey}
                      readOnly
                      className="flex-1 bg-transparent border-none outline-none text-gray-900 dark:text-white font-mono text-sm"
                    />
                    <button
                      onClick={() => setShowApiKey(!showApiKey)}
                      className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                    >
                      {showApiKey ? (
                        <EyeOff className="w-4 h-4 text-gray-400" />
                      ) : (
                        <Eye className="w-4 h-4 text-gray-400" />
                      )}
                    </button>
                    <button
                      onClick={handleCopyApiKey}
                      className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                    >
                      <Copy className="w-4 h-4 text-gray-400" />
                    </button>
                  </div>

                  <motion.button
                    whileTap={{ scale: 0.98 }}
                    onClick={handleRegenerateApiKey}
                    disabled={isRegenerating}
                    className="w-full bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800 text-orange-600 dark:text-orange-400 rounded-[12px] py-3 font-semibold flex items-center justify-center gap-2 hover:bg-orange-100 dark:hover:bg-orange-900/30 transition-colors disabled:opacity-50"
                  >
                    {isRegenerating ? (
                      <>
                        <motion.div
                          className="w-4 h-4 border-2 border-orange-600/30 border-t-orange-600 rounded-full"
                          animate={{ rotate: 360 }}
                          transition={{
                            duration: 1,
                            repeat: Infinity,
                            ease: "linear",
                          }}
                        />
                        Regenerating...
                      </>
                    ) : (
                      <>
                        <RefreshCw className="w-4 h-4" />
                        Regenerate API Key
                      </>
                    )}
                  </motion.button>
                </>
              )}
            </div>

            {/* Webhook Section */}
            <div className="bg-gray-50 dark:bg-gray-700 rounded-[16px] p-4">
              <label className="text-sm text-gray-600 dark:text-gray-400 mb-2 block font-semibold">
                Webhook URL (Optional)
              </label>
              <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">
                Receive real-time notifications when SMS messages are received
              </p>

              <div className="flex items-center gap-2 bg-white dark:bg-gray-800 rounded-[12px] p-3 mb-3">
                <ExternalLink className="w-4 h-4 text-gray-400 flex-shrink-0" />
                <input
                  type="url"
                  value={webhook}
                  onChange={(e) => setWebhook(e.target.value)}
                  placeholder="https://your-domain.com/webhook"
                  className="flex-1 bg-transparent border-none outline-none text-gray-900 dark:text-white text-sm"
                />
              </div>

              <motion.button
                whileTap={{ scale: 0.98 }}
                onClick={handleSaveWebhook}
                disabled={isSavingWebhook}
                className="w-full bg-primary-purple hover:bg-[#7030E0] text-white rounded-[12px] py-3 font-semibold flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
              >
                {isSavingWebhook ? (
                  <>
                    <motion.div
                      className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
                      animate={{ rotate: 360 }}
                      transition={{
                        duration: 1,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                    />
                    Saving...
                  </>
                ) : (
                  "Save Webhook URL"
                )}
              </motion.button>
            </div>

            {/* Warning */}
            <div className="bg-yellow-50 dark:bg-yellow-900/20 rounded-[16px] p-4 border border-yellow-200 dark:border-yellow-800">
              <div className="flex gap-3">
                <AlertTriangle className="w-5 h-5 text-yellow-600 dark:text-yellow-400 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-yellow-900 dark:text-yellow-100 mb-1">
                    Keep Your API Key Secure
                  </h4>
                  <p className="text-sm text-yellow-800 dark:text-yellow-300">
                    Never share your API key publicly or commit it to version
                    control. Regenerate immediately if compromised.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Documentation Tab */}
        {activeTab === "docs" && (
          <div className="space-y-4 text-gray-700 dark:text-gray-300">
            {/* Base URL */}
            <div className="bg-gray-50 dark:bg-gray-700 rounded-[16px] p-4">
              <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                Base URL
              </h4>
              <code className="block bg-white dark:bg-gray-800 rounded-lg p-3 text-sm font-mono text-primary-purple">
                https://sms.vicom.ng
              </code>
            </div>

            {/* Authentication */}
            <div className="bg-gray-50 dark:bg-gray-700 rounded-[16px] p-4">
              <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                Authentication
              </h4>
              <p className="text-sm mb-3">
                All API requests must include your API key in the Authorization
                header:
              </p>
              <code className="block bg-white dark:bg-gray-800 rounded-lg p-3 text-sm font-mono overflow-x-auto">
                Authorization: Bearer YOUR_API_KEY
              </code>
            </div>

            {/* Get API Key Endpoint */}
            <div className="bg-gray-50 dark:bg-gray-700 rounded-[16px] p-4">
              <div className="flex items-center gap-2 mb-3">
                <span className="px-2 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs font-bold rounded">
                  GET
                </span>
                <h4 className="font-semibold text-gray-900 dark:text-white">
                  Get API Key
                </h4>
              </div>

              <code className="block bg-white dark:bg-gray-800 rounded-lg p-3 text-sm font-mono mb-3 overflow-x-auto">
                GET /user/account/api
              </code>

              <p className="text-sm mb-2 font-semibold">Response:</p>
              <pre className="bg-white dark:bg-gray-800 rounded-lg p-3 text-xs font-mono overflow-x-auto">
                {`{
  "user": {
    "api_key": "Qw8ErT5yUi7OpL2KjH4NzX9v",
    "webhook": null
  }
}`}
              </pre>
            </div>

            {/* Update API Key Endpoint */}
            <div className="bg-gray-50 dark:bg-gray-700 rounded-[16px] p-4">
              <div className="flex items-center gap-2 mb-3">
                <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 text-xs font-bold rounded">
                  POST
                </span>
                <h4 className="font-semibold text-gray-900 dark:text-white">
                  Update API Key / Webhook
                </h4>
              </div>

              <code className="block bg-white dark:bg-gray-800 rounded-lg p-3 text-sm font-mono mb-3 overflow-x-auto">
                POST /user/account/api
              </code>

              <p className="text-sm mb-2 font-semibold">Request Body:</p>
              <pre className="bg-white dark:bg-gray-800 rounded-lg p-3 text-xs font-mono mb-3 overflow-x-auto">
                {`{
  "webhook": "https://vicom.ng/hook",
  "regen_api_key": true
}`}
              </pre>

              <p className="text-sm mb-2 font-semibold">Response:</p>
              <pre className="bg-white dark:bg-gray-800 rounded-lg p-3 text-xs font-mono overflow-x-auto">
                {`{
  "user": {
    "api_key": "tUVSMu37aKqlhgTtsqrsVvq8j",
    "webhook": "https://vicom.ng/hook"
  }
}`}
              </pre>
            </div>

            {/* Webhook Format */}
            <div className="bg-gray-50 dark:bg-gray-700 rounded-[16px] p-4">
              <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                Webhook Payload
              </h4>
              <p className="text-sm mb-3">
                When an SMS is received, we'll send a POST request to your
                webhook URL:
              </p>
              <pre className="bg-white dark:bg-gray-800 rounded-lg p-3 text-xs font-mono overflow-x-auto">
                {`{
  "order_id": "12345",
  "phone_number": "+2348012345678",
  "message": "Your verification code is 123456",
  "received_at": "2024-01-15T10:30:00Z",
  "service": "WhatsApp"
}`}
              </pre>
            </div>

            {/* Rate Limits */}
            <div className="bg-gray-50 dark:bg-gray-700 rounded-[16px] p-4">
              <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                Rate Limits
              </h4>
              <ul className="text-sm space-y-1 ml-4 list-disc">
                <li>100 requests per minute per API key</li>
                <li>1000 requests per hour per API key</li>
                <li>Rate limit headers included in all responses</li>
              </ul>
            </div>

            {/* Error Codes */}
            <div className="bg-gray-50 dark:bg-gray-700 rounded-[16px] p-4">
              <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                Common Error Codes
              </h4>
              <div className="space-y-2 text-sm">
                <div className="flex gap-2">
                  <code className="text-red-600 dark:text-red-400 font-mono">
                    401
                  </code>
                  <span>- Invalid or missing API key</span>
                </div>
                <div className="flex gap-2">
                  <code className="text-red-600 dark:text-red-400 font-mono">
                    429
                  </code>
                  <span>- Rate limit exceeded</span>
                </div>
                <div className="flex gap-2">
                  <code className="text-red-600 dark:text-red-400 font-mono">
                    500
                  </code>
                  <span>- Internal server error</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </BottomSheet>
  );
}
