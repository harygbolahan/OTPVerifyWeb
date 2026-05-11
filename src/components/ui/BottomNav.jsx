import { Home, Phone, ShoppingBag, User, Leaf, Airplay, Headphones } from "lucide-react";
import { motion } from "framer-motion";
import { useNavigate, useLocation } from "react-router-dom";

const navItems = [
  { icon: Home, label: "Home", path: "/dashboard" },
  // { icon: Phone, label: "Buy", path: "/buy" },
  // { icon: ShoppingBag, label: "Orders", path: "/orders" },
    { icon: Airplay, label: "Tutorial", path: "/tutorial" },
  { icon: ShoppingBag, label: "Referrals", path: "/referral" },
  { icon: Headphones, label: "Support", path: "/support" },
  { icon: User, label: "Profile", path: "/profile" },
];

export default function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 z-50 safe-area-bottom">
      <div className="flex items-center justify-around px-2 py-3  md:max-w-[70%] md:mx-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;

          return (
            <motion.button
              key={item.path}
              whileTap={{ scale: 0.9 }}
              onClick={() => navigate(item.path)}
              className="flex flex-col items-center gap-1 px-3 py-2 rounded-[14px] transition-colors relative min-w-[60px]"
            >
              {isActive && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 bg-primary-purple/10 rounded-[14px]"
                  transition={{ type: "spring", duration: 0.5 }}
                />
              )}
              <Icon
                className={`w-6 h-6 relative z-10 ${
                  isActive
                    ? "text-primary-purple"
                    : "text-gray-500 dark:text-gray-400"
                }`}
              />
              <span
                className={`text-xs font-medium relative z-10 ${
                  isActive
                    ? "text-primary-purple"
                    : "text-gray-500 dark:text-gray-400"
                }`}
              >
                {item.label}
              </span>
            </motion.button>
          );
        })}
      </div>
    </nav>
  );
}
