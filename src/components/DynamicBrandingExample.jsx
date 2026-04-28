/**
 * DYNAMIC BRANDING EXAMPLES
 *
 * This file demonstrates all the ways to use dynamic branding in your components.
 * Copy and adapt these patterns to your own components.
 */

import { useSiteConfig } from "../contexts/SiteConfigContext";
import { useSiteColors } from "../hooks/useSiteColors";

// ============================================
// EXAMPLE 1: Using Site Name and Details
// ============================================
export const SiteNameExample = () => {
  const { config, loading } = useSiteConfig();

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <h1>{config.siteName}</h1>
      <p>{config.siteDetails}</p>
      <footer>{config.siteFooterText}</footer>
    </div>
  );
};

// ============================================
// EXAMPLE 2: Using Dynamic Logo
// ============================================
export const LogoExample = () => {
  const { config, getLogoUrl } = useSiteConfig();

  return (
    <img
      src={getLogoUrl()}
      alt={`${config.siteName} Logo`}
      className="w-32 h-auto"
    />
  );
};

// ============================================
// EXAMPLE 3: Using Tailwind Utility Classes
// ============================================
export const TailwindClassExample = () => {
  return (
    <div>
      {/* Primary color background */}
      <button className="bg-primary-purple text-white px-4 py-2 rounded">
        Primary Button
      </button>

      {/* Secondary color on hover */}
      <button className="bg-primary-purple hover:bg-secondary-purple text-white px-4 py-2 rounded">
        Hover Effect
      </button>

      {/* Text colors */}
      <p className="text-primary-purple">Primary colored text</p>
      <p className="text-secondary-purple">Secondary colored text</p>

      {/* Border colors */}
      <div className="border-2 border-primary-purple p-4">Bordered content</div>
    </div>
  );
};

// ============================================
// EXAMPLE 4: Using Inline Styles with Hook
// ============================================
export const InlineStyleExample = () => {
  const colors = useSiteColors();

  return (
    <div>
      {/* Background color */}
      <div style={colors.bgPrimary}>Primary background</div>

      {/* Text color */}
      <p style={colors.textPrimary}>Primary colored text</p>

      {/* Border color */}
      <div style={colors.borderPrimary}>Bordered content</div>

      {/* Custom inline styles */}
      <div
        style={{
          backgroundColor: colors.primary,
          color: "white",
          padding: "1rem",
          borderRadius: "0.5rem",
        }}
      >
        Custom styled element
      </div>
    </div>
  );
};

// ============================================
// EXAMPLE 5: Dynamic Gradient
// ============================================
export const GradientExample = () => {
  const colors = useSiteColors();

  return (
    <div
      style={{
        background: `linear-gradient(135deg, ${colors.primary} 0%, ${colors.secondary} 100%)`,
        padding: "2rem",
        borderRadius: "1rem",
        color: "white",
      }}
    >
      Dynamic gradient background
    </div>
  );
};

// ============================================
// EXAMPLE 6: SVG with Dynamic Colors
// ============================================
export const SVGExample = () => {
  const colors = useSiteColors();

  return (
    <svg width="100" height="100" viewBox="0 0 100 100">
      <circle cx="50" cy="50" r="40" fill={colors.primary} />
      <circle cx="50" cy="50" r="25" fill={colors.secondary} />
    </svg>
  );
};

// ============================================
// EXAMPLE 7: Conditional Styling
// ============================================
export const ConditionalExample = ({ isActive }) => {
  const colors = useSiteColors();

  return (
    <button
      style={{
        backgroundColor: isActive ? colors.primary : "#gray",
        color: "white",
        padding: "0.5rem 1rem",
        borderRadius: "0.5rem",
      }}
    >
      {isActive ? "Active" : "Inactive"}
    </button>
  );
};

// ============================================
// EXAMPLE 8: Hover State with Inline Styles
// ============================================
export const HoverExample = () => {
  const colors = useSiteColors();
  const [isHovered, setIsHovered] = React.useState(false);

  return (
    <button
      style={{
        backgroundColor: isHovered ? colors.secondary : colors.primary,
        color: "white",
        padding: "0.5rem 1rem",
        borderRadius: "0.5rem",
        transition: "all 0.2s",
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      Hover Me
    </button>
  );
};

// ============================================
// EXAMPLE 9: Focus Ring with Dynamic Color
// ============================================
export const FocusRingExample = () => {
  const colors = useSiteColors();

  return (
    <input
      type="text"
      placeholder="Focus me"
      style={{
        padding: "0.5rem",
        borderRadius: "0.5rem",
        border: "2px solid #e5e7eb",
        outline: "none",
      }}
      onFocus={(e) => {
        e.target.style.borderColor = colors.primary;
        e.target.style.boxShadow = `0 0 0 3px ${colors.primary}33`;
      }}
      onBlur={(e) => {
        e.target.style.borderColor = "#e5e7eb";
        e.target.style.boxShadow = "none";
      }}
    />
  );
};

// ============================================
// EXAMPLE 10: Complete Form with Dynamic Branding
// ============================================
export const CompleteFormExample = () => {
  const { config } = useSiteConfig();
  const colors = useSiteColors();

  return (
    <div style={{ maxWidth: "400px", margin: "0 auto" }}>
      <h2 style={colors.textPrimary}>Sign up for {config.siteName}</h2>
      <p style={{ color: "#6b7280", marginBottom: "1rem" }}>
        {config.siteDetails}
      </p>

      <form>
        <input
          type="email"
          placeholder="Email"
          className="w-full px-4 py-2 mb-3 border-2 border-gray-200 rounded-lg focus:border-primary-purple focus:outline-none"
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full px-4 py-2 mb-4 border-2 border-gray-200 rounded-lg focus:border-primary-purple focus:outline-none"
        />

        <button
          type="submit"
          className="w-full bg-primary-purple hover:bg-secondary-purple text-white py-2 rounded-lg font-semibold transition-colors"
        >
          Sign Up
        </button>
      </form>
    </div>
  );
};

// ============================================
// USAGE SUMMARY
// ============================================
/*

1. SITE CONFIGURATION (Name, Logo, Text):
   const { config, getLogoUrl } = useSiteConfig();
   - config.siteName
   - config.siteDetails
   - config.siteFooterText
   - getLogoUrl()

2. COLORS - Tailwind Classes (Recommended):
   - bg-primary-purple
   - bg-secondary-purple
   - text-primary-purple
   - text-secondary-purple
   - border-primary-purple

3. COLORS - Inline Styles:
   const colors = useSiteColors();
   - colors.primary
   - colors.secondary
   - colors.bgPrimary
   - colors.textPrimary
   - colors.borderPrimary

4. CSS VARIABLES (Advanced):
   - var(--site-color-primary)
   - var(--site-color-secondary)
   - var(--site-color-tertiary)
   - var(--site-color-quaternary)

*/
