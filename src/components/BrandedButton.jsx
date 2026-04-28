import { useSiteColors } from "../hooks/useSiteColors";

/**
 * Example branded button component that uses dynamic colors
 * This demonstrates how to create reusable components with dynamic branding
 */
export const BrandedButton = ({
  children,
  variant = "primary",
  className = "",
  ...props
}) => {
  const colors = useSiteColors();

  const variantStyles = {
    primary: `bg-primary-purple hover:bg-secondary-purple text-white`,
    secondary: `bg-secondary-purple hover:bg-primary-purple text-white`,
    outline: `border-2 border-primary-purple text-primary-purple hover:bg-primary-purple hover:text-white`,
  };

  return (
    <button
      className={`px-4 py-2 rounded-lg font-medium transition-colors ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

/**
 * Example of using inline styles with dynamic colors
 */
export const BrandedButtonInline = ({ children, ...props }) => {
  const colors = useSiteColors();

  return (
    <button
      style={{
        ...colors.bgPrimary,
        color: "white",
        padding: "0.5rem 1rem",
        borderRadius: "0.5rem",
        fontWeight: "500",
        transition: "all 0.2s",
      }}
      onMouseEnter={(e) => {
        e.target.style.backgroundColor = colors.secondary;
      }}
      onMouseLeave={(e) => {
        e.target.style.backgroundColor = colors.primary;
      }}
      {...props}
    >
      {children}
    </button>
  );
};
