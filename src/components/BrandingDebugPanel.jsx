import { useState } from "react";
import { useSiteConfig } from "../contexts/SiteConfigContext";
import { useSiteColors } from "../hooks/useSiteColors";
import { RefreshCw, X, Eye, EyeOff } from "lucide-react";

/**
 * Branding Debug Panel
 *
 * A developer tool to visualize and test dynamic branding configuration.
 * Shows current colors, site info, and provides refresh functionality.
 *
 * Usage:
 * 1. Import and add to your component (preferably in development only)
 * 2. Toggle visibility with the floating button
 * 3. View current configuration and test colors
 *
 * To use in development only:
 * {process.env.NODE_ENV === 'development' && <BrandingDebugPanel />}
 */
export const BrandingDebugPanel = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { config, loading, error, refetch, getLogoUrl } = useSiteConfig();
  const colors = useSiteColors();

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-4 right-4 z-50 bg-gray-900 text-white p-3 rounded-full shadow-lg hover:bg-gray-800 transition-colors"
        title="Open Branding Debug Panel"
      >
        <Eye className="w-5 h-5" />
      </button>
    );
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 bg-white dark:bg-gray-800 rounded-lg shadow-2xl border border-gray-200 dark:border-gray-700 w-96 max-h-[80vh] overflow-auto">
      {/* Header */}
      <div className="sticky top-0 bg-gray-50 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 p-4 flex items-center justify-between">
        <h3 className="font-bold text-gray-900 dark:text-white">
          🎨 Branding Debug
        </h3>
        <div className="flex gap-2">
          <button
            onClick={refetch}
            disabled={loading}
            className="p-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded transition-colors"
            title="Refresh configuration"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
          </button>
          <button
            onClick={() => setIsOpen(false)}
            className="p-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded transition-colors"
            title="Close panel"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-4">
        {/* Status */}
        <div>
          <h4 className="font-semibold text-sm text-gray-700 dark:text-gray-300 mb-2">
            Status
          </h4>
          <div className="flex items-center gap-2">
            <div
              className={`w-2 h-2 rounded-full ${loading ? "bg-yellow-500" : error ? "bg-red-500" : "bg-green-500"}`}
            />
            <span className="text-sm text-gray-600 dark:text-gray-400">
              {loading ? "Loading..." : error ? `Error: ${error}` : "Connected"}
            </span>
          </div>
        </div>

        {/* Site Info */}
        <div>
          <h4 className="font-semibold text-sm text-gray-700 dark:text-gray-300 mb-2">
            Site Information
          </h4>
          <div className="space-y-2 text-sm">
            <div>
              <span className="text-gray-500 dark:text-gray-400">Name:</span>
              <span className="ml-2 font-medium text-gray-900 dark:text-white">
                {config.siteName}
              </span>
            </div>
            <div>
              <span className="text-gray-500 dark:text-gray-400">Details:</span>
              <p className="mt-1 text-gray-700 dark:text-gray-300 text-xs">
                {config.siteDetails}
              </p>
            </div>
            <div>
              <span className="text-gray-500 dark:text-gray-400">Footer:</span>
              <p className="mt-1 text-gray-700 dark:text-gray-300 text-xs">
                {config.siteFooterText}
              </p>
            </div>
          </div>
        </div>

        {/* Logo */}
        <div>
          <h4 className="font-semibold text-sm text-gray-700 dark:text-gray-300 mb-2">
            Logo
          </h4>
          {getLogoUrl() ? (
            <div className="bg-gray-100 dark:bg-gray-700 p-4 rounded flex items-center justify-center">
              <img
                src={getLogoUrl()}
                alt={config.siteName}
                className="max-h-12 object-contain"
              />
            </div>
          ) : (
            <p className="text-xs text-gray-500 dark:text-gray-400">
              No logo configured
            </p>
          )}
        </div>

        {/* Colors */}
        <div>
          <h4 className="font-semibold text-sm text-gray-700 dark:text-gray-300 mb-2">
            Colors
          </h4>
          <div className="space-y-2">
            {[
              { name: "Primary (Color 1)", value: config.siteColor1 },
              { name: "Secondary (Color 2)", value: config.siteColor2 },
              { name: "Tertiary (Color 3)", value: config.siteColor3 },
              { name: "Quaternary (Color 4)", value: config.siteColor4 },
            ].map((color) => (
              <div key={color.name} className="flex items-center gap-2">
                <div
                  className="w-8 h-8 rounded border border-gray-300 dark:border-gray-600"
                  style={{ backgroundColor: color.value }}
                />
                <div className="flex-1">
                  <div className="text-xs text-gray-600 dark:text-gray-400">
                    {color.name}
                  </div>
                  <div className="text-xs font-mono text-gray-900 dark:text-white">
                    {color.value}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Color Preview */}
        <div>
          <h4 className="font-semibold text-sm text-gray-700 dark:text-gray-300 mb-2">
            Preview
          </h4>
          <div className="space-y-2">
            <button className="w-full bg-primary-purple hover:bg-secondary-purple text-white py-2 px-4 rounded transition-colors">
              Primary Button
            </button>
            <button className="w-full border-2 border-primary-purple text-primary-purple hover:bg-primary-purple hover:text-white py-2 px-4 rounded transition-colors">
              Outline Button
            </button>
            <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded">
              <p className="text-primary-purple font-semibold">
                Primary colored text
              </p>
              <p className="text-secondary-purple">Secondary colored text</p>
            </div>
          </div>
        </div>

        {/* CSS Variables */}
        <div>
          <h4 className="font-semibold text-sm text-gray-700 dark:text-gray-300 mb-2">
            CSS Variables
          </h4>
          <div className="bg-gray-50 dark:bg-gray-900 p-3 rounded text-xs font-mono space-y-1">
            <div className="text-gray-600 dark:text-gray-400">
              --site-color-primary: {colors.primary}
            </div>
            <div className="text-gray-600 dark:text-gray-400">
              --site-color-secondary: {colors.secondary}
            </div>
            <div className="text-gray-600 dark:text-gray-400">
              --site-color-tertiary: {colors.tertiary}
            </div>
            <div className="text-gray-600 dark:text-gray-400">
              --site-color-quaternary: {colors.quaternary}
            </div>
          </div>
        </div>

        {/* API Info */}
        <div>
          <h4 className="font-semibold text-sm text-gray-700 dark:text-gray-300 mb-2">
            API Endpoint
          </h4>
          <div className="bg-gray-50 dark:bg-gray-900 p-3 rounded">
            <code className="text-xs text-gray-600 dark:text-gray-400 break-all">
              GET https://sms.vicom.ng/auth/site-info
            </code>
          </div>
        </div>

        {/* Instructions */}
        <div className="text-xs text-gray-500 dark:text-gray-400 pt-2 border-t border-gray-200 dark:border-gray-700">
          <p className="mb-1">💡 This panel is for development only.</p>
          <p>Remove or conditionally render in production.</p>
        </div>
      </div>
    </div>
  );
};

export default BrandingDebugPanel;
