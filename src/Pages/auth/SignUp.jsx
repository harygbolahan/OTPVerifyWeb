import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/contexts/ToastContext";
import { useSiteColors } from "@/hooks/useSiteColors";
import AuthLayout from "@/layouts/AuthLayout";

const SignUp = () => {
  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    phone_number: "",
    password: "",
    password_confirmation: "",
    refer_by: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [agreeToTerms, setAgreeToTerms] = useState(false);
  const { register } = useAuth();
  const { success, error } = useToast();
  const colors = useSiteColors();
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Phone number validation: optional '+' prefix, followed by 7 to 15 digits
    const phoneRegex = /^\+?[0-9]{7,15}$/;
    if (!phoneRegex.test(formData.phone_number)) {
      return error("Please enter a valid phone number (7-15 digits, e.g. +1234567890)");
    }

    if (!agreeToTerms) {
      return error("You must agree to the Terms of Service and Privacy Policy");
    }

    if (formData.password !== formData.password_confirmation) {
      return error("Passwords do not match");
    }

    setIsLoading(true);

    try {
      const result = await register(formData);
      if (result.success) {
        success("Registration successful!");
        navigate("/thank-you");
      } else {
        error(result.error || "Registration failed");
      }
    } catch (err) {
      error("System error during registration");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthLayout>
      <div className="w-full max-w-md mx-auto px-4">
        <div className="bg-white rounded-3xl p-8 md:p-12">
          <div className="mb-8">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-3">
              Create account
            </h1>
            <p className="text-gray-500">
              Sign up to get started with our platform.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Full Name
              </label>
              <input
                type="text"
                name="full_name"
                value={formData.full_name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:border-transparent text-gray-900"
                placeholder="Enter your name"
                onFocus={(e) => {
                  e.target.style.boxShadow = `0 0 0 2px ${colors.primary}`;
                }}
                onBlur={(e) => {
                  e.target.style.boxShadow = "";
                }}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:border-transparent text-gray-900"
                placeholder="Enter your email"
                onFocus={(e) => {
                  e.target.style.boxShadow = `0 0 0 2px ${colors.primary}`;
                }}
                onBlur={(e) => {
                  e.target.style.boxShadow = "";
                }}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Phone Number
              </label>
              <input
                type="tel"
                name="phone_number"
                value={formData.phone_number}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:border-transparent text-gray-900"
                placeholder="Enter phone number"
                onFocus={(e) => {
                  e.target.style.boxShadow = `0 0 0 2px ${colors.primary}`;
                }}
                onBlur={(e) => {
                  e.target.style.boxShadow = "";
                }}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 pr-12 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:border-transparent text-gray-900"
                  placeholder="Create password"
                  onFocus={(e) => {
                    e.target.style.boxShadow = `0 0 0 2px ${colors.primary}`;
                  }}
                  onBlur={(e) => {
                    e.target.style.boxShadow = "";
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Confirm Password
              </label>
              <div className="relative">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  name="password_confirmation"
                  value={formData.password_confirmation}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 pr-12 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:border-transparent text-gray-900"
                  placeholder="Confirm password"
                  onFocus={(e) => {
                    e.target.style.boxShadow = `0 0 0 2px ${colors.primary}`;
                  }}
                  onBlur={(e) => {
                    e.target.style.boxShadow = "";
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showConfirmPassword ? (
                    <EyeOff size={20} />
                  ) : (
                    <Eye size={20} />
                  )}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Referral Code (Optional) <br />
                <span className="text-red-500 text-xs ml-2">(Leave empty if you don't have a referral code)</span>
              </label>
              <input
                type="text"
                name="refer_by"
                value={formData.refer_by}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:border-transparent text-gray-900"
                placeholder="Leave empty if you don't have a referral code"
                onFocus={(e) => {
                  e.target.style.boxShadow = `0 0 0 2px ${colors.primary}`;
                }}
                onBlur={(e) => {
                  e.target.style.boxShadow = "";
                }}
              />
            </div>

            <div className="flex items-start gap-3 my-2">
              <input
                type="checkbox"
                id="agreeToTerms"
                checked={agreeToTerms}
                onChange={(e) => setAgreeToTerms(e.target.checked)}
                className="mt-1 h-4 w-4 rounded border-gray-300 cursor-pointer"
                style={{
                  accentColor: colors.primary,
                }}
              />
              <label htmlFor="agreeToTerms" className="text-sm text-gray-600 cursor-pointer select-none">
                I agree to the{" "}
                <Link
                  to="/terms-of-service"
                  className="font-semibold text-gray-900 hover:underline"
                  style={{ color: colors.primary }}
                >
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link
                  to="/privacy-policy"
                  className="font-semibold text-gray-900 hover:underline"
                  style={{ color: colors.primary }}
                >
                  Privacy Policy
                </Link>
              </label>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full text-white rounded-xl py-3.5 font-semibold transition-colors disabled:opacity-50"
              style={{
                background: `linear-gradient(to right, ${colors.primary}, ${colors.secondary})`,
              }}
              onMouseEnter={(e) => {
                if (!isLoading) {
                  e.target.style.opacity = "0.9";
                }
              }}
              onMouseLeave={(e) => {
                e.target.style.opacity = "1";
              }}
            >
              {isLoading ? "Creating account..." : "Sign up"}
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-gray-600">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-semibold text-gray-900 hover:underline"
            >
              Login
            </Link>
          </p>
        </div>
      </div>
    </AuthLayout>
  );
};

export default SignUp;
