import { Bell, Menu, ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import avatarImg from "../../assets/avatar.png";
import ThemeToggle from "./ThemeToggle";

export default function AppHeader({
  title,
  onMenuClick,
  showNotifications = true,
  showAvatar = false,
  showBackButton = false,
  onBackClick,
  notificationCount = 0,
  subtitle,
  rightAction,
  onAvatarClick,
}) {
  const navigate = useNavigate();

  const handleBackClick = () => {
    if (onBackClick) {
      onBackClick();
    } else {
      navigate(-1);
    }
  };

  const handleAvatarClick = () => {
    if (onAvatarClick) {
      onAvatarClick();
    } else {
      navigate("/profile");
    }
  };

  return (
    <header className="sticky top-0 bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg border-b border-gray-200 dark:border-gray-700 z-20 px-4 py-3">
      <div className="flex items-center justify-between max-w-7xl mx-auto">
        <div className="flex items-center gap-3 min-w-0 flex-1">
          {/* Back Button */}
          {showBackButton && (
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={handleBackClick}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl transition-colors shrink-0"
              aria-label="Go back"
            >
              <ArrowLeft className="w-5 h-5 text-gray-700 dark:text-gray-300" />
            </motion.button>
          )}

          {/* Menu Button */}
          {onMenuClick && !showBackButton && (
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={onMenuClick}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl transition-colors shrink-0"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5 text-gray-700 dark:text-gray-300" />
            </motion.button>
          )}

          {/* Avatar or Title */}
          {showAvatar ? (
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={handleAvatarClick}
              className="flex items-center gap-3 hover:opacity-80 transition-opacity min-w-0"
            >
              <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-primary-purple shadow-md shrink-0">
                <img
                  src={avatarImg}
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="text-left min-w-0">
                <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">
                  Welcome back!
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                  Dashboard
                </p>
              </div>
            </motion.button>
          ) : (
            <div className="min-w-0">
              <h1 className="text-xl font-bold text-gray-900 dark:text-white truncate">
                {title}
              </h1>
              {subtitle && (
                <p className="text-sm text-gray-500 dark:text-gray-400 truncate">
                  {subtitle}
                </p>
              )}
            </div>
          )}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Custom Right Action */}
          {rightAction}

          {/* Theme Toggle */}
          <ThemeToggle />

          {/* Notifications */}
          {showNotifications && (
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => navigate("/notifications")}
              className="relative p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl transition-colors"
              aria-label={`Notifications${notificationCount > 0 ? ` (${notificationCount})` : ""}`}
            >
              <Bell className="w-5 h-5 text-gray-700 dark:text-gray-300" />
              {notificationCount > 0 && (
                <span className="absolute top-1 right-1 min-w-[18px] h-[18px] bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center px-1">
                  {notificationCount > 9 ? "9+" : notificationCount}
                </span>
              )}
            </motion.button>
          )}
        </div>
      </div>
    </header>
  );
}
