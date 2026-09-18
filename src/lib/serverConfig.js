// Server configuration for different SMS service providers
export const SERVER_CONFIGS = {
  1: {
    type: "usa_only",
    steps: ["service", "confirm"],
    hasCountries: false,
    hasProvider: false,
    providerTiming: null,
    defaultCountry: "0",
  },
  2: {
    type: "all_countries_simple",
    steps: ["country", "service", "confirm"],
    hasCountries: true,
    hasProvider: false,
    providerTiming: null,
  },
  3: {
    type: "all_countries_provider_first",
    steps: ["provider", "country", "service", "confirm"],
    hasCountries: true,
    hasProvider: true,
    providerTiming: "before_service",
  },
  4: {
    type: "all_countries_simple",
    steps: ["country", "service", "confirm"],
    hasCountries: true,
    hasProvider: false,
    providerTiming: null,
  },
  5: {
    type: "all_countries_provider_last",
    steps: ["country", "service", "provider", "confirm"],
    hasCountries: true,
    hasProvider: true,
    providerTiming: "after_service",
  },
  6: {
    type: "usa_only",
    steps: ["service", "confirm"],
    hasCountries: false,
    hasProvider: false,
    providerTiming: null,
    defaultCountry: "0",
  },
  7: {
    type: "all_countries_simple",
    steps: ["country", "service", "confirm"],
    hasCountries: true,
    hasProvider: false,
    providerTiming: null,
  },
};

export const getServerConfig = (serverId) => {
  return (
    SERVER_CONFIGS[serverId] || {
      type: "all_countries_simple",
      steps: ["country", "service", "confirm"],
      hasCountries: true,
      hasProvider: false,
      providerTiming: null,
    }
  );
};

export const getStepLabel = (step) => {
  const labels = {
    provider: "Provider",
    country: "Country",
    service: "Service",
    confirm: "Confirm",
  };
  return labels[step] || step;
};

export const buildPurchaseParams = (serverId, country, service, provider) => {
  const params = { country, service };

  // Server 5 requires provider in purchase
  if (serverId === 5 && provider) {
    params.provider = provider;
  }

  return params;
};

export const buildPriceParams = (serverId, country, service, provider) => {
  const params = { country, service };

  // Server 5 requires provider in price check
  if (serverId === 5 && provider) {
    params.provider = provider;
  }

  return params;
};
