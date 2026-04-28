import React from "react";
import { Helmet } from "react-helmet-async";
import { useSiteConfig } from "../contexts/SiteConfigContext";

const SEO = ({
  title = "Home",
  description,
  name,
  type = "website",
  keywords,
}) => {
  const { config } = useSiteConfig();

  // Use dynamic site config with fallbacks
  const siteName = name || config.siteName;
  const siteDescription = description || config.siteDetails;
  const siteKeywords =
    keywords || `Virtual Numbers, OTP, SMS Verification, ${config.siteName}`;

  return (
    <Helmet>
      {/* Standard metadata tags */}
      <title>
        {title} | {siteName}
      </title>
      <meta name="description" content={siteDescription} />
      <meta name="keywords" content={siteKeywords} />

      {/* End standard metadata tags */}
      {/* Facebook tags */}
      <meta property="og:type" content={type} />
      <meta property="og:title" content={`${title} | ${siteName}`} />
      <meta property="og:description" content={siteDescription} />
      {/* End Facebook tags */}
      {/* Twitter tags */}
      <meta name="twitter:creator" content={siteName} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={`${title} | ${siteName}`} />
      <meta name="twitter:description" content={siteDescription} />
      {/* End Twitter tags */}
    </Helmet>
  );
};

export default SEO;
