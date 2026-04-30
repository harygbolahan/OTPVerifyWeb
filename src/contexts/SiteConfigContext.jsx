import { createContext, useContext, useState, useEffect } from "react";
import { apiClient } from "../lib/api";

const SiteConfigContext = createContext(null);

export const useSiteConfig = () => {
  const context = useContext(SiteConfigContext);
  if (!context) {
    throw new Error("useSiteConfig must be used within SiteConfigProvider");
  }
  return context;
};

const DEFAULT_CONFIG = {
  siteName: "SMSWeb",
  siteDetails:
    "Get foreign virtual numbers built for speed, stability, and high OTP success — simple to use, no stress.",
  siteLogo: null,
  siteColor1: "#8942FE",
  siteColor2: "#7635E8",
  siteColor3: "#ffffff",
  siteColor4: "#ffffff",
  siteFooterText:
    "Strong, reliable virtual numbers built for OTP success. Simple to use, no stress.",
  whatsapp: "",
  instagram: "",
  tikTok: "",
  x: "",
  telegram: "",
};

export const SiteConfigProvider = ({ children }) => {
  const [config, setConfig] = useState(DEFAULT_CONFIG);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchSiteConfig();
  }, []);

  const fetchSiteConfig = async () => {
    try {
      setLoading(true);
      const response = await apiClient.get("/auth/site-info");

      if (response) {
        setConfig({
          siteName: response.siteName || DEFAULT_CONFIG.siteName,
          siteDetails: response.siteDetails || DEFAULT_CONFIG.siteDetails,
          siteLogo: response.siteLogo || DEFAULT_CONFIG.siteLogo,
          siteColor1: response.siteColor1 || DEFAULT_CONFIG.siteColor1,
          siteColor2: response.siteColor2 || DEFAULT_CONFIG.siteColor2,
          siteColor3: response.siteColor3 || DEFAULT_CONFIG.siteColor3,
          siteColor4: response.siteColor4 || DEFAULT_CONFIG.siteColor4,
          siteFooterText:
            response.siteFooterText || DEFAULT_CONFIG.siteFooterText,
          whatsapp: response.whatsapp || DEFAULT_CONFIG.whatsapp,
          instagram: response.instagram || DEFAULT_CONFIG.instagram,
          tikTok: response.tikTok || DEFAULT_CONFIG.tikTok,
          x: response.x || DEFAULT_CONFIG.x,
          telegram: response.telegram || DEFAULT_CONFIG.telegram,
        });

        // Apply colors to CSS variables
        applySiteColors(response);
      }
      setError(null);
    } catch (err) {
      console.error("Failed to fetch site config:", err);
      setError(err.message);
      // Use default config on error
      applySiteColors(DEFAULT_CONFIG);
    } finally {
      setLoading(false);
    }
  };

  const applySiteColors = (configData) => {
    const root = document.documentElement;

    // Apply primary colors as CSS variables
    root.style.setProperty(
      "--site-color-primary",
      configData.siteColor1 || DEFAULT_CONFIG.siteColor1,
    );
    root.style.setProperty(
      "--site-color-secondary",
      configData.siteColor2 || DEFAULT_CONFIG.siteColor2,
    );
    root.style.setProperty(
      "--site-color-tertiary",
      configData.siteColor3 || DEFAULT_CONFIG.siteColor3,
    );
    root.style.setProperty(
      "--site-color-quaternary",
      configData.siteColor4 || DEFAULT_CONFIG.siteColor4,
    );
  };

  const getLogoUrl = () => {
    if (!config.siteLogo) return null;
    // If logo is already a full URL, return it
    if (config.siteLogo.startsWith("http")) return config.siteLogo;
    // Otherwise, construct the full URL with the correct path structure

    const baseUrl = "https://otpverify.com.ng";

    // const baseUrl = window.location.origin;
    return `${baseUrl}/storage/app/public/${config.siteLogo}`;
  };

  const value = {
    config,
    loading,
    error,
    refetch: fetchSiteConfig,
    getLogoUrl,
  };

  return (
    <SiteConfigContext.Provider value={value}>
      {children}
    </SiteConfigContext.Provider>
  );
};
