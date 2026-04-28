import { motion } from "framer-motion";
import {
  Code,
  Copy,
  Book,
  Server,
  Globe,
  DollarSign,
  ShoppingCart,
  Wallet,
  ArrowLeft,
  Key,
  Eye,
  EyeOff,
  RefreshCw,
  ExternalLink,
  AlertTriangle,
} from "lucide-react";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import AppHeader from "../components/ui/AppHeader";
import { useToast } from "../contexts/ToastContext";
import { useUser } from "../contexts/UserContext";

export default function ApiDocumentation() {
  const navigate = useNavigate();
  const toast = useToast();
  const { fetchApiKey, updateApiKey } = useUser();
  const [activeSection, setActiveSection] = useState("overview");

  // Get base URL dynamically from current domain
  const API_BASE_URL = window.location.origin;

  // API Key Management State
  const [apiKey, setApiKey] = useState("");
  const [webhook, setWebhook] = useState("");
  const [showApiKey, setShowApiKey] = useState(false);
  const [isLoadingApi, setIsLoadingApi] = useState(false);
  const [isRegenerating, setIsRegenerating] = useState(false);
  const [isSavingWebhook, setIsSavingWebhook] = useState(false);

  // Fetch API key on mount
  useEffect(() => {
    loadApiKey();
  }, []);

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

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    toast.success("Copied to clipboard");
  };

  const sections = [
    { id: "overview", label: "Overview", icon: <Book className="w-4 h-4" /> },
    { id: "apikeys", label: "API Keys", icon: <Key className="w-4 h-4" /> },
    { id: "balance", label: "Balance", icon: <Wallet className="w-4 h-4" /> },
    { id: "servers", label: "Servers", icon: <Server className="w-4 h-4" /> },
    { id: "server1", label: "Server 1", icon: <Globe className="w-4 h-4" /> },
    { id: "server2", label: "Server 2", icon: <Globe className="w-4 h-4" /> },
    { id: "server3", label: "Server 3", icon: <Globe className="w-4 h-4" /> },
    { id: "server4", label: "Server 4", icon: <Globe className="w-4 h-4" /> },
    { id: "server5", label: "Server 5", icon: <Globe className="w-4 h-4" /> },
    {
      id: "orders",
      label: "Number Orders",
      icon: <ShoppingCart className="w-4 h-4" />,
    },
  ];

  const CodeBlock = ({ code, language = "json" }) => (
    <div className="relative group">
      <button
        onClick={() => copyToClipboard(code)}
        className="absolute top-2 right-2 sm:top-3 sm:right-3 p-1.5 sm:p-2 bg-gray-700 hover:bg-gray-600 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity z-10"
      >
        <Copy className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
      </button>
      <pre className="bg-gray-900 dark:bg-gray-950 rounded-[16px] p-3 sm:p-4 overflow-x-auto text-xs sm:text-sm">
        <code className="text-gray-100 font-mono">{code}</code>
      </pre>
    </div>
  );

  const EndpointBadge = ({ method }) => {
    const colors = {
      GET: "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400",
      POST: "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400",
      PUT: "bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400",
      DELETE: "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400",
    };

    return (
      <span
        className={`px-2 sm:px-3 py-1 ${colors[method]} text-xs font-bold rounded-lg shrink-0`}
      >
        {method}
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-24 md:pb-8">
      <AppHeader
        title="API Documentation"
        leftAction={
          <button
            onClick={() => navigate(-1)}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-gray-900 dark:text-white" />
          </button>
        }
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 sm:py-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 lg:gap-6">
          {/* Sidebar Navigation - Hidden on mobile, shown as horizontal scroll on tablet */}
          <div className="lg:col-span-1">
            {/* Mobile: Horizontal scrollable tabs */}
            <div className="lg:hidden overflow-x-auto pb-2 -mx-4 px-4 mb-4">
              <div className="flex gap-2 min-w-max">
                {sections.map((section) => (
                  <button
                    key={section.id}
                    onClick={() => setActiveSection(section.id)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
                      activeSection === section.id
                        ? "bg-primary-purple text-white"
                        : "bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-gray-700"
                    }`}
                  >
                    {section.icon}
                    {section.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Desktop: Sticky sidebar */}
            <div className="hidden lg:block bg-white dark:bg-gray-800 rounded-[20px] sm:rounded-[24px] p-4 shadow-sm border border-gray-100 dark:border-gray-700 sticky top-6">
              <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-3 px-2">
                Navigation
              </h3>
              <nav className="space-y-1">
                {sections.map((section) => (
                  <button
                    key={section.id}
                    onClick={() => setActiveSection(section.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-[12px] text-sm font-medium transition-all ${
                      activeSection === section.id
                        ? "bg-primary-purple text-white"
                        : "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700"
                    }`}
                  >
                    {section.icon}
                    {section.label}
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-6">
            {/* Overview Section */}
            {activeSection === "overview" && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                <div className="bg-gradient-primary-br rounded-[20px] sm:rounded-[24px] p-6 text-white shadow-xl">
                  <Code className="w-10 h-10 sm:w-12 sm:h-12 mb-3 sm:mb-4" />
                  <h2 className="text-xl sm:text-2xl font-bold mb-2">
                    API Documentation
                  </h2>
                  <p className="text-white/90">
                    Complete guide to integrating our SMS verification services
                    into your applications
                  </p>
                </div>

                <div className="bg-white dark:bg-gray-800 rounded-[20px] sm:rounded-[24px] p-4 sm:p-6 shadow-sm border border-gray-100 dark:border-gray-700">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                    Base URL
                  </h3>
                  <CodeBlock code={API_BASE_URL} />
                </div>

                <div className="bg-white dark:bg-gray-800 rounded-[20px] sm:rounded-[24px] p-4 sm:p-6 shadow-sm border border-gray-100 dark:border-gray-700">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                    Authentication
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    All API requests must include your API key in the
                    Authorization header:
                  </p>
                  <CodeBlock code="Authorization: Bearer YOUR_API_KEY" />
                </div>

                <div className="bg-blue-50 dark:bg-blue-900/20 rounded-[20px] sm:rounded-[24px] p-6 border border-blue-200 dark:border-blue-800">
                  <h3 className="text-lg font-bold text-blue-900 dark:text-blue-100 mb-2">
                    Getting Started
                  </h3>
                  <ol className="text-sm text-blue-800 dark:text-blue-300 space-y-2 ml-4 list-decimal">
                    <li>Get your API key from the API Keys section</li>
                    <li>Include the API key in all requests</li>
                    <li>Check your balance before making purchases</li>
                    <li>Select a server and fetch available services</li>
                    <li>Get pricing and purchase numbers</li>
                  </ol>
                </div>
              </motion.div>
            )}

            {/* API Keys Section */}
            {activeSection === "apikeys" && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                <div className="bg-gradient-primary-br rounded-[20px] sm:rounded-[24px] p-6 text-white shadow-xl">
                  <Key className="w-10 h-10 sm:w-12 sm:h-12 mb-3 sm:mb-4" />
                  <h2 className="text-xl sm:text-2xl font-bold mb-2">
                    API Keys & Webhook
                  </h2>
                  <p className="text-white/90">
                    Manage your API credentials and webhook configuration
                  </p>
                </div>

                {/* API Key Section */}
                <div className="bg-white dark:bg-gray-800 rounded-[20px] sm:rounded-[24px] p-4 sm:p-6 shadow-sm border border-gray-100 dark:border-gray-700">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                    Your API Key
                  </h3>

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
                      <div className="flex items-center gap-2 bg-gray-50 dark:bg-gray-700 rounded-[16px] p-4 mb-4">
                        <Code className="w-5 h-5 text-gray-400 shrink-0" />
                        <input
                          type={showApiKey ? "text" : "password"}
                          value={apiKey}
                          readOnly
                          className="flex-1 bg-transparent border-none outline-none text-gray-900 dark:text-white font-mono text-sm"
                        />
                        <button
                          onClick={() => setShowApiKey(!showApiKey)}
                          className="p-2 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg transition-colors"
                        >
                          {showApiKey ? (
                            <EyeOff className="w-5 h-5 text-gray-400" />
                          ) : (
                            <Eye className="w-5 h-5 text-gray-400" />
                          )}
                        </button>
                        <button
                          onClick={handleCopyApiKey}
                          className="p-2 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg transition-colors"
                        >
                          <Copy className="w-5 h-5 text-gray-400" />
                        </button>
                      </div>

                      <motion.button
                        whileTap={{ scale: 0.98 }}
                        onClick={handleRegenerateApiKey}
                        disabled={isRegenerating}
                        className="w-full bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800 text-orange-600 dark:text-orange-400 rounded-[16px] py-3 font-semibold flex items-center justify-center gap-2 hover:bg-orange-100 dark:hover:bg-orange-900/30 transition-colors disabled:opacity-50"
                      >
                        {isRegenerating ? (
                          <>
                            <motion.div
                              className="w-5 h-5 border-2 border-orange-600/30 border-t-orange-600 rounded-full"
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
                            <RefreshCw className="w-5 h-5" />
                            Regenerate API Key
                          </>
                        )}
                      </motion.button>
                    </>
                  )}
                </div>

                {/* Webhook Section */}
                <div className="bg-white dark:bg-gray-800 rounded-[20px] sm:rounded-[24px] p-4 sm:p-6 shadow-sm border border-gray-100 dark:border-gray-700">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                    Webhook URL (Optional)
                  </h3>
                  <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mb-3 sm:mb-4">
                    Receive real-time notifications when SMS messages are
                    received
                  </p>

                  <div className="flex items-center gap-2 bg-gray-50 dark:bg-gray-700 rounded-[16px] p-4 mb-4">
                    <ExternalLink className="w-5 h-5 text-gray-400 shrink-0" />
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
                    className="w-full bg-primary-purple hover:bg-[#7030E0] text-white rounded-[16px] py-3 font-semibold flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
                  >
                    {isSavingWebhook ? (
                      <>
                        <motion.div
                          className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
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
                <div className="bg-yellow-50 dark:bg-yellow-900/20 rounded-[20px] sm:rounded-[24px] p-6 border border-yellow-200 dark:border-yellow-800">
                  <div className="flex gap-3">
                    <AlertTriangle className="w-6 h-6 text-yellow-600 dark:text-yellow-400 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-yellow-900 dark:text-yellow-100 mb-2">
                        Keep Your API Key Secure
                      </h4>
                      <p className="text-sm text-yellow-800 dark:text-yellow-300">
                        Never share your API key publicly or commit it to
                        version control. Regenerate immediately if compromised.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Webhook Payload Info */}
                <div className="bg-white dark:bg-gray-800 rounded-[20px] sm:rounded-[24px] p-4 sm:p-6 shadow-sm border border-gray-100 dark:border-gray-700">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                    Webhook Payload Format
                  </h3>
                  <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mb-3 sm:mb-4">
                    When an SMS is received, we'll send a POST request to your
                    webhook URL with the following payload:
                  </p>
                  <CodeBlock
                    code={`{
  "order_id": "12345",
  "phone_number": "+2348012345678",
  "otp": "123456",
  "message": "Your verification code is 123456",
  "received_at": "2024-01-15T10:30:00Z",
  "service": "WhatsApp"
}`}
                  />
                </div>
              </motion.div>
            )}

            {/* Balance Section */}
            {activeSection === "balance" && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                <div className="bg-white dark:bg-gray-800 rounded-[20px] sm:rounded-[24px] p-4 sm:p-6 shadow-sm border border-gray-100 dark:border-gray-700">
                  <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                    <Wallet className="w-6 h-6 text-primary-purple" />
                    <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                      Check Balance
                    </h2>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <EndpointBadge method="GET" />
                        <span className="text-sm font-mono text-gray-600 dark:text-gray-400">
                          /api/balance
                        </span>
                      </div>
                      <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mb-3 sm:mb-4">
                        Retrieve your current account balance
                      </p>
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
                        Sample Response
                      </h4>
                      <CodeBlock
                        code={`{
  "balance": 920
}`}
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Servers Section */}
            {activeSection === "servers" && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                <div className="bg-white dark:bg-gray-800 rounded-[20px] sm:rounded-[24px] p-4 sm:p-6 shadow-sm border border-gray-100 dark:border-gray-700">
                  <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                    <Server className="w-6 h-6 text-primary-purple" />
                    <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                      Fetch Servers
                    </h2>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <EndpointBadge method="GET" />
                        <span className="text-sm font-mono text-gray-600 dark:text-gray-400">
                          /api/service/servers
                        </span>
                      </div>
                      <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mb-3 sm:mb-4">
                        Get list of available servers for SMS verification
                      </p>
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
                        Sample Response
                      </h4>
                      <CodeBlock
                        code={`[
  {
    "id": 2,
    "type": "buy",
    "service": "All country (server 2)",
    "description": "Access 205 countries with 1,900+ services. Alternative server with instant delivery."
  },
  {
    "id": 3,
    "type": "buy",
    "service": "All countries (server 3)",
    "description": "Access 205 countries with 1,900+ services. Alternative server with instant delivery."
  },
  {
    "id": 4,
    "type": "buy",
    "service": "All countries (server 4)",
    "description": "Access 205 countries with 1,900+ services. Alternative server with instant delivery."
  },
  {
    "id": 5,
    "type": "buy",
    "service": "All countries (server 5)",
    "description": "Access 205 countries with 1,900+ services. Alternative server with instant delivery."
  }
]`}
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Server 1 Section */}
            {activeSection === "server1" && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                <div className="bg-linear-to-br from-purple-500 to-indigo-600 rounded-[20px] sm:rounded-[24px] p-6 text-white shadow-xl">
                  <h2 className="text-xl sm:text-2xl font-bold mb-2">
                    Server 1 - USA Numbers
                  </h2>
                  <p className="text-white/90">
                    Dedicated server for USA phone numbers
                  </p>
                </div>

                {/* Get Services */}
                <div className="bg-white dark:bg-gray-800 rounded-[20px] sm:rounded-[24px] p-4 sm:p-6 shadow-sm border border-gray-100 dark:border-gray-700">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                    Get Services
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <EndpointBadge method="GET" />
                        <span className="text-sm font-mono text-gray-600 dark:text-gray-400">
                          /api/service/1/services
                        </span>
                      </div>
                      <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mb-3 sm:mb-4">
                        Fetch available services for Server 1
                      </p>
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
                        Sample Response
                      </h4>
                      <CodeBlock
                        code={`{
  "service": "USA number",
  "services": [
    {
      "name": "2RedBeans",
      "code": "2redbeans"
    },
    {
      "name": "3Fun",
      "code": "auw"
    },
    {
      "name": "7-Eleven",
      "code": "7eleven"
    },
    {
      "name": "AARP Rewards",
      "code": "aarp"
    },
    {
      "name": "AOL",
      "code": "pm"
    },
    {
      "name": "AXS",
      "code": "axs"
    }
  ]
}`}
                      />
                    </div>
                  </div>
                </div>

                {/* Get Price */}
                <div className="bg-white dark:bg-gray-800 rounded-[20px] sm:rounded-[24px] p-4 sm:p-6 shadow-sm border border-gray-100 dark:border-gray-700">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                    Get Price
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <EndpointBadge method="POST" />
                        <span className="text-sm font-mono text-gray-600 dark:text-gray-400">
                          /api/service/1/price
                        </span>
                      </div>
                      <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mb-3 sm:mb-4">
                        Get pricing for a specific service
                      </p>
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
                        Request Body
                      </h4>
                      <CodeBlock
                        code={`{
  "country": "0",
  "service": "2redbeans"
}`}
                      />
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
                        Sample Response
                      </h4>
                      <CodeBlock
                        code={`{
  "status": "success",
  "server": "USA number",
  "data": {
    "price": 1360,
    "currency": "NGN"
  }
}`}
                      />
                    </div>
                  </div>
                </div>

                {/* Buy Number */}
                <div className="bg-white dark:bg-gray-800 rounded-[20px] sm:rounded-[24px] p-4 sm:p-6 shadow-sm border border-gray-100 dark:border-gray-700">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                    Buy Number
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <EndpointBadge method="POST" />
                        <span className="text-sm font-mono text-gray-600 dark:text-gray-400">
                          /api/service/1/purchase
                        </span>
                      </div>
                      <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mb-3 sm:mb-4">
                        Purchase a phone number for SMS verification
                      </p>
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
                        Request Body
                      </h4>
                      <CodeBlock
                        code={`{
  "country": "0",
  "service": "2redbeans"
}`}
                      />
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
                        Sample Response
                      </h4>
                      <CodeBlock
                        code={`{
  "status": "success",
  "server": "USA number",
  "data": {
    "number_order_id": "TEST_69A35519DB0CC",
    "number": "+14175515273",
    "activation_id": 85962633,
    "record_id": 17,
    "expire_at": "2026-02-28T21:10:33.900213Z",
    "cost": 1360,
    "server_id": "1"
  }
}`}
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Server 2 Section */}
            {activeSection === "server2" && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                <div className="bg-linear-to-br from-blue-500 to-cyan-600 rounded-[20px] sm:rounded-[24px] p-6 text-white shadow-xl">
                  <h2 className="text-xl sm:text-2xl font-bold mb-2">
                    Server 2 - All Countries
                  </h2>
                  <p className="text-white/90">
                    Access 205 countries with 1,900+ services
                  </p>
                </div>

                {/* Get Countries */}
                <div className="bg-white dark:bg-gray-800 rounded-[20px] sm:rounded-[24px] p-4 sm:p-6 shadow-sm border border-gray-100 dark:border-gray-700">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                    Get Countries
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <EndpointBadge method="GET" />
                        <span className="text-sm font-mono text-gray-600 dark:text-gray-400">
                          /api/service/2/countries
                        </span>
                      </div>
                      <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mb-3 sm:mb-4">
                        Fetch available countries for Server 2
                      </p>
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
                        Sample Response
                      </h4>
                      <CodeBlock
                        code={`{
  "service": "All country (server 2)",
  "countries": [
    {
      "name": "Afghanistan",
      "code": "74"
    },
    {
      "name": "Albania",
      "code": "155"
    },
    {
      "name": "Algeria",
      "code": "58"
    },
    {
      "name": "Angola",
      "code": "76"
    },
    {
      "name": "Anguilla",
      "code": "181"
    },
    {
      "name": "Antigua and Barbuda",
      "code": "169"
    },
    {
      "name": "Argentina",
      "code": "39"
    },
    {
      "name": "Armenia",
      "code": "148"
    }
  ]
}`}
                      />
                    </div>
                  </div>
                </div>

                {/* Get Services */}
                <div className="bg-white dark:bg-gray-800 rounded-[20px] sm:rounded-[24px] p-4 sm:p-6 shadow-sm border border-gray-100 dark:border-gray-700">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                    Get Services
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <EndpointBadge method="GET" />
                        <span className="text-sm font-mono text-gray-600 dark:text-gray-400">
                          /api/service/2/services
                        </span>
                      </div>
                      <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mb-3 sm:mb-4">
                        Fetch available services for Server 2
                      </p>
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
                        Sample Response
                      </h4>
                      <CodeBlock
                        code={`{
  "service": "All country (server 2)",
  "services": [
    {
      "name": "163.COM",
      "code": "wp"
    },
    {
      "name": "1688",
      "code": "hn"
    },
    {
      "name": "1and1",
      "code": "ahs"
    },
    {
      "name": "1xbet",
      "code": "wj"
    },
    {
      "name": "24betting",
      "code": "lh"
    },
    {
      "name": "2domains",
      "code": "erc"
    },
    {
      "name": "32red",
      "code": "qi"
    }
  ]
}`}
                      />
                    </div>
                  </div>
                </div>

                {/* Get Price */}
                <div className="bg-white dark:bg-gray-800 rounded-[20px] sm:rounded-[24px] p-4 sm:p-6 shadow-sm border border-gray-100 dark:border-gray-700">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                    Get Price
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <EndpointBadge method="POST" />
                        <span className="text-sm font-mono text-gray-600 dark:text-gray-400">
                          /api/service/2/price
                        </span>
                      </div>
                      <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mb-3 sm:mb-4">
                        Get pricing for a specific country and service
                      </p>
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
                        Request Body
                      </h4>
                      <CodeBlock
                        code={`{
  "country": "74",
  "service": "tg"
}`}
                      />
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
                        Sample Response
                      </h4>
                      <CodeBlock
                        code={`{
  "status": "success",
  "server": "All country (server 2)",
  "data": {
    "price": 1456,
    "currency": "NGN"
  }
}`}
                      />
                    </div>
                  </div>
                </div>

                {/* Buy Number */}
                <div className="bg-white dark:bg-gray-800 rounded-[20px] sm:rounded-[24px] p-4 sm:p-6 shadow-sm border border-gray-100 dark:border-gray-700">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                    Buy Number
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <EndpointBadge method="POST" />
                        <span className="text-sm font-mono text-gray-600 dark:text-gray-400">
                          /api/service/2/purchase
                        </span>
                      </div>
                      <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mb-3 sm:mb-4">
                        Purchase a phone number for SMS verification
                      </p>
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
                        Request Body
                      </h4>
                      <CodeBlock
                        code={`{
  "country": "74",
  "service": "tg"
}`}
                      />
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
                        Sample Response
                      </h4>
                      <CodeBlock
                        code={`{
  "status": "success",
  "server": "All country (server 2)",
  "data": {
    "number_order_id": "TEST_69A3572BDB65C",
    "number": "+16147498658",
    "activation_id": 20813281,
    "record_id": 20,
    "expire_at": "2026-02-28T21:19:23.902013Z",
    "cost": 1456,
    "server_id": "2"
  }
}`}
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Server 3 Section */}
            {activeSection === "server3" && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                <div className="bg-linear-to-br from-green-500 to-emerald-600 rounded-[20px] sm:rounded-[24px] p-6 text-white shadow-xl">
                  <h2 className="text-xl sm:text-2xl font-bold mb-2">
                    Server 3 - All Countries
                  </h2>
                  <p className="text-white/90">
                    Access 205 countries with multiple providers
                  </p>
                </div>

                {/* Get Provider */}
                <div className="bg-white dark:bg-gray-800 rounded-[20px] sm:rounded-[24px] p-4 sm:p-6 shadow-sm border border-gray-100 dark:border-gray-700">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                    Get Provider
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <EndpointBadge method="GET" />
                        <span className="text-sm font-mono text-gray-600 dark:text-gray-400">
                          /api/service/3/provider
                        </span>
                      </div>
                      <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mb-3 sm:mb-4">
                        Fetch available providers for Server 3
                      </p>
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
                        Sample Response
                      </h4>
                      <CodeBlock
                        code={`{
  "service": "All countries (server 3)",
  "provider": {
    "swift": "USA Number",
    "all_countries": "All countries"
  }
}`}
                      />
                    </div>
                  </div>
                </div>

                {/* Get Countries */}
                <div className="bg-white dark:bg-gray-800 rounded-[20px] sm:rounded-[24px] p-4 sm:p-6 shadow-sm border border-gray-100 dark:border-gray-700">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                    Get Countries
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <EndpointBadge method="GET" />
                        <span className="text-sm font-mono text-gray-600 dark:text-gray-400">
                          /api/service/3/countries
                        </span>
                      </div>
                      <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mb-3 sm:mb-4">
                        Fetch available countries for Server 3
                      </p>
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
                        Sample Response
                      </h4>
                      <CodeBlock
                        code={`{
  "service": "All countries (server 3)",
  "countries": [
    {
      "name": "United States",
      "code": "1"
    },
    {
      "name": "Kazakhstan",
      "code": "2"
    },
    {
      "name": "China",
      "code": "3"
    },
    {
      "name": "Russia",
      "code": "4"
    },
    {
      "name": "USA",
      "code": "5"
    },
    {
      "name": "Malaysia",
      "code": "6"
    }
  ]
}`}
                      />
                    </div>
                  </div>
                </div>

                {/* Get Services (All) */}
                <div className="bg-white dark:bg-gray-800 rounded-[20px] sm:rounded-[24px] p-4 sm:p-6 shadow-sm border border-gray-100 dark:border-gray-700">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                    Get Services (All Countries)
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <EndpointBadge method="GET" />
                        <span className="text-sm font-mono text-gray-600 dark:text-gray-400">
                          /api/service/3/services
                        </span>
                      </div>
                      <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mb-3 sm:mb-4">
                        Fetch all available services for Server 3
                      </p>
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
                        Sample Response
                      </h4>
                      <CodeBlock
                        code={`{
  "service": "All countries (server 3)",
  "services": [
    {
      "name": "VKontakte",
      "code": "1"
    },
    {
      "name": "WeChat",
      "code": "2"
    },
    {
      "name": "Telegram",
      "code": "3"
    },
    {
      "name": "OK",
      "code": "4"
    },
    {
      "name": "Instagram",
      "code": "5"
    },
    {
      "name": "Whatsapp",
      "code": "6"
    }
  ]
}`}
                      />
                    </div>
                  </div>
                </div>

                {/* Get Services (USA) */}
                <div className="bg-white dark:bg-gray-800 rounded-[20px] sm:rounded-[24px] p-4 sm:p-6 shadow-sm border border-gray-100 dark:border-gray-700">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                    Get Services (USA Provider)
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <EndpointBadge method="GET" />
                        <span className="text-sm font-mono text-gray-600 dark:text-gray-400">
                          /api/service/3/services?provider=swift
                        </span>
                      </div>
                      <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mb-3 sm:mb-4">
                        Fetch USA services with pricing and stock information
                      </p>
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
                        Query Parameters
                      </h4>
                      <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3 mb-3">
                        <code className="text-sm">provider=swift</code>
                      </div>
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
                        Sample Response
                      </h4>
                      <CodeBlock
                        code={`{
  "service": "All countries (server 3)",
  "services": [
    {
      "id": "whatsapp",
      "name": "WhatsApp",
      "stock": 441,
      "amount": 3025000,
      "max": "0.48"
    },
    {
      "id": "google",
      "name": "Google / Gmail",
      "stock": 2684,
      "amount": 1714600,
      "max": "0.34"
    },
    {
      "id": "telegram",
      "name": "Telegram",
      "stock": 985,
      "amount": 3226600,
      "max": "0.64"
    }
  ]
}`}
                      />
                    </div>
                  </div>
                </div>

                {/* Get Price (All Countries) */}
                <div className="bg-white dark:bg-gray-800 rounded-[20px] sm:rounded-[24px] p-4 sm:p-6 shadow-sm border border-gray-100 dark:border-gray-700">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                    Get Price (All Countries)
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <EndpointBadge method="POST" />
                        <span className="text-sm font-mono text-gray-600 dark:text-gray-400">
                          /api/service/3/price
                        </span>
                      </div>
                      <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mb-3 sm:mb-4">
                        Get pricing for a specific country and service
                      </p>
                      <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-3 border border-blue-200 dark:border-blue-800">
                        <p className="text-sm text-blue-800 dark:text-blue-300">
                          <strong>Note:</strong> USA provider services already
                          include pricing in the services response
                        </p>
                      </div>
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
                        Request Body
                      </h4>
                      <CodeBlock
                        code={`{
  "country": "1",
  "service": "3"
}`}
                      />
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
                        Sample Response
                      </h4>
                      <CodeBlock
                        code={`{
  "status": "success",
  "server": "All countries (server 3)",
  "data": {
    "price": 2400,
    "currency": "NGN"
  }
}`}
                      />
                    </div>
                  </div>
                </div>

                {/* Buy Number */}
                <div className="bg-white dark:bg-gray-800 rounded-[20px] sm:rounded-[24px] p-4 sm:p-6 shadow-sm border border-gray-100 dark:border-gray-700">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                    Buy Number
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <EndpointBadge method="POST" />
                        <span className="text-sm font-mono text-gray-600 dark:text-gray-400">
                          /api/service/3/purchase
                        </span>
                      </div>
                      <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mb-3 sm:mb-4">
                        Purchase a phone number for SMS verification
                      </p>
                      <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-3 border border-blue-200 dark:border-blue-800">
                        <p className="text-sm text-blue-800 dark:text-blue-300">
                          <strong>Tip:</strong> Use "swift" as country code for
                          USA numbers
                        </p>
                      </div>
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
                        Request Body
                      </h4>
                      <CodeBlock
                        code={`{
  "country": "1",
  "service": "3"
}`}
                      />
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
                        Sample Response
                      </h4>
                      <CodeBlock
                        code={`{
  "status": "success",
  "server": "All countries (server 3)",
  "data": {
    "number_order_id": "TEST_69A356ACB49E3",
    "number": "+14924908944",
    "activation_id": 18773265,
    "record_id": 19,
    "expire_at": "2026-02-28T21:17:16.743740Z",
    "cost": 2400,
    "server_id": "3"
  }
}`}
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Server 4 Section */}
            {activeSection === "server4" && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                <div className="bg-linear-to-br from-orange-500 to-red-600 rounded-[20px] sm:rounded-[24px] p-6 text-white shadow-xl">
                  <h2 className="text-xl sm:text-2xl font-bold mb-2">
                    Server 4 - All Countries
                  </h2>
                  <p className="text-white/90">
                    Alternative server with 205 countries access
                  </p>
                </div>

                {/* Get Countries */}
                <div className="bg-white dark:bg-gray-800 rounded-[20px] sm:rounded-[24px] p-4 sm:p-6 shadow-sm border border-gray-100 dark:border-gray-700">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                    Get Countries
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <EndpointBadge method="GET" />
                        <span className="text-sm font-mono text-gray-600 dark:text-gray-400">
                          /api/service/4/countries
                        </span>
                      </div>
                      <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mb-3 sm:mb-4">
                        Fetch available countries for Server 4
                      </p>
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
                        Sample Response
                      </h4>
                      <CodeBlock
                        code={`{
  "service": "All countries (server 4)",
  "countries": [
    {
      "name": "Afghanistan",
      "code": "74"
    },
    {
      "name": "Albania",
      "code": "155"
    },
    {
      "name": "Algeria",
      "code": "58"
    },
    {
      "name": "Angola",
      "code": "76"
    },
    {
      "name": "Argentina",
      "code": "39"
    },
    {
      "name": "Armenia",
      "code": "148"
    }
  ]
}`}
                      />
                    </div>
                  </div>
                </div>

                {/* Get Services */}
                <div className="bg-white dark:bg-gray-800 rounded-[20px] sm:rounded-[24px] p-4 sm:p-6 shadow-sm border border-gray-100 dark:border-gray-700">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                    Get Services
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <EndpointBadge method="GET" />
                        <span className="text-sm font-mono text-gray-600 dark:text-gray-400">
                          /api/service/4/services
                        </span>
                      </div>
                      <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mb-3 sm:mb-4">
                        Fetch available services for Server 4
                      </p>
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
                        Sample Response
                      </h4>
                      <CodeBlock
                        code={`{
  "service": "All countries (server 4)",
  "services": [
    {
      "name": "163.COM",
      "code": "wp"
    },
    {
      "name": "1688",
      "code": "hn"
    },
    {
      "name": "1and1",
      "code": "ahs"
    },
    {
      "name": "1xbet",
      "code": "wj"
    },
    {
      "name": "24betting",
      "code": "lh"
    },
    {
      "name": "2domains",
      "code": "erc"
    }
  ]
}`}
                      />
                    </div>
                  </div>
                </div>

                {/* Get Price */}
                <div className="bg-white dark:bg-gray-800 rounded-[20px] sm:rounded-[24px] p-4 sm:p-6 shadow-sm border border-gray-100 dark:border-gray-700">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                    Get Price
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <EndpointBadge method="POST" />
                        <span className="text-sm font-mono text-gray-600 dark:text-gray-400">
                          /api/service/4/price
                        </span>
                      </div>
                      <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mb-3 sm:mb-4">
                        Get pricing for a specific country and service
                      </p>
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
                        Request Body
                      </h4>
                      <CodeBlock
                        code={`{
  "country": "74",
  "service": "tg"
}`}
                      />
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
                        Sample Response
                      </h4>
                      <CodeBlock
                        code={`{
  "status": "success",
  "server": "All countries (server 4)",
  "data": {
    "price": 1456,
    "currency": "NGN"
  }
}`}
                      />
                    </div>
                  </div>
                </div>

                {/* Buy Number */}
                <div className="bg-white dark:bg-gray-800 rounded-[20px] sm:rounded-[24px] p-4 sm:p-6 shadow-sm border border-gray-100 dark:border-gray-700">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                    Buy Number
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <EndpointBadge method="POST" />
                        <span className="text-sm font-mono text-gray-600 dark:text-gray-400">
                          /api/service/4/purchase
                        </span>
                      </div>
                      <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mb-3 sm:mb-4">
                        Purchase a phone number for SMS verification
                      </p>
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
                        Request Body
                      </h4>
                      <CodeBlock
                        code={`{
  "country": "74",
  "service": "tg"
}`}
                      />
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
                        Sample Response
                      </h4>
                      <CodeBlock
                        code={`{
  "status": "success",
  "server": "All countries (server 4)",
  "data": {
    "number_order_id": "TEST_69A3580FDB8A2",
    "number": "+16147498659",
    "activation_id": 20813282,
    "record_id": 21,
    "expire_at": "2026-02-28T21:22:15.902013Z",
    "cost": 1456,
    "server_id": "4"
  }
}`}
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Server 5 Section */}
            {activeSection === "server5" && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                <div className="bg-linear-to-br from-pink-500 to-purple-600 rounded-[20px] sm:rounded-[24px] p-6 text-white shadow-xl">
                  <h2 className="text-xl sm:text-2xl font-bold mb-2">
                    Server 5 - All Countries
                  </h2>
                  <p className="text-white/90">
                    Additional server option with global coverage
                  </p>
                </div>

                {/* Get Countries */}
                <div className="bg-white dark:bg-gray-800 rounded-[20px] sm:rounded-[24px] p-4 sm:p-6 shadow-sm border border-gray-100 dark:border-gray-700">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                    Get Countries
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <EndpointBadge method="GET" />
                        <span className="text-sm font-mono text-gray-600 dark:text-gray-400">
                          /api/service/5/countries
                        </span>
                      </div>
                      <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mb-3 sm:mb-4">
                        Fetch available countries for Server 5
                      </p>
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
                        Sample Response
                      </h4>
                      <CodeBlock
                        code={`{
  "service": "All countries (server 5)",
  "countries": [
    {
      "name": "Afghanistan",
      "code": "74"
    },
    {
      "name": "Albania",
      "code": "155"
    },
    {
      "name": "Algeria",
      "code": "58"
    },
    {
      "name": "Angola",
      "code": "76"
    },
    {
      "name": "Argentina",
      "code": "39"
    },
    {
      "name": "Armenia",
      "code": "148"
    }
  ]
}`}
                      />
                    </div>
                  </div>
                </div>

                {/* Get Services */}
                <div className="bg-white dark:bg-gray-800 rounded-[20px] sm:rounded-[24px] p-4 sm:p-6 shadow-sm border border-gray-100 dark:border-gray-700">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                    Get Services
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <EndpointBadge method="GET" />
                        <span className="text-sm font-mono text-gray-600 dark:text-gray-400">
                          /api/service/5/services
                        </span>
                      </div>
                      <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mb-3 sm:mb-4">
                        Fetch available services for Server 5
                      </p>
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
                        Sample Response
                      </h4>
                      <CodeBlock
                        code={`{
  "service": "All countries (server 5)",
  "services": [
    {
      "name": "163.COM",
      "code": "wp"
    },
    {
      "name": "1688",
      "code": "hn"
    },
    {
      "name": "1and1",
      "code": "ahs"
    },
    {
      "name": "1xbet",
      "code": "wj"
    },
    {
      "name": "24betting",
      "code": "lh"
    },
    {
      "name": "2domains",
      "code": "erc"
    }
  ]
}`}
                      />
                    </div>
                  </div>
                </div>

                {/* Get Price */}
                <div className="bg-white dark:bg-gray-800 rounded-[20px] sm:rounded-[24px] p-4 sm:p-6 shadow-sm border border-gray-100 dark:border-gray-700">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                    Get Price
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <EndpointBadge method="POST" />
                        <span className="text-sm font-mono text-gray-600 dark:text-gray-400">
                          /api/service/5/price
                        </span>
                      </div>
                      <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mb-3 sm:mb-4">
                        Get pricing for a specific country and service
                      </p>
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
                        Request Body
                      </h4>
                      <CodeBlock
                        code={`{
  "country": "74",
  "service": "tg"
}`}
                      />
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
                        Sample Response
                      </h4>
                      <CodeBlock
                        code={`{
  "status": "success",
  "server": "All countries (server 5)",
  "data": {
    "price": 1456,
    "currency": "NGN"
  }
}`}
                      />
                    </div>
                  </div>
                </div>

                {/* Buy Number */}
                <div className="bg-white dark:bg-gray-800 rounded-[20px] sm:rounded-[24px] p-4 sm:p-6 shadow-sm border border-gray-100 dark:border-gray-700">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                    Buy Number
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <EndpointBadge method="POST" />
                        <span className="text-sm font-mono text-gray-600 dark:text-gray-400">
                          /api/service/5/purchase
                        </span>
                      </div>
                      <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mb-3 sm:mb-4">
                        Purchase a phone number for SMS verification
                      </p>
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
                        Request Body
                      </h4>
                      <CodeBlock
                        code={`{
  "country": "74",
  "service": "tg"
}`}
                      />
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
                        Sample Response
                      </h4>
                      <CodeBlock
                        code={`{
  "status": "success",
  "server": "All countries (server 5)",
  "data": {
    "number_order_id": "TEST_69A3590CDB9F3",
    "number": "+16147498660",
    "activation_id": 20813283,
    "record_id": 22,
    "expire_at": "2026-02-28T21:25:20.902013Z",
    "cost": 1456,
    "server_id": "5"
  }
}`}
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Number Orders Section */}
            {activeSection === "orders" && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                <div className="bg-gradient-primary-br rounded-[20px] sm:rounded-[24px] p-6 text-white shadow-xl">
                  <ShoppingCart className="w-10 h-10 sm:w-12 sm:h-12 mb-3 sm:mb-4" />
                  <h2 className="text-xl sm:text-2xl font-bold mb-2">
                    Number Orders Management
                  </h2>
                  <p className="text-white/90">
                    Manage your active numbers, check SMS messages, and handle
                    order lifecycle
                  </p>
                </div>

                {/* Get All Orders */}
                <div className="bg-white dark:bg-gray-800 rounded-[20px] sm:rounded-[24px] p-4 sm:p-6 shadow-sm border border-gray-100 dark:border-gray-700">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                    Get All Numbers
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <EndpointBadge method="GET" />
                        <span className="text-sm font-mono text-gray-600 dark:text-gray-400">
                          /api/service/numbers
                        </span>
                      </div>
                      <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mb-3 sm:mb-4">
                        Retrieve all your purchased numbers and their current
                        status
                      </p>
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
                        Sample Response
                      </h4>
                      <CodeBlock
                        code={`[
  {
    "otp": "62-966",
    "server_service": "All countries (server 2)",
    "order_type": "buy",
    "service_name": "WeChat",
    "status": "cancelled",
    "number_order_id": "df7c4f48-9554-40c3-bc29-a9cc821d33dd"
  },
  {
    "otp": null,
    "number": "+16163531255",
    "server_service": "All countries (server 2)",
    "order_type": "buy",
    "service_name": "WeChat",
    "status": "pending_sms",
    "number_order_id": "b66849c8-ba4e-45f4-8a6f-6da04a2be2cc"
  }
]`}
                      />
                    </div>

                    <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-3 border border-blue-200 dark:border-blue-800">
                      <h4 className="text-sm font-semibold text-blue-900 dark:text-blue-100 mb-2">
                        Response Fields
                      </h4>
                      <ul className="text-sm text-blue-800 dark:text-blue-300 space-y-1">
                        <li>
                          <strong>otp:</strong> The verification code received
                          (null if not yet received)
                        </li>
                        <li>
                          <strong>number:</strong> The phone number (only shown
                          for pending orders)
                        </li>
                        <li>
                          <strong>server_service:</strong> Which server the
                          number is from
                        </li>
                        <li>
                          <strong>service_name:</strong> The service the number
                          was purchased for
                        </li>
                        <li>
                          <strong>status:</strong> Current order status
                          (pending_sms, cancelled, completed)
                        </li>
                        <li>
                          <strong>number_order_id:</strong> Unique identifier
                          for the order
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Get Number OTP */}
                <div className="bg-white dark:bg-gray-800 rounded-[20px] sm:rounded-[24px] p-4 sm:p-6 shadow-sm border border-gray-100 dark:border-gray-700">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                    Get Number OTP
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <EndpointBadge method="POST" />
                        <span className="text-sm font-mono text-gray-600 dark:text-gray-400">
                          /api/service/number/otp
                        </span>
                      </div>
                      <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mb-3 sm:mb-4">
                        Check if an OTP/verification code has been received for
                        a specific number
                      </p>
                      <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-3 border border-blue-200 dark:border-blue-800">
                        <p className="text-sm text-blue-800 dark:text-blue-300">
                          <strong>Tip:</strong> Poll this endpoint every 5-10
                          seconds to check for new codes
                        </p>
                      </div>
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
                        Request Body
                      </h4>
                      <CodeBlock
                        code={`{
  "number": "+13207772050"
}`}
                      />
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
                        Sample Response
                      </h4>
                      <CodeBlock
                        code={`{
  "otp": "23134",
  "number": "+13207772050",
  "expire_at": null
}`}
                      />
                    </div>

                    <div className="bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-3 border border-yellow-200 dark:border-yellow-800">
                      <p className="text-sm text-yellow-800 dark:text-yellow-300">
                        <strong>Note:</strong> If no OTP has been received yet,
                        the otp field will be null
                      </p>
                    </div>
                  </div>
                </div>

                {/* Cancel Number */}
                <div className="bg-white dark:bg-gray-800 rounded-[20px] sm:rounded-[24px] p-4 sm:p-6 shadow-sm border border-gray-100 dark:border-gray-700">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                    Cancel Number
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <EndpointBadge method="POST" />
                        <span className="text-sm font-mono text-gray-600 dark:text-gray-400">
                          /api/service/:server_id/cancel
                        </span>
                      </div>
                      <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mb-3 sm:mb-4">
                        Cancel an active number order
                      </p>
                      <div className="bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-3 border border-yellow-200 dark:border-yellow-800">
                        <p className="text-sm text-yellow-800 dark:text-yellow-300">
                          <strong>Important:</strong> Replace :server_id in the
                          URL with the appropriate server ID (1, 2, 3, 4, or 5)
                          for your order
                        </p>
                      </div>
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
                        URL Parameters
                      </h4>
                      <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3 mb-3">
                        <code className="text-sm">server_id</code>
                        <span className="text-sm text-gray-600 dark:text-gray-400 ml-2">
                          - The server ID (1-5) from which the number was
                          purchased
                        </span>
                      </div>
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
                        Request Body
                      </h4>
                      <CodeBlock
                        code={`{
  "number_order_id": "14e668d2-2115-4dbe-9bca-d6ff17a4b4b2"
}`}
                      />
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
                        Sample Response
                      </h4>
                      <CodeBlock
                        code={`{
  "status": "success",
  "server": "All countries (server 2)",
  "data": {
    "message": "Order cancelled successfully"
  }
}`}
                      />
                    </div>

                    <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-3 border border-blue-200 dark:border-blue-800">
                      <h4 className="text-sm font-semibold text-blue-900 dark:text-blue-100 mb-2">
                        Cancel Endpoints by Server
                      </h4>
                      <ul className="text-sm text-blue-800 dark:text-blue-300 space-y-1">
                        <li>
                          <code>/api/service/1/cancel</code> - Server 1 (USA
                          Numbers)
                        </li>
                        <li>
                          <code>/api/service/2/cancel</code> - Server 2 (All
                          Countries)
                        </li>
                        <li>
                          <code>/api/service/3/cancel</code> - Server 3 (All
                          Countries)
                        </li>
                        <li>
                          <code>/api/service/4/cancel</code> - Server 4 (All
                          Countries)
                        </li>
                        <li>
                          <code>/api/service/5/cancel</code> - Server 5 (All
                          Countries)
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Order Status Reference */}
                <div className="bg-white dark:bg-gray-800 rounded-[20px] sm:rounded-[24px] p-4 sm:p-6 shadow-sm border border-gray-100 dark:border-gray-700">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                    Order Status Reference
                  </h3>
                  <div className="space-y-3">
                    <div className="flex flex-col sm:flex-row items-start gap-2 sm:gap-3 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <div className="w-24 sm:w-32 shrink-0">
                        <span className="px-2 py-1 bg-blue-500 text-white text-xs font-bold rounded">
                          pending_sms
                        </span>
                      </div>
                      <p className="text-sm text-gray-700 dark:text-gray-300">
                        Number is active and waiting for SMS messages. Poll the
                        OTP endpoint to check for codes.
                      </p>
                    </div>

                    <div className="flex flex-col sm:flex-row items-start gap-2 sm:gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <div className="w-24 sm:w-32 shrink-0">
                        <span className="px-2 py-1 bg-green-500 text-white text-xs font-bold rounded">
                          completed
                        </span>
                      </div>
                      <p className="text-sm text-gray-700 dark:text-gray-300">
                        SMS received successfully. The OTP is available in the
                        order details.
                      </p>
                    </div>

                    <div className="flex flex-col sm:flex-row items-start gap-2 sm:gap-3 p-3 bg-red-50 dark:bg-red-900/20 rounded-lg">
                      <div className="w-24 sm:w-32 shrink-0">
                        <span className="px-2 py-1 bg-red-500 text-white text-xs font-bold rounded">
                          cancelled
                        </span>
                      </div>
                      <p className="text-sm text-gray-700 dark:text-gray-300">
                        Order was cancelled by user or system. No further
                        messages will be received.
                      </p>
                    </div>

                    <div className="flex flex-col sm:flex-row items-start gap-2 sm:gap-3 p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                      <div className="w-24 sm:w-32 shrink-0">
                        <span className="px-2 py-1 bg-yellow-500 text-white text-xs font-bold rounded">
                          expired
                        </span>
                      </div>
                      <p className="text-sm text-gray-700 dark:text-gray-300">
                        Order expired without receiving messages. Typically
                        happens after 20 minutes.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Example Workflow */}
                <div className="bg-white dark:bg-gray-800 rounded-[20px] sm:rounded-[24px] p-4 sm:p-6 shadow-sm border border-gray-100 dark:border-gray-700">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                    Example Workflow
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <div className="w-7 h-7 sm:w-8 sm:h-8 bg-primary-purple text-white rounded-full flex items-center justify-center shrink-0 font-bold text-sm">
                        1
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white mb-1">
                          Purchase a Number
                        </h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          Use the appropriate server endpoint to purchase a
                          number for your desired service
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-7 h-7 sm:w-8 sm:h-8 bg-primary-purple text-white rounded-full flex items-center justify-center shrink-0 font-bold text-sm">
                        2
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white mb-1">
                          Save Order Details
                        </h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          Store the number_order_id and phone number from the
                          purchase response
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-7 h-7 sm:w-8 sm:h-8 bg-primary-purple text-white rounded-full flex items-center justify-center shrink-0 font-bold text-sm">
                        3
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white mb-1">
                          Poll for OTP
                        </h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          Call{" "}
                          <code className="text-primary-purple">
                            /api/service/number/otp
                          </code>{" "}
                          with the phone number every 5-10 seconds
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-7 h-7 sm:w-8 sm:h-8 bg-primary-purple text-white rounded-full flex items-center justify-center shrink-0 font-bold text-sm">
                        4
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white mb-1">
                          Receive OTP
                        </h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          When the otp field is not null, extract and use the
                          verification code
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-7 h-7 sm:w-8 sm:h-8 bg-primary-purple text-white rounded-full flex items-center justify-center shrink-0 font-bold text-sm">
                        5
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white mb-1">
                          Cancel Order (Optional)
                        </h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          After receiving the code, cancel the order using{" "}
                          <code className="text-primary-purple">
                            /api/service/:server_id/cancel
                          </code>
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Best Practices */}
                <div className="bg-linear-to-br from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 rounded-[20px] sm:rounded-[24px] p-6 border border-purple-200 dark:border-purple-800">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                    Best Practices
                  </h3>
                  <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                    <li className="flex items-start gap-2">
                      <span className="text-primary-purple mt-0.5">•</span>
                      <span>
                        Poll{" "}
                        <code className="text-primary-purple">
                          /api/service/number/otp
                        </code>{" "}
                        every 5-10 seconds for active orders
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary-purple mt-0.5">•</span>
                      <span>
                        Use{" "}
                        <code className="text-primary-purple">
                          /api/service/numbers
                        </code>{" "}
                        to get an overview of all your orders
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary-purple mt-0.5">•</span>
                      <span>
                        Cancel orders after receiving the code to free up
                        resources
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary-purple mt-0.5">•</span>
                      <span>
                        Store number_order_id in your database for tracking
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary-purple mt-0.5">•</span>
                      <span>
                        Implement webhook handlers for real-time OTP
                        notifications (see API Keys section)
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary-purple mt-0.5">•</span>
                      <span>
                        Handle expired orders gracefully - they won't receive
                        any more messages
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary-purple mt-0.5">•</span>
                      <span>
                        Use the correct server_id when cancelling (check
                        server_service field from numbers list)
                      </span>
                    </li>
                  </ul>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
