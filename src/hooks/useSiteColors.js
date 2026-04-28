import { useSiteConfig } from '../contexts/SiteConfigContext';

/**
 * Custom hook to get dynamic site colors
 * Returns color values and utility functions
 */
export const useSiteColors = () => {
  const { config } = useSiteConfig();

  return {
    primary: config.siteColor1,
    secondary: config.siteColor2,
    tertiary: config.siteColor3,
    quaternary: config.siteColor4,
    
    // Utility functions for inline styles
    bgPrimary: { backgroundColor: config.siteColor1 },
    bgSecondary: { backgroundColor: config.siteColor2 },
    textPrimary: { color: config.siteColor1 },
    textSecondary: { color: config.siteColor2 },
    borderPrimary: { borderColor: config.siteColor1 },
    borderSecondary: { borderColor: config.siteColor2 },
    
    // For Tailwind arbitrary values
    getTailwindBg: (colorNum = 1) => `[${config[`siteColor${colorNum}`]}]`,
    getTailwindText: (colorNum = 1) => `[${config[`siteColor${colorNum}`]}]`,
    getTailwindBorder: (colorNum = 1) => `[${config[`siteColor${colorNum}`]}]`,
  };
};
