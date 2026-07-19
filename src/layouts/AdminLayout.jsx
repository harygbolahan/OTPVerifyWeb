import { Outlet, NavLink, useNavigate, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  ShoppingBag,
  Server,
  DollarSign,
  Settings,
  LogOut,
  Menu,
  X,
  ArrowLeft,
  Tag,
  TrendingUp,
  MessageCircle,
  Gift,
  FileText,
  Bell,
  BarChart3,
  Wallet,
  Bot,
  Send,
} from "lucide-react";
import { useSiteConfig } from "../contexts/SiteConfigContext";
import { useAuth } from "../contexts/AuthContext";
import { useState, useMemo, useEffect } from "react";

export default function AdminLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { config } = useSiteConfig();
  const { user } = useAuth();

  const menuItems = useMemo(() => {
    return [
      {
        path: "/controller/dashboard",
        icon: LayoutDashboard,
        label: "Dashboard",
        permission: "admin/dashboard",
      },
      {
        path: "/controller/users",
        icon: Users,
        label: "Users",
        permission: "admin/users",
      },
      {
        path: "/controller/sales-analysis",
        icon: BarChart3,
        label: "Sales Analysis",
        permission: "admin/analysis",
      },
      {
        path: "/controller/registration-analysis",
        icon: TrendingUp,
        label: "New User Analysis",
        permission: "admin/registration-analysis",
      },
      {
        path: "/controller/orders",
        icon: ShoppingBag,
        label: "Orders",
        permission: "admin/numbers",
      },
      {
        path: "/controller/servers",
        icon: Server,
        label: "Servers",
        permission: "admin/servers",
      },
      {
        path: "/controller/transactions",
        icon: DollarSign,
        label: "Transactions",
        permission: "admin/transactions",
      },
      {
        path: "/controller/wallet",
        icon: Wallet,
        label: "Wallet",
        permission: "admin/manual-credit",
      },      
      {
        path: "/controller/notifications",
        icon: Bell,
        label: "Notifications",
        permission: "admin/notifications",
      },
      {
        path: "/controller/tutorials",
        icon: FileText,
        label: "Tutorial",
        permission: "admin/tutorials",
      },
      {
        path: "/controller/settings",
        icon: Settings,
        label: "Settings",
        permission: "admin/settings",
      },
      {
        path: "/controller/support",
        icon: MessageCircle,
        label: "Support",
        permission: "admin/support",
      },
      {
        path: "/controller/telegram/live-support",
        icon: Send,
        label: "Telegram Live Support",
        permission: "admin/support",
      },
      {
        path: "/controller/telegram/settings",
        icon: Bot,
        label: "Telegram Settings",
        permission: "admin/settings",
      },
      {
        path: "/controller/telegram/analytics",
        icon: BarChart3,
        label: "Telegram Analytics",
        permission: "admin/analysis",
      },
      {
        path: "/controller/assists",
        icon: Users,
        label: "Admin Assists",
        permission: "super_admin",
      },
    ];
  }, []);

  const [isAccessDenied, setIsAccessDenied] = useState(false);

  useEffect(() => {
    // Reset access denied state when navigating to a new route
    setIsAccessDenied(false);
  }, [location.pathname]);

  useEffect(() => {
    // Listen for 403 API responses
    const handleAccessDenied = () => setIsAccessDenied(true);
    window.addEventListener("api-access-denied", handleAccessDenied);
    return () =>
      window.removeEventListener("api-access-denied", handleAccessDenied);
  }, []);

  const handleLogout = () => {
    // Add logout logic
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 transform transition-transform duration-300 lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
            <h1 className="text-xl font-bold text-gray-900 dark:text-white">
              {config.siteName} Admin
            </h1>
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
            {/* Back to User Dashboard */}
            <button
              onClick={() => navigate("/dashboard")}
              className="flex items-center gap-3 w-full px-4 py-3 rounded-xl font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors mb-4 border border-gray-200 dark:border-gray-600"
            >
              <ArrowLeft className="w-5 h-5" />
              User Dashboard
            </button>

            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${
                      isActive
                        ? "bg-primary-purple text-white"
                        : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                    }`
                  }
                  onClick={() => setSidebarOpen(false)}
                >
                  <Icon className="w-5 h-5" />
                  {item.label}
                </NavLink>
              );
            })}
          </nav>

          {/* Logout */}
          <div className="p-4 border-t border-gray-200 dark:border-gray-700">
            <button
              onClick={handleLogout}
              className="flex items-center gap-3 w-full px-4 py-3 rounded-xl font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
            >
              <LogOut className="w-5 h-5" />
              Logout
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 lg:ml-64 min-w-0">
        {/* Mobile Header */}
        <header className="lg:hidden sticky top-0 z-40 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-4 py-3">
          <button
            onClick={() => setSidebarOpen(true)}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
          >
            <Menu className="w-6 h-6" />
          </button>
        </header>

        {/* Page Content */}
        <main>
          {!isAccessDenied ? (
            <Outlet />
          ) : (
            <div className="flex flex-col items-center justify-center min-h-[80vh] p-4">
              <div className="relative bg-white dark:bg-gray-800 p-10 rounded-3xl max-w-lg w-full text-center shadow-xl border border-gray-100 dark:border-gray-700 overflow-hidden">
                {/* Decorative background blur */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-32 bg-red-500/10 blur-3xl rounded-full pointer-events-none"></div>

                <div className="relative z-10 w-24 h-24 mx-auto mb-8 bg-red-50 dark:bg-red-900/20 rounded-full flex items-center justify-center border-8 border-white dark:border-gray-800 shadow-sm">
                  <div className="w-16 h-16 bg-red-100 dark:bg-red-500/20 rounded-full flex items-center justify-center text-red-500">
                    <svg
                      className="w-8 h-8"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                      />
                    </svg>
                  </div>
                </div>

                <h2 className="relative z-10 text-4xl font-extrabold text-gray-900 dark:text-white mb-3 tracking-tight">
                  Access Denied
                </h2>

                <div className="relative z-10 bg-gray-50 dark:bg-gray-900/50 p-5 rounded-2xl font-mono text-sm mb-8 text-left border border-gray-200 dark:border-gray-700 text-red-600 dark:text-red-400 shadow-inner">
                  <div className="flex items-center gap-2 mb-2 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    <span className="w-2 h-2 rounded-full bg-red-500"></span>
                    Server Response (403)
                  </div>
                  <pre className="overflow-x-auto whitespace-pre-wrap">{`{
  "error": "Access denied",
  "status": 403,
  "message": "Insufficient permissions"
}`}</pre>
                </div>

                <p className="relative z-10 text-base text-gray-500 dark:text-gray-400 mb-8 leading-relaxed">
                  You don't have the necessary clearance to view this content.
                  If you believe this is a mistake, please reach out to your
                  system administrator.
                </p>

                <div className="relative z-10 flex gap-4 justify-center">
                  <button
                    onClick={() => navigate("/controller/dashboard")}
                    className="px-6 py-3 bg-primary-purple hover:bg-primary-purple/90 text-white font-medium rounded-xl transition-all shadow-lg shadow-primary-purple/20 flex items-center gap-2"
                  >
                    <LayoutDashboard className="w-4 h-4" />
                    Dashboard
                  </button>
                  <button
                    onClick={() => navigate(-1)}
                    className="px-6 py-3 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 font-medium rounded-xl border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-all flex items-center gap-2"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Go Back
                  </button>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
}
