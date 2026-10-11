import { useState, useMemo, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Search,
  ArrowLeft,
  Globe,
  Check,
  Clock,
  Wallet,
  ChevronRight,
  X,
  Loader2,
} from "lucide-react";
import AppHeader from "../components/ui/AppHeader";
import { useNavigate } from "react-router-dom";
import { formatNaira, getCountryCode, getServiceLogoUrl } from "../lib/utils";
import { useOrders } from "../contexts/OrderContext";
import { useUser } from "../contexts/UserContext";
import { getServerConfig, getStepLabel } from "../lib/serverConfig";

const SERVICE_SORT_PREFIX_REGEX = /^(\d+)\s*::\s*(.+)$/;

const getServiceMeta = (service) => {
  const rawName = service?.name ?? service?.service ?? "";
  const normalizedName = String(rawName).trim();
  const match = normalizedName.match(SERVICE_SORT_PREFIX_REGEX);

  if (match) {
    return {
      displayName: match[2].trim(),
      sortOrder: Number.parseInt(match[1], 10),
    };
  }

  return {
    displayName: normalizedName || "Unknown",
    sortOrder: Number.POSITIVE_INFINITY,
  };
};

export default function BuyNumber() {
  const navigate = useNavigate();
  const { balance, fetchProfile } = useUser();
  const {
    fetchServers,
    fetchCountries,
    fetchServices,
    fetchProvider,
    getPrice,
    purchaseNumber,
    loading,
  } = useOrders();

  // Server and configuration state
  const [servers, setServers] = useState([]);
  const [selectedServer, setSelectedServer] = useState(null);
  const [serverConfig, setServerConfig] = useState(null);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);

  // Selection state
  const [providers, setProviders] = useState([]);
  const [selectedProvider, setSelectedProvider] = useState(null);
  const [countries, setCountries] = useState([]);
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [services, setServices] = useState([]);
  const [selectedService, setSelectedService] = useState(null);
  const [priceData, setPriceData] = useState(null);

  // UI state
  const [searchQuery, setSearchQuery] = useState("");
  const [countrySearchQuery, setCountrySearchQuery] = useState("");

  // Load servers on mount
  useEffect(() => {
    loadServers();
  }, []);

  const loadServers = async () => {
    const data = await fetchServers();
    const sortedServers = [...(data || [])].sort((a, b) => {
      const serverA = getServiceMeta(a);
      const serverB = getServiceMeta(b);

      if (serverA.sortOrder !== serverB.sortOrder) {
        return serverA.sortOrder - serverB.sortOrder;
      }

      return serverA.displayName.localeCompare(serverB.displayName);
    });

    setServers(sortedServers);
  };

  // Get current step name
  // For Server 3 with swift provider, skip country step
  const getEffectiveSteps = () => {
    if (!serverConfig) return [];

    // Server 3 with swift provider: skip country step
    if (selectedServer?.id === 3 && selectedProvider?.code === "swift") {
      return serverConfig.steps.filter((step) => step !== "country");
    }

    return serverConfig.steps;
  };

  const effectiveSteps = getEffectiveSteps();
  const currentStep = effectiveSteps[currentStepIndex] || "server";
  const totalSteps = effectiveSteps.length;

  const handleServerSelect = async (server) => {
    setSelectedServer(server);
    const config = getServerConfig(server.id);
    setServerConfig(config);
    setCurrentStepIndex(0);

    // Reset all selections
    setSelectedProvider(null);
    setSelectedCountry(null);
    setSelectedService(null);
    setPriceData(null);

    const serverId = server.id;

    // Handle USA only servers - go directly to services
    if (config?.type === "usa_only") {
      const servicesData = await fetchServices(serverId);
      if (servicesData && servicesData.services) {
        setServices(servicesData.services);
      }
      return;
    }

    // Handle Server 3 - fetch provider options first
    if (serverId === 3) {
      const providerData = await fetchProvider(serverId);
      if (providerData && providerData.provider) {
        // Convert provider object to array
        const providerArray = Object.entries(providerData.provider).map(
          ([code, name]) => ({ code, name }),
        );
        setProviders(providerArray);
      }
      return;
    }

    // Handle Servers 2, 4, 5, 7 - fetch countries
    if (config?.hasCountries) {
      const countriesData = await fetchCountries(serverId);
      if (countriesData && countriesData.countries) {
        setCountries(countriesData.countries);
      }
    }
  };

  const handleProviderSelect = async (provider) => {
    setSelectedProvider(provider);
    const serverId = selectedServer.id;

    // Server 3: Check if swift provider (USA Number)
    if (serverId === 3) {
      if (provider.code === "swift") {
        // Swift provider = USA Number, skip country selection
        // Use "swift" as the country code in API calls
        setSelectedCountry({ code: "swift", name: "USA" });

        // Fetch services filtered by swift provider
        setCurrentStepIndex(currentStepIndex + 1);
        const servicesData = await fetchServices(serverId, provider.code);
        if (servicesData && servicesData.services) {
          setServices(servicesData.services);
        }
      } else {
        // All countries provider - show country selection
        setCurrentStepIndex(currentStepIndex + 1);
        const countriesData = await fetchCountries(serverId);
        if (countriesData && countriesData.countries) {
          setCountries(countriesData.countries);
        }
      }
    }
  };

  const handleCountrySelect = async (country) => {
    setSelectedCountry(country);
    setCurrentStepIndex(currentStepIndex + 1);

    const serverId = selectedServer.id;

    // Server 5 and 7: Fetch services filtered by country
    if (serverId === 5 || serverId === 7) {
      const servicesData = await fetchServices(serverId, country.code);
      if (servicesData && servicesData.services) {
        setServices(servicesData.services);
      }
      return;
    }

    // Server 3: Fetch services filtered by provider
    if (serverId === 3 && selectedProvider) {
      const servicesData = await fetchServices(serverId, selectedProvider.code);
      if (servicesData && servicesData.services) {
        setServices(servicesData.services);
      }
      return;
    }

    // Servers 2, 4: Fetch all services
    const servicesData = await fetchServices(serverId);
    if (servicesData && servicesData.services) {
      setServices(servicesData.services);
    }
  };

  const handleServiceSelect = async (service) => {
    // Normalize service object to ensure it has a 'code' field
    // Server 3 with swift provider uses 'id' instead of 'code'
    const normalizedService = {
      ...service,
      code: service.code || service.id,
    };

    setSelectedService(normalizedService);
    const serverId = selectedServer.id;

    // Server 3 with swift provider: Price is already in the service response
    if (serverId === 3 && selectedProvider?.code === "swift") {
      // Create price data from service response
      // amount is in kobo (smallest currency unit), convert to naira
      const priceInNaira = service.amount ? service.amount : 0;

      setPriceData({
        status: "success",
        server: getServiceMeta(selectedServer).displayName,
        data: {
          price: priceInNaira,
          currency: "NGN",
        },
      });

      setCurrentStepIndex(currentStepIndex + 1);
      return;
    }

    // Server 5: Need to fetch providers based on country + service
    if (serverId === 5 && selectedCountry) {
      setCurrentStepIndex(currentStepIndex + 1);
      const serviceCode = normalizedService.code;
      const providerData = await fetchProvider(
        serverId,
        selectedCountry.code,
        serviceCode,
      );
      if (providerData && providerData.providers) {
        // Sort providers by success rate in descending order
        const sortedProviders = [...providerData.providers].sort((a, b) => {
          const rateA = parseFloat(a.rate) || 0;
          const rateB = parseFloat(b.rate) || 0;
          return rateB - rateA;
        });
        setProviders(sortedProviders);
      }
      return;
    }

    // Other servers: Get price and move to confirm
    await getPriceAndConfirm(normalizedService);
  };

  const handleProviderSelectForServer5 = async (provider) => {
    setSelectedProvider(provider);
    await getPriceAndConfirm(selectedService, provider);
  };

  const getPriceAndConfirm = async (service, provider = null) => {
    const serverId = selectedServer.id;
    const config = getServerConfig(serverId);

    // Determine country code
    let countryCode = config?.defaultCountry || "0";
    if (selectedCountry) {
      countryCode = selectedCountry.code;
    }

    // Handle both 'code' and 'id' fields (Server 3 uses 'id' for swift provider)
    const serviceCode = service.code || service.id;

    // Get price
    const price = await getPrice(
      serverId,
      countryCode,
      serviceCode,
      provider?.code || selectedProvider?.code,
    );

    if (price) {
      setPriceData(price);
      setCurrentStepIndex(currentStepIndex + 1);
    }
  };

  const handleBuy = async () => {
    const serverId = selectedServer.id;
    const config = getServerConfig(serverId);

    // Determine country code
    let countryCode = config?.defaultCountry || "0";
    if (selectedCountry) {
      countryCode = selectedCountry.code;
    }

    // Handle both 'code' and 'id' fields (Server 3 uses 'id' for swift provider)
    const serviceCode = selectedService.code || selectedService.id;

    const result = await purchaseNumber(
      serverId,
      countryCode,
      serviceCode,
      selectedProvider?.code,
    );

    if (result && result.status === "success") {
      await fetchProfile();

      // Navigate to orders page with the new order data
      // The order details will be in result.data or result.order
      const orderData = result.data || result.order || result;

      // Navigate to orders page and pass the order ID to auto-open details
      navigate("/orders", {
        state: {
          openOrderId: orderData.number_order_id || orderData.id,
          newOrder: true,
        },
      });
    }
  };

  const handleBack = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex(currentStepIndex - 1);

      // Clear data for the step we're going back from
      const stepWeAreLeaving = effectiveSteps[currentStepIndex];
      if (stepWeAreLeaving === "confirm") {
        setPriceData(null);
      } else if (stepWeAreLeaving === "provider" && selectedServer.id === 5) {
        setProviders([]);
        setSelectedProvider(null);
      } else if (stepWeAreLeaving === "service") {
        setSelectedService(null);
        // For Server 3 with swift, also clear the auto-set country
        if (selectedServer.id === 3 && selectedProvider?.code === "swift") {
          setSelectedCountry(null);
        }
      } else if (stepWeAreLeaving === "country") {
        setSelectedCountry(null);
      }
    } else {
      // Go back to server selection
      setSelectedServer(null);
      setServerConfig(null);
      setCurrentStepIndex(0);
      setSelectedProvider(null);
      setSelectedCountry(null);
      setSelectedService(null);
      setPriceData(null);
    }
  };

  const sortedServices = useMemo(() => {
    return [...services].sort((a, b) => {
      const serviceA = getServiceMeta(a);
      const serviceB = getServiceMeta(b);

      if (serviceA.sortOrder !== serviceB.sortOrder) {
        return serviceA.sortOrder - serviceB.sortOrder;
      }

      return serviceA.displayName.localeCompare(serviceB.displayName);
    });
  }, [services]);

  const filteredServices = useMemo(() => {
    if (!searchQuery.trim()) {
      return sortedServices;
    }
    return sortedServices.filter((s) => {
      const { displayName: serviceName } = getServiceMeta(s);
      return serviceName.toLowerCase().includes(searchQuery.toLowerCase());
    });
  }, [searchQuery, sortedServices]);

  const filteredCountries = useMemo(() => {
    if (!countrySearchQuery.trim()) {
      return countries;
    }
    return countries.filter(
      (c) =>
        c.name.toLowerCase().includes(countrySearchQuery.toLowerCase()) ||
        c.code.toLowerCase().includes(countrySearchQuery.toLowerCase()),
    );
  }, [countrySearchQuery, countries]);

  const hasSearchResults = searchQuery.trim() && filteredServices.length > 0;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-24 md:pb-8">
      <AppHeader title="Buy Number" />

      <div className="max-w-2xl mx-auto px-4 py-6">
        {/* Progress Indicator - Only show when server is selected */}
        {selectedServer && serverConfig && (
          <div className="mb-6">
            <div className="flex items-center justify-between relative">
              {effectiveSteps.map((stepName, index) => (
                <div
                  key={stepName}
                  className="flex flex-col items-center relative z-10 flex-1"
                >
                  <button
                    onClick={() =>
                      index < currentStepIndex && setCurrentStepIndex(index)
                    }
                    disabled={index > currentStepIndex}
                    className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
                      currentStepIndex >= index
                        ? "bg-primary-purple text-white shadow-lg shadow-purple-500/30"
                        : "bg-gray-200 dark:bg-gray-700 text-gray-400"
                    } ${index < currentStepIndex ? "cursor-pointer hover:scale-110" : index === currentStepIndex ? "" : "cursor-not-allowed"}`}
                  >
                    {currentStepIndex > index ? (
                      <Check className="w-5 h-5" />
                    ) : (
                      index + 1
                    )}
                  </button>
                  <span
                    className={`text-xs mt-2 font-medium transition-colors ${
                      currentStepIndex >= index
                        ? "text-gray-900 dark:text-white"
                        : "text-gray-400 dark:text-gray-500"
                    }`}
                  >
                    {getStepLabel(stepName)}
                  </span>
                </div>
              ))}

              {/* Progress Line */}
              <div className="absolute top-5 left-0 right-0 h-0.5 bg-gray-200 dark:bg-gray-700 z-0">
                <div
                  className="h-full bg-primary-purple transition-all duration-300 ease-in-out"
                  style={{
                    width: `${totalSteps > 1 ? (currentStepIndex / (totalSteps - 1)) * 100 : 0}%`,
                  }}
                />
              </div>
            </div>
          </div>
        )}

        {/* Loading Overlay */}
        {loading && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center">
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 flex flex-col items-center gap-3">
              <Loader2 className="w-8 h-8 text-primary-purple animate-spin" />
              <p className="text-gray-900 dark:text-white font-medium">
                Loading...
              </p>
            </div>
          </div>
        )}

        {/* Server Selection */}
        {!selectedServer && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-4"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                Choose Server
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-3">
              {servers.map((server, index) => (
                <motion.button
                  key={index}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleServerSelect(server)}
                  className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all border border-gray-100 dark:border-gray-700 text-left group"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="bg-primary-purple p-3 rounded-xl">
                        <Globe className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <span className="text-lg font-semibold text-gray-900 dark:text-white block">
                          {getServiceMeta(server).displayName}
                        </span>
                        <span className="text-sm text-gray-500 dark:text-gray-400">
                          {server.description}
                        </span>
                      </div>
                    </div>
                    <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-primary-purple transition-colors" />
                  </div>
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}

        {/* Provider Selection (Server 3 - before country/service) */}
        {selectedServer &&
          selectedServer.id === 3 &&
          currentStep === "provider" && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-4"
            >
              <div className="flex items-center gap-3 mb-6">
                <button
                  onClick={handleBack}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
                >
                  <ArrowLeft className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                </button>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Select Provider
                </h2>
              </div>

              <div className="grid grid-cols-1 gap-3">
                {providers.map((provider, index) => (
                  <motion.button
                    key={index}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleProviderSelect(provider)}
                    className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all border border-gray-100 dark:border-gray-700 text-left group"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="bg-primary-purple p-3 rounded-xl">
                          <Globe className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <span className="text-lg font-semibold text-gray-900 dark:text-white block">
                            {provider.name}
                          </span>
                        </div>
                      </div>
                      <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-primary-purple transition-colors" />
                    </div>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}

        {/* Country Selection */}
        {selectedServer && currentStep === "country" && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-4"
          >
            <div className="flex items-center gap-3 mb-6">
              <button
                onClick={handleBack}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
              >
                <ArrowLeft className="w-5 h-5 text-gray-600 dark:text-gray-400" />
              </button>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                Select Country
              </h2>
            </div>

            {/* Search Bar */}
            <div className="relative mb-4">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search countries..."
                value={countrySearchQuery}
                onChange={(e) => setCountrySearchQuery(e.target.value)}
                className="w-full pl-12 pr-10 py-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-purple text-gray-900 dark:text-white"
              />
              {countrySearchQuery && (
                <button
                  onClick={() => setCountrySearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors"
                >
                  <X className="w-4 h-4 text-gray-400" />
                </button>
              )}
            </div>

            {/* Results Count */}
            <div className="flex items-center justify-between mb-3">
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {countrySearchQuery
                  ? `${filteredCountries.length} result${filteredCountries.length !== 1 ? "s" : ""}`
                  : `${countries.length} countries available`}
              </p>
            </div>

            {/* Countries List with scroll */}
            <div className="max-h-[calc(100vh-340px)] overflow-y-auto pr-1 -mr-1 custom-scrollbar">
              <div className="space-y-3 pb-4">
                {filteredCountries.map((country, index) => (
                  <motion.button
                    key={index}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleCountrySelect(country)}
                    className="w-full bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm hover:shadow-md transition-all border border-gray-100 dark:border-gray-700 text-left group"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg overflow-hidden flex items-center justify-center bg-gray-100 dark:bg-gray-700 shrink-0">
                          {(() => {
                            const countryCode = getCountryCode(country.name);
                            return countryCode ? (
                              <img
                                src={`https://flagsapi.com/${countryCode.toUpperCase()}/flat/64.png`}
                                alt={`${country.name} flag`}
                                className="w-full h-full object-cover"
                                loading="lazy"
                                onError={(e) => {
                                  e.target.style.display = "none";
                                  e.target.parentElement.innerHTML =
                                    '<div class="text-gray-400 text-xs font-semibold">' +
                                    country.name.substring(0, 2).toUpperCase() +
                                    "</div>";
                                }}
                              />
                            ) : (
                              <div className="text-gray-400 text-xs font-semibold">
                                {country.name.substring(0, 2).toUpperCase()}
                              </div>
                            );
                          })()}
                        </div>
                        <div className="min-w-0">
                          <p className="font-semibold text-gray-900 dark:text-white truncate">
                            {country.name}
                          </p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            Code: {country.code}
                          </p>
                        </div>
                      </div>
                      <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-primary-purple transition-colors" />
                    </div>
                  </motion.button>
                ))}
              </div>

              {/* No Results */}
              {countrySearchQuery && filteredCountries.length === 0 && (
                <div className="text-center py-12">
                  <div className="bg-gray-100 dark:bg-gray-800 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Search className="w-8 h-8 text-gray-400" />
                  </div>
                  <p className="text-gray-500 dark:text-gray-400 mb-2">
                    No countries found
                  </p>
                  <p className="text-sm text-gray-400 dark:text-gray-500">
                    Try searching with a different term
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* Service Selection */}
        {selectedServer && currentStep === "service" && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-4"
          >
            <div className="flex items-center gap-3 mb-6">
              <button
                onClick={handleBack}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
              >
                <ArrowLeft className="w-5 h-5 text-gray-600 dark:text-gray-400" />
              </button>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                Select Service
              </h2>
            </div>

            {/* Search Bar */}
            <div className="relative mb-4">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search services..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-10 py-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-purple text-gray-900 dark:text-white"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors"
                >
                  <X className="w-4 h-4 text-gray-400" />
                </button>
              )}
            </div>

            {/* Results Count */}
            <div className="flex items-center justify-between mb-3">
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {hasSearchResults
                  ? `${filteredServices.length} result${filteredServices.length !== 1 ? "s" : ""}`
                  : `${services.length} services available`}
              </p>
            </div>

            {/* Service Grid with max height and scroll */}
            <div className="max-h-[calc(100vh-380px)] overflow-y-auto pr-1 -mr-1 custom-scrollbar">
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 pb-4">
                {filteredServices.map((service) => {
                  // Handle both 'code' and 'id' fields (Server 3 uses 'id' for swift provider)
                  const serviceCode = service.code || service.id;
                  const { displayName: serviceName } = getServiceMeta(service);
                  const logoUrl = getServiceLogoUrl(serviceName);

                  // Check if this is Server 3 swift provider (has stock/amount data)
                  const hasStockInfo =
                    service.stock !== undefined && service.amount !== undefined;
                  const priceInNaira = hasStockInfo
                    ? service.amount 
                    : null;

                  return (
                    <motion.button
                      key={serviceCode}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleServiceSelect(service)}
                      className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm hover:shadow-md transition-all border border-gray-100 dark:border-gray-700 group flex flex-col items-center"
                    >
                      <div className="w-12 h-12 rounded-lg mb-2 flex items-center justify-center bg-gray-100 dark:bg-gray-700/50 p-2">
                        {logoUrl ? (
                          <img
                            src={logoUrl}
                            alt={`${serviceName} logo`}
                            className="w-full h-full object-contain"
                            loading="lazy"
                            onError={(e) => {
                              // Fallback to Globe icon if logo fails to load
                              e.target.style.display = "none";
                              const parent = e.target.parentElement;
                              if (
                                parent &&
                                !parent.querySelector(".fallback-icon")
                              ) {
                                const icon = document.createElement("div");
                                icon.className =
                                  "fallback-icon w-full h-full flex items-center justify-center";
                                icon.innerHTML =
                                  '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-primary-purple"><circle cx="12" cy="12" r="10"></circle><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"></path><path d="M2 12h20"></path></svg>';
                                parent.appendChild(icon);
                              }
                            }}
                          />
                        ) : (
                          <Globe className="w-5 h-5 text-primary-purple" />
                        )}
                      </div>
                      <p className="text-xs font-semibold text-gray-900 dark:text-white text-center line-clamp-2 mb-1">
                        {serviceName}
                      </p>
                      {hasStockInfo && (
                        <div className="w-full space-y-1">
                          <p className="text-xs text-primary-purple font-bold text-center">
                            {formatNaira(priceInNaira)}
                          </p>
                          <p className="text-[10px] text-gray-500 dark:text-gray-400 text-center">
                            Stock: {service.stock}
                          </p>
                        </div>
                      )}
                    </motion.button>
                  );
                })}
              </div>

              {/* No Results */}
              {searchQuery && filteredServices.length === 0 && (
                <div className="text-center py-12">
                  <div className="bg-gray-100 dark:bg-gray-800 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Search className="w-8 h-8 text-gray-400" />
                  </div>
                  <p className="text-gray-500 dark:text-gray-400 mb-2">
                    No services found
                  </p>
                  <p className="text-sm text-gray-400 dark:text-gray-500">
                    Try searching with a different term
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* Provider Selection (Server 5 - after service) */}
        {selectedServer &&
          selectedServer.id === 5 &&
          currentStep === "provider" && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-4"
            >
              <div className="flex items-center gap-3 mb-6">
                <button
                  onClick={handleBack}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
                >
                  <ArrowLeft className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                </button>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Select Provider
                </h2>
              </div>

              <div className="space-y-3">
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {providers.length} provider
                  {providers.length !== 1 ? "s" : ""} available for{" "}
                  {getServiceMeta(selectedService).displayName} in{" "}
                  {selectedCountry?.name}
                </p>
                {/* <p className=" text-xs  text-primary-purple dark:text-gray-400">
                                For fast OTP delivery, purchase using the provider with the Highest success rate
                              </p> */}

                <div className="grid grid-cols-1 gap-3">
                  {providers.map((provider, index) => (
                    <motion.button
                      key={index}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleProviderSelectForServer5(provider)}
                      className={`rounded-xl p-4 shadow-sm hover:shadow-md transition-all text-left group ${
                        index === 0 && parseFloat(provider.rate) > 0
                          ? "border-2 border-green-500 ring-2 ring-green-500/20 bg-green-50 dark:bg-green-900/20"
                          : "bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700"
                      }`}
                    >
                      <div className="flex items-center justify-between w-full">
                        <div className="flex items-center gap-4 grow min-w-0">
                          <div className="flex flex-col min-w-0">
                            <div className="flex items-center gap-2 min-w-0">
                              <p className="font-bold text-gray-900 dark:text-white truncate">
                                {provider.name}
                              </p>
                              {index === 0 && parseFloat(provider.rate) > 0 && (
                                <span className="shrink-0 text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-full bg-green-500 text-white">
                                  Recommended
                                </span>
                              )}
                            </div>
                            <div className="flex flex-wrap gap-x-3 gap-y-1 mt-1">
                              <p className="text-[10px] text-gray-500 dark:text-gray-400">
                                Code: {provider.code}
                              </p>
                              {provider.count !== undefined && (
                                <p className="text-[10px] text-gray-500 dark:text-gray-400">
                                  Count: {provider.count}
                                </p>
                              )}
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-4 shrink-0">
                          <div className="flex flex-col items-end gap-1">
                            {provider.cost !== undefined && (
                              <p className="text-sm font-bold text-primary-purple whitespace-nowrap">
                                {formatNaira(provider.cost)}
                              </p>
                            )}
                            {provider.rate !== undefined && (
                              <div className="flex items-center gap-1.5">
                                <div className={`w-1.5 h-1.5 rounded-full ${
                                  parseFloat(provider.rate) > 70 ? 'bg-green-500' :
                                  parseFloat(provider.rate) > 40 ? 'bg-orange-500' : 'bg-red-500'
                                }`} />
                                <p className={`text-[11px] font-bold ${
                                  parseFloat(provider.rate) > 70 ? 'text-green-600 dark:text-green-400' :
                                  parseFloat(provider.rate) > 40 ? 'text-orange-600 dark:text-orange-400' : 'text-red-600 dark:text-red-400'
                                }`}>
                                  {provider.rate}% Success
                                </p>
                              </div>
                            )}
                          </div>
                          <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-primary-purple transition-transform group-hover:translate-x-1" />
                        </div>
                      </div>
                    
                    </motion.button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

        {/* Confirmation */}
        {selectedServer && currentStep === "confirm" && priceData && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            <div className="flex items-center gap-3 mb-6">
              <button
                onClick={handleBack}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
              >
                <ArrowLeft className="w-5 h-5 text-gray-600 dark:text-gray-400" />
              </button>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                Confirm Purchase
              </h2>
            </div>

            {/* Summary Card */}
            <div className="bg-gradient-primary-br rounded-2xl p-6 text-white">
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-4 border-b border-white/20">
                  <span className="text-sm opacity-90">Server</span>
                  <span className="font-semibold">
                    {getServiceMeta(selectedServer).displayName}
                  </span>
                </div>

                {selectedProvider && (
                  <div className="flex items-center justify-between pb-4 border-b border-white/20">
                    <span className="text-sm opacity-90">Provider</span>
                    <span className="font-semibold">
                      {selectedProvider?.name}
                    </span>
                  </div>
                )}

                {selectedCountry && (
                  <div className="flex items-center justify-between pb-4 border-b border-white/20">
                    <span className="text-sm opacity-90">Country</span>
                    <span className="font-semibold">
                      {selectedCountry?.name}
                    </span>
                  </div>
                )}

                <div className="flex items-center justify-between pb-4 border-b border-white/20">
                  <span className="text-sm opacity-90">Service</span>
                  <span className="font-semibold">
                    {getServiceMeta(selectedService).displayName}
                  </span>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <span className="text-sm opacity-90">Total Price</span>
                  <span className="text-3xl font-bold">
                    {formatNaira(
                      priceData?.data?.price || priceData?.price || 0,
                    )}
                  </span>
                </div>
              </div>
            </div>

            {/* Details */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 space-y-4 border border-gray-100 dark:border-gray-700">
             

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                  <Wallet className="w-4 h-4" />
                  <span className="text-sm">Wallet Balance</span>
                </div>
                <span className="font-semibold text-gray-900 dark:text-white">
                  {formatNaira(balance)}
                </span>
              </div>
            </div>

            {/* Action Button */}
            <motion.button
              whileTap={{ scale: 0.98 }}
              onClick={handleBuy}
              disabled={
                loading ||
                balance < (priceData?.data?.price || priceData?.price || 0)
              }
              className="w-full bg-primary-purple hover:bg-secondary-purple text-white font-semibold py-4 rounded-xl transition-colors shadow-lg shadow-purple-500/30 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <Check className="w-5 h-5" />
                  Confirm & Buy Number
                </>
              )}
            </motion.button>

            {balance < (priceData?.data?.price || priceData?.price || 0) && (
              <p className="text-center text-sm text-red-500">
                Insufficient balance. Please fund your wallet.
              </p>
            )}
          </motion.div>
        )}
      </div>
    </div>
  );
}
