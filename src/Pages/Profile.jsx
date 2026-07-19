import { motion } from "framer-motion";
import {
  User,
  Lock,
  HelpCircle,
  LogOut,
  ChevronRight,
  FileText,
  Shield,
  Camera,
  Edit2,
  Save,
  Phone,
  Mail,
  MapPin,
  Gift,
  Moon,
  Sun,
  Trash2,
  AlertTriangle,
  Code,
  Copy,
  RefreshCw,
  Eye,
  EyeOff,
  ExternalLink,
  ChevronUp,
  Send,
} from "lucide-react";
import { useState, useEffect } from "react";
import AppHeader from "../components/ui/AppHeader";
import BottomSheet from "../components/ui/BottomSheet";
import ChangePasswordSheet from "../components/profile/ChangePasswordSheet";
import { useNavigate } from "react-router-dom";
import { useTheme } from "../contexts/ThemeContext";
import { useUser } from "../contexts/UserContext";
import { useToast } from "../contexts/ToastContext";
import { useSiteConfig } from "../contexts/SiteConfigContext";

export default function Profile() {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const {
    profile,
    supportLinks,
    fetchSupportLinks,
    logout: userLogout,
    deleteAccount,
    fetchUpgradeInfo,
    upgradeAccount,
    generateTelegramLinkToken,
    getTelegramStatus,
    unlinkTelegram,
  } = useUser();
  const toast = useToast();
  const { config } = useSiteConfig();
  const [activeSheet, setActiveSheet] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [deleteConfirmation, setDeleteConfirmation] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [upgradeInfo, setUpgradeInfo] = useState(null);
  const [isUpgrading, setIsUpgrading] = useState(false);

  // Telegram Link States
  const [telegramStatus, setTelegramStatus] = useState({
    linked: false,
    telegram_chat_id: null,
    telegram_linked_at: null,
  });
  const [telegramLinkData, setTelegramLinkData] = useState(null);
  const [isTelegramLoading, setIsTelegramLoading] = useState(false);

  // User data state - initialized from profile
  const [userData, setUserData] = useState({
    name: "",
    email: "",
    phone: "",
    location: "",
    memberSince: "",
    totalOrders: 0,
    successRate: 0,
  });

  // Update userData when profile changes
  useEffect(() => {
    if (profile) {
      setUserData({
        name: profile.full_name || "",
        email: profile.email || "",
        phone: profile.phone_number || "",
        location: userData.location || "Nigeria",
        memberSince: userData.memberSince || "Jan 2024",
        totalOrders: userData.totalOrders || 0,
        successRate: userData.successRate || 0,
      });
    }
  }, [profile]);

  // Fetch support links on mount
  useEffect(() => {
    fetchSupportLinks();
  }, []);

  const menuItems = [
    {
      icon: <User className="w-5 h-5" />,
      label: "Update Profile",
      onClick: () => setActiveSheet("profile"),
    },
    {
      icon: <Lock className="w-5 h-5" />,
      label: "Change Password",
      onClick: () => setActiveSheet("password"),
    },
    {
      icon: <Send className="w-5 h-5 text-sky-500" />,
      label: "Telegram Notifications",
      onClick: () => {
        setActiveSheet("telegram");
        fetchTelegramStatusData();
      },
    },
    {
      label: "Developer API",
      onClick: () => navigate("/api-docs"),
    },
    {
      icon: <ChevronUp className="w-5 h-5" />,
      label: "Upgrade Account",
      onClick: async () => {
        const result = await fetchUpgradeInfo();
        if (result.success) {
          setUpgradeInfo(result.data);
          setActiveSheet("upgrade");
        } else {
          toast.error(result.error);
        }
      },
    },
    {
      icon:
        theme === "dark" ? (
          <Sun className="w-5 h-5" />
        ) : (
          <Moon className="w-5 h-5" />
        ),
      label: "Theme",
      onClick: toggleTheme,
      rightIcon:
        theme === "dark" ? (
          <Moon className="w-4 h-4 text-gray-400" />
        ) : (
          <Sun className="w-4 h-4 text-gray-400" />
        ),
    },
    {
      icon: <Gift className="w-5 h-5" />,
      label: "Referral Program",
      onClick: () => navigate("/referral"),
    },
    {
      icon: <HelpCircle className="w-5 h-5" />,
      label: "Support",
      onClick: () => setActiveSheet("support"),
    },
    {
      icon: <FileText className="w-5 h-5" />,
      label: "Terms and Conditions",
      onClick: () => setActiveSheet("terms"),
    },
    {
      icon: <Shield className="w-5 h-5" />,
      label: "Privacy Policy",
      onClick: () => setActiveSheet("privacy"),
    },
    {
      icon: <Trash2 className="w-5 h-5" />,
      label: "Delete Account",
      onClick: () => setActiveSheet("delete"),
      danger: true,
    },
  ];

  const handleSaveProfile = () => {
    setIsEditing(false);
    toast.info("Profile update feature coming soon");
    // TODO: Add API call to update profile data
    console.log("Profile saved:", userData);
  };

  const handleLogout = async () => {
    setIsLoggingOut(true);
    const result = await userLogout();

    if (result.success) {
      toast.success("Logged out successfully");
      navigate("/login");
    } else {
      toast.error("Logout failed");
      setIsLoggingOut(false);
    }
  };

  const handleDeleteAccount = async () => {
    if (deleteConfirmation.toLowerCase() !== "delete") {
      toast.error("Please type DELETE to confirm");
      return;
    }

    setIsDeleting(true);
    const result = await deleteAccount();

    if (result.success) {
      toast.success(result.message || "Account deleted successfully");
      navigate("/login");
    } else {
      toast.error(result.error || "Failed to delete account");
      setIsDeleting(false);
    }
  };

  const fetchTelegramStatusData = async () => {
    setIsTelegramLoading(true);
    const res = await getTelegramStatus();
    setIsTelegramLoading(false);
    if (res.success) {
      setTelegramStatus(res.data);
    }
  };

  const handleGenerateLink = async () => {
    setIsTelegramLoading(true);
    const res = await generateTelegramLinkToken();
    setIsTelegramLoading(false);
    if (res.success) {
      setTelegramLinkData(res.data);
    } else {
      toast.error(res.error || "Failed to generate link");
    }
  };

  const handleUnlinkTelegram = async () => {
    setIsTelegramLoading(true);
    const res = await unlinkTelegram();
    setIsTelegramLoading(false);
    if (res.success) {
      toast.success("Telegram unlinked successfully");
      setTelegramStatus({ linked: false, telegram_chat_id: null, telegram_linked_at: null });
      setTelegramLinkData(null);
    } else {
      toast.error(res.error || "Failed to unlink");
    }
  };

  const handleUpgradeToReseller = async () => {
    setIsUpgrading(true);
    const result = await upgradeAccount(1);
    setIsUpgrading(false);

    if (result.success) {
      toast.success(result.message || "Account upgraded to reseller");
      setActiveSheet(null);
    } else {
      toast.error(result.error || "Failed to upgrade account");
    }
  };

  const handleUpgradeToAPI = () => {
    const telegramLink = upgradeInfo?.telegram || "https://t.me/paxpaySupport";
    window.open(telegramLink, "_blank");
    setActiveSheet(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-34 md:pb-18">
      <AppHeader title="Profile" />

      <div className="max-w-7xl mx-auto px-6 py-6 space-y-6">
        {/* Profile Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-primary-br rounded-[24px] p-6 shadow-xl text-white"
        >
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center text-3xl font-bold">
                {userData.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </div>
              <button className="absolute bottom-0 right-0 w-7 h-7 bg-white rounded-full flex items-center justify-center shadow-lg">
                <Camera className="w-4 h-4 text-primary-purple" />
              </button>
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-bold">{userData.name}</h2>
              <p className="text-white/80 text-sm">{userData.email}</p>
              <p className="text-white/70 text-xs mt-1 flex items-center gap-1">
                <MapPin className="w-3 h-3" /> {userData.location}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Menu Items */}
        <div className="space-y-3">
          {menuItems.map((item, index) => (
            <motion.button
              key={index}
              whileTap={{ scale: 0.98 }}
              onClick={item.onClick}
              className={`w-full rounded-[18px] p-4 shadow-sm border flex items-center justify-between hover:shadow-md transition-all ${
                item.danger
                  ? "bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800"
                  : "bg-white dark:bg-gray-800 border-gray-100 dark:border-gray-700"
              }`}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-[14px] flex items-center justify-center ${
                    item.danger
                      ? "bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400"
                      : "bg-linear-to-br from-purple-100 to-lavender-100 dark:from-purple-900/30 dark:to-lavender-900/30 text-primary-purple"
                  }`}
                >
                  {item.icon}
                </div>
                <span
                  className={`font-semibold ${
                    item.danger
                      ? "text-red-600 dark:text-red-400"
                      : "text-gray-900 dark:text-white"
                  }`}
                >
                  {item.label}
                </span>
              </div>
              <div className="flex items-center gap-2">
                {item.rightIcon && item.rightIcon}
                <ChevronRight
                  className={`w-5 h-5 ${
                    item.danger ? "text-red-400" : "text-gray-400"
                  }`}
                />
              </div>
            </motion.button>
          ))}

          {/* Logout Button */}
          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={() => setActiveSheet("logout")}
            className="w-full bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-[18px] p-4 shadow-sm flex items-center justify-center gap-3 hover:shadow-md transition-all"
          >
            <LogOut className="w-5 h-5 text-red-600 dark:text-red-400" />
            <span className="font-semibold text-red-600 dark:text-red-400">
              Logout
            </span>
          </motion.button>
        </div>
      </div>

      {/* Update Profile Bottom Sheet */}
      <BottomSheet
        isOpen={activeSheet === "profile"}
        onClose={() => {
          setActiveSheet(null);
          setIsEditing(false);
        }}
        title="Update Profile"
      >
        <div className="space-y-4">
          <div className="bg-gray-50 dark:bg-gray-700 rounded-[16px] p-4">
            <label className="text-sm text-gray-600 dark:text-gray-400 mb-2 block">
              Full Name
            </label>
            <div className="flex items-center gap-2">
              <User className="w-4 h-4 text-gray-400" />
              <input
                type="text"
                value={userData.name}
                onChange={(e) =>
                  setUserData({ ...userData, name: e.target.value })
                }
                disabled={!isEditing}
                className="flex-1 bg-transparent border-none outline-none text-gray-900 dark:text-white font-medium"
              />
            </div>
          </div>

          <div className="bg-gray-50 dark:bg-gray-700 rounded-[16px] p-4">
            <label className="text-sm text-gray-600 dark:text-gray-400 mb-2 block">
              Email Address
            </label>
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-gray-400" />
              <input
                type="email"
                value={userData.email}
                onChange={(e) =>
                  setUserData({ ...userData, email: e.target.value })
                }
                disabled={!isEditing}
                className="flex-1 bg-transparent border-none outline-none text-gray-900 dark:text-white font-medium"
              />
            </div>
          </div>

          <div className="bg-gray-50 dark:bg-gray-700 rounded-[16px] p-4">
            <label className="text-sm text-gray-600 dark:text-gray-400 mb-2 block">
              Phone Number
            </label>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-gray-400" />
              <input
                type="tel"
                value={userData.phone}
                onChange={(e) =>
                  setUserData({ ...userData, phone: e.target.value })
                }
                disabled={!isEditing}
                className="flex-1 bg-transparent border-none outline-none text-gray-900 dark:text-white font-medium"
              />
            </div>
          </div>

          <div className="bg-gray-50 dark:bg-gray-700 rounded-[16px] p-4">
            <label className="text-sm text-gray-600 dark:text-gray-400 mb-2 block">
              Location
            </label>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-gray-400" />
              <input
                type="text"
                value={userData.location}
                onChange={(e) =>
                  setUserData({ ...userData, location: e.target.value })
                }
                disabled={!isEditing}
                className="flex-1 bg-transparent border-none outline-none text-gray-900 dark:text-white font-medium"
              />
            </div>
          </div>

          {/* <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={() => {
              if (isEditing) {
                handleSaveProfile();
              } else {
                setIsEditing(true);
              }
            }}
            className="w-full bg-linear-to-r from-[#8942FE] to-[#7030E0] text-white rounded-[16px] py-4 font-semibold flex items-center justify-center gap-2"
          >
            {isEditing ? (
              <>
                <Save className="w-5 h-5" />
                Save Changes
              </>
            ) : (
              <>
                <Edit2 className="w-5 h-5" />
                Edit Profile
              </>
            )}
          </motion.button> */}
        </div>
      </BottomSheet>

      {/* Change Password Bottom Sheet */}
      <ChangePasswordSheet
        isOpen={activeSheet === "password"}
        onClose={() => setActiveSheet(null)}
      />

      {/* Support Bottom Sheet */}
      <BottomSheet
        isOpen={activeSheet === "support"}
        onClose={() => setActiveSheet(null)}
        title="Support"
      >
        <div className="space-y-4">
          <div className="bg-linear-to-br from-purple-50 to-lavender-50 dark:from-purple-900/20 dark:to-lavender-900/20 rounded-[16px] p-6 text-center border border-purple-200 dark:border-purple-800">
            <HelpCircle className="w-12 h-12 text-primary-purple mx-auto mb-3" />
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
              How can we help you?
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Our support team is available 24/7 to assist you
            </p>
          </div>

          <div className="space-y-3">
            <motion.a
              href="mailto:support@otpverify.com"
              whileTap={{ scale: 0.98 }}
              className="block bg-gray-50 dark:bg-gray-700 rounded-[16px] p-4"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-linear-to-br from-purple-100 to-lavender-100 dark:from-purple-900/30 dark:to-lavender-900/30 rounded-[14px] flex items-center justify-center">
                  <Mail className="w-5 h-5 text-primary-purple" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white">
                    Email Support
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    support@otpverify.com
                  </p>
                </div>
              </div>
            </motion.a>

            <motion.a
              href="tel:+2348034567890"
              whileTap={{ scale: 0.98 }}
              className="block bg-gray-50 dark:bg-gray-700 rounded-[16px] p-4"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-linear-to-br from-purple-100 to-lavender-100 dark:from-purple-900/30 dark:to-lavender-900/30 rounded-[14px] flex items-center justify-center">
                  <Phone className="w-5 h-5 text-primary-purple" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white">
                    Phone Support
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    +234 803 456 7890
                  </p>
                </div>
              </div>
            </motion.a>

            {supportLinks?.whatsapp && (
              <motion.a
                href={supportLinks.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                whileTap={{ scale: 0.98 }}
                className="block bg-gray-50 dark:bg-gray-700 rounded-[16px] p-4"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-linear-to-br from-green-100 to-green-200 dark:from-green-900/30 dark:to-green-800/30 rounded-[14px] flex items-center justify-center">
                    <svg
                      className="w-5 h-5 text-green-600"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">
                      WhatsApp Support
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Chat with us on WhatsApp
                    </p>
                  </div>
                </div>
              </motion.a>
            )}

            {supportLinks?.instagram && (
              <motion.a
                href={supportLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                whileTap={{ scale: 0.98 }}
                className="block bg-gray-50 dark:bg-gray-700 rounded-[16px] p-4"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-linear-to-br from-pink-100 to-purple-200 dark:from-pink-900/30 dark:to-purple-800/30 rounded-[14px] flex items-center justify-center">
                    <svg
                      className="w-5 h-5 text-pink-600"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">
                      Instagram
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Follow us on Instagram
                    </p>
                  </div>
                </div>
              </motion.a>
            )}

            {supportLinks?.x && (
              <motion.a
                href={supportLinks.x}
                target="_blank"
                rel="noopener noreferrer"
                whileTap={{ scale: 0.98 }}
                className="block bg-gray-50 dark:bg-gray-700 rounded-[16px] p-4"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-linear-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700 rounded-[14px] flex items-center justify-center">
                    <svg
                      className="w-5 h-5 text-gray-900 dark:text-white"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">
                      X (Twitter)
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Follow us on X
                    </p>
                  </div>
                </div>
              </motion.a>
            )}

            {supportLinks?.tikTok && (
              <motion.a
                href={supportLinks.tikTok}
                target="_blank"
                rel="noopener noreferrer"
                whileTap={{ scale: 0.98 }}
                className="block bg-gray-50 dark:bg-gray-700 rounded-[16px] p-4"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-linear-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700 rounded-[14px] flex items-center justify-center">
                    <svg
                      className="w-5 h-5 text-gray-900 dark:text-white"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">
                      TikTok
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Follow us on TikTok
                    </p>
                  </div>
                </div>
              </motion.a>
            )}
          </div>
        </div>
      </BottomSheet>

      {/* Terms and Conditions Bottom Sheet */}
      <BottomSheet
        isOpen={activeSheet === "terms"}
        onClose={() => setActiveSheet(null)}
        title="Terms and Conditions"
        height="85vh"
      >
        <div className="space-y-4 text-gray-700 dark:text-gray-300">
          <div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
              1. Acceptance of Terms
            </h3>
            <p className="text-sm leading-relaxed">
              By accessing and using {config.siteName} services, you accept and
              agree to be bound by the terms and provision of this agreement. If
              you do not agree to abide by the above, please do not use this
              service.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
              2. Service Description
            </h3>
            <p className="text-sm leading-relaxed">
              {config.siteName} provides temporary phone number services for SMS
              verification purposes. We offer numbers from various countries
              including Nigeria and other international locations.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
              3. User Responsibilities
            </h3>
            <p className="text-sm leading-relaxed mb-2">
              Users are responsible for:
            </p>
            <ul className="text-sm space-y-1 ml-4 list-disc">
              <li>Maintaining the confidentiality of their account</li>
              <li>Using the service in compliance with Nigerian laws</li>
              <li>Not using numbers for illegal activities</li>
              <li>Ensuring sufficient wallet balance for services</li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
              4. Payment Terms
            </h3>
            <p className="text-sm leading-relaxed">
              All payments are processed in Nigerian Naira (NGN). Prices are
              subject to change. Refunds are provided only in cases of service
              failure as per our refund policy.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
              5. Service Limitations
            </h3>
            <p className="text-sm leading-relaxed">
              We do not guarantee 100% SMS delivery rate. Some services may
              block temporary numbers. No refunds for services that reject our
              numbers.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
              6. Termination
            </h3>
            <p className="text-sm leading-relaxed">
              We reserve the right to terminate or suspend access to our service
              immediately, without prior notice, for conduct that we believe
              violates these Terms.
            </p>
          </div>

          <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Last updated: January 2024
            </p>
          </div>
        </div>
      </BottomSheet>

      {/* Privacy Policy Bottom Sheet */}
      <BottomSheet
        isOpen={activeSheet === "privacy"}
        onClose={() => setActiveSheet(null)}
        title="Privacy Policy"
        height="85vh"
      >
        <div className="space-y-4 text-gray-700 dark:text-gray-300">
          <div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
              1. Information We Collect
            </h3>
            <p className="text-sm leading-relaxed mb-2">
              We collect information that you provide directly to us:
            </p>
            <ul className="text-sm space-y-1 ml-4 list-disc">
              <li>Account information (name, email, phone number)</li>
              <li>Payment information (processed securely)</li>
              <li>Usage data and service preferences</li>
              <li>Device and browser information</li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
              2. How We Use Your Information
            </h3>
            <p className="text-sm leading-relaxed mb-2">
              Your information is used to:
            </p>
            <ul className="text-sm space-y-1 ml-4 list-disc">
              <li>Provide and maintain our services</li>
              <li>Process your transactions</li>
              <li>Send you service updates and notifications</li>
              <li>Improve our services and user experience</li>
              <li>Comply with legal obligations</li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
              3. Data Security
            </h3>
            <p className="text-sm leading-relaxed">
              We implement appropriate security measures to protect your
              personal information. All payment data is encrypted and processed
              through secure payment gateways compliant with Nigerian banking
              regulations.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
              4. Data Sharing
            </h3>
            <p className="text-sm leading-relaxed">
              We do not sell your personal information. We may share data with
              service providers who assist in our operations, always under
              strict confidentiality agreements.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
              5. Your Rights
            </h3>
            <p className="text-sm leading-relaxed mb-2">
              Under Nigerian Data Protection Regulation (NDPR), you have the
              right to:
            </p>
            <ul className="text-sm space-y-1 ml-4 list-disc">
              <li>Access your personal data</li>
              <li>Correct inaccurate data</li>
              <li>Request deletion of your data</li>
              <li>Object to data processing</li>
              <li>Data portability</li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
              6. Cookies
            </h3>
            <p className="text-sm leading-relaxed">
              We use cookies to enhance your experience, analyze usage, and
              assist in our marketing efforts. You can control cookies through
              your browser settings.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
              7. Contact Us
            </h3>
            <p className="text-sm leading-relaxed">
              For privacy concerns or to exercise your rights, contact us at
              support@otpverify.com or call +234 803 456 7890.
            </p>
          </div>

          <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Last updated: January 2024
              <br />
              Compliant with Nigerian Data Protection Regulation (NDPR)
            </p>
          </div>
        </div>
      </BottomSheet>

      {/* Delete Account Bottom Sheet */}
      <BottomSheet
        isOpen={activeSheet === "delete"}
        onClose={() => {
          setActiveSheet(null);
          setDeleteConfirmation("");
        }}
        title="Delete Account"
      >
        <div className="space-y-4">
          <div className="bg-red-50 dark:bg-red-900/20 rounded-[16px] p-6 text-center border border-red-200 dark:border-red-800">
            <AlertTriangle className="w-16 h-16 text-red-600 dark:text-red-400 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-red-900 dark:text-red-100 mb-2">
              Warning: This action is permanent!
            </h3>
            <p className="text-sm text-red-800 dark:text-red-300 leading-relaxed">
              Deleting your account will permanently remove all your data,
              including:
            </p>
          </div>

          <div className="bg-gray-50 dark:bg-gray-700 rounded-[16px] p-4">
            <ul className="text-sm space-y-2 text-gray-700 dark:text-gray-300">
              <li className="flex items-start gap-2">
                <span className="text-red-500 mt-0.5">•</span>
                <span>Your profile information and account details</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-500 mt-0.5">•</span>
                <span>All order history and active numbers</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-500 mt-0.5">•</span>
                <span>Wallet balance and transaction history</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-500 mt-0.5">•</span>
                <span>Referral code and referral earnings</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-500 mt-0.5">•</span>
                <span>All saved preferences and settings</span>
              </li>
            </ul>
          </div>

          <div className="bg-yellow-50 dark:bg-yellow-900/20 rounded-[16px] p-4 border border-yellow-200 dark:border-yellow-800">
            <p className="text-sm text-yellow-800 dark:text-yellow-300">
              <strong>Note:</strong> This action cannot be undone. If you have
              any remaining balance, please withdraw it before deleting your
              account.
            </p>
          </div>

          <div className="bg-gray-50 dark:bg-gray-700 rounded-[16px] p-4">
            <label className="text-sm text-gray-600 dark:text-gray-400 mb-2 block">
              Type{" "}
              <strong className="text-red-600 dark:text-red-400">DELETE</strong>{" "}
              to confirm
            </label>
            <input
              type="text"
              value={deleteConfirmation}
              onChange={(e) => setDeleteConfirmation(e.target.value)}
              placeholder="Type DELETE here"
              className="w-full px-4 py-3 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-[12px] text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500"
            />
          </div>

          <div className="flex gap-3">
            <motion.button
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                setActiveSheet(null);
                setDeleteConfirmation("");
              }}
              className="flex-1 bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white rounded-[16px] py-4 font-semibold"
            >
              Cancel
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.98 }}
              onClick={handleDeleteAccount}
              disabled={
                deleteConfirmation.toLowerCase() !== "delete" || isDeleting
              }
              className="flex-1 bg-red-600 hover:bg-red-700 text-white rounded-[16px] py-4 font-semibold disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isDeleting ? (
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
                  Deleting...
                </>
              ) : (
                <>
                  <Trash2 className="w-5 h-5" />
                  Delete Account
                </>
              )}
            </motion.button>
          </div>
        </div>
      </BottomSheet>

      {/* Logout Confirmation Bottom Sheet */}
      <BottomSheet
        isOpen={activeSheet === "logout"}
        onClose={() => setActiveSheet(null)}
        title="Logout"
      >
        <div className="space-y-4">
          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-[16px] p-6 text-center border border-blue-200 dark:border-blue-800">
            <LogOut className="w-16 h-16 text-blue-600 dark:text-blue-400 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
              Are you sure you want to logout?
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              You'll need to login again to access your account
            </p>
          </div>

          <div className="flex gap-3">
            <motion.button
              whileTap={{ scale: 0.98 }}
              onClick={() => setActiveSheet(null)}
              disabled={isLoggingOut}
              className="flex-1 bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white rounded-[16px] py-4 font-semibold disabled:opacity-50"
            >
              Cancel
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.98 }}
              onClick={handleLogout}
              disabled={isLoggingOut}
              className="flex-1 bg-red-600 hover:bg-red-700 text-white rounded-[16px] py-4 font-semibold disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isLoggingOut ? (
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
                  Logging out...
                </>
              ) : (
                <>
                  <LogOut className="w-5 h-5" />
                  Yes, Logout
                </>
              )}
            </motion.button>
          </div>
        </div>
      </BottomSheet>

      {/* Upgrade Account Bottom Sheet */}
      <BottomSheet
        isOpen={activeSheet === "upgrade"}
        onClose={() => setActiveSheet(null)}
        title="Upgrade Account"
      >
        <div className="space-y-4">
          <div className="bg-purple-50 dark:bg-purple-900/10 border border-purple-100 dark:border-purple-900/30 rounded-[20px] p-4">
            <h4 className="font-bold text-gray-900 dark:text-white mb-2">
              Upgrade to Reseller
            </h4>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
              Get access to cheaper rates and exclusive features by upgrading
              your account to reseller.
            </p>
            <div className="flex items-center justify-between bg-white dark:bg-gray-800 p-3 rounded-[12px] mb-4">
              <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Upgrade Fee
              </span>
              <span className="font-bold text-primary-purple">
                ₦{upgradeInfo?.ResellerUpgradeFee || "0"}
              </span>
            </div>
            <motion.button
              whileTap={{ scale: 0.98 }}
              onClick={handleUpgradeToReseller}
              disabled={isUpgrading}
              className="w-full bg-linear-to-r from-purple-600 to-indigo-600 text-white rounded-[14px] py-3.5 font-bold shadow-lg shadow-purple-200 dark:shadow-none flex items-center justify-center gap-2"
            >
              {isUpgrading ? (
                <motion.div
                  className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                />
              ) : (
                "Upgrade to Reseller"
              )}
            </motion.button>
          </div>

          <div className="bg-blue-50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-900/30 rounded-[20px] p-4">
            <h4 className="font-bold text-gray-900 dark:text-white mb-2">
              Upgrade to API User
            </h4>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
              Connect your applications and automate your SMS services with our
              powerful API.
            </p>
            <motion.button
              whileTap={{ scale: 0.98 }}
              onClick={handleUpgradeToAPI}
              className="w-full bg-linear-to-r from-blue-600 to-cyan-600 text-white rounded-[14px] py-3.5 font-bold shadow-lg shadow-blue-200 dark:shadow-none flex items-center justify-center gap-2"
            >
              Contact Support on Telegram
              <ExternalLink className="w-4 h-4" />
            </motion.button>
          </div>
        </div>
      </BottomSheet>

      {/* Telegram Link Bottom Sheet */}
      <BottomSheet
        isOpen={activeSheet === "telegram"}
        onClose={() => {
          setActiveSheet(null);
          setTelegramLinkData(null);
        }}
        title="Telegram Notifications"
      >
        <div className="space-y-4">
          {telegramStatus.linked ? (
            // Linked State
            <div className="space-y-4">
              <div className="bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-800 rounded-[20px] p-6 text-center">
                <Send className="w-16 h-16 text-green-600 dark:text-green-400 mx-auto mb-4" />
                <h3 className="text-lg font-bold text-green-900 dark:text-green-100 mb-1">
                  Telegram Linked Successfully!
                </h3>
                <p className="text-sm text-green-700 dark:text-green-300">
                  You will now receive instant OTP codes and account updates directly via Telegram.
                </p>
              </div>

              <div className="bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-[16px] p-4 space-y-2.5">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500 dark:text-gray-400">Telegram Chat ID</span>
                  <span className="font-semibold text-gray-900 dark:text-white">{telegramStatus.telegram_chat_id}</span>
                </div>
                {telegramStatus.telegram_linked_at && (
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500 dark:text-gray-400">Linked Date</span>
                    <span className="font-semibold text-gray-900 dark:text-white">
                      {new Date(telegramStatus.telegram_linked_at).toLocaleDateString()}
                    </span>
                  </div>
                )}
              </div>

              <motion.button
                whileTap={{ scale: 0.98 }}
                onClick={handleUnlinkTelegram}
                disabled={isTelegramLoading}
                className="w-full bg-red-600 hover:bg-red-700 text-white rounded-[16px] py-4 font-bold shadow-lg shadow-red-200 dark:shadow-none flex items-center justify-center gap-2"
              >
                {isTelegramLoading ? "Processing..." : "Unlink Telegram Account"}
              </motion.button>
            </div>
          ) : (
            // Unlinked State
            <div className="space-y-4">
              <div className="bg-linear-to-br from-sky-50 to-indigo-50 dark:from-sky-950/20 dark:to-indigo-950/20 border border-sky-100 dark:border-indigo-900/30 rounded-[20px] p-6 text-center">
                <Send className="w-16 h-16 text-sky-500 dark:text-sky-400 mx-auto mb-4" />
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                  Link with Telegram
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                  Get real-time OTP notifications directly inside Telegram. You don't have to stay on this website waiting for codes!
                </p>
              </div>

              {!telegramLinkData ? (
                <div className="space-y-4">
                  <motion.button
                    whileTap={{ scale: 0.98 }}
                    onClick={handleGenerateLink}
                    disabled={isTelegramLoading}
                    className="w-full bg-linear-to-r from-sky-500 to-indigo-600 text-white rounded-[16px] py-4 font-bold shadow-lg shadow-sky-200 dark:shadow-none flex items-center justify-center"
                  >
                    {isTelegramLoading ? "Generating token..." : "Connect Telegram"}
                  </motion.button>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-[16px] p-4 space-y-3">
                    <p className="text-sm font-semibold text-gray-900 dark:text-white">Follow these steps:</p>
                    <ol className="text-xs space-y-2.5 text-gray-600 dark:text-gray-400 list-decimal pl-4">
                      <li>Click the button below to open our bot on Telegram.</li>
                      <li>Press <strong>Start</strong> inside the Telegram chat.</li>
                      <li>Wait a few seconds, then click <strong>Refresh Link Status</strong> below.</li>
                    </ol>
                  </div>

                  <div className="flex flex-col gap-2">
                    <motion.a
                      href={telegramLinkData.link_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileTap={{ scale: 0.98 }}
                      className="w-full bg-sky-500 hover:bg-sky-600 text-white rounded-[16px] py-4 font-bold text-center flex items-center justify-center gap-2"
                    >
                      Open Bot in Telegram
                      <ExternalLink className="w-4 h-4" />
                    </motion.a>

                    <motion.button
                      whileTap={{ scale: 0.98 }}
                      onClick={fetchTelegramStatusData}
                      disabled={isTelegramLoading}
                      className="w-full bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200 rounded-[16px] py-4 font-bold flex items-center justify-center gap-2"
                    >
                      <RefreshCw className={`w-4 h-4 ${isTelegramLoading ? "animate-spin" : ""}`} />
                      Refresh Link Status
                    </motion.button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </BottomSheet>
    </div>
  );
}
