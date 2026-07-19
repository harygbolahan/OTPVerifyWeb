import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { AuthProvider } from "./contexts/AuthContext";
import { ThemeProvider } from "./contexts/ThemeContext";
import { ToastProvider } from "./contexts/ToastContext";
import { UserProvider } from "./contexts/UserContext";
import { OrderProvider } from "./contexts/OrderContext";
import { AdminProvider } from "./contexts/AdminContext";
import { WalletProvider } from "./contexts/WalletContext";
import { SiteConfigProvider } from "./contexts/SiteConfigContext";
import { LiveChatProvider } from "./contexts/LiveChatContext";
import { AdminLiveChatProvider } from "./contexts/AdminLiveChatContext";

// Pages
import Landing from "./Pages/Landing";
import Splash from "./Pages/Splash";
import Login from "./Pages/auth/Login";
import SignUp from "./Pages/auth/SignUp";
import ForgotPassword from "./Pages/auth/ForgotPassword";
import ThankYou from "./Pages/auth/ThankYou";
import Dashboard from "./Pages/Dashboard";
import BuyNumber from "./Pages/BuyNumber";
import ActiveNumber from "./Pages/ActiveNumber";
import Orders from "./Pages/Orders";
import Wallet from "./Pages/Wallet";
import Profile from "./Pages/Profile";
import Referral from "./Pages/Referral";
import ApiDocumentation from "./Pages/ApiDocumentation";
import Notifications from "./Pages/Notifications";
import Tutorial from "./Pages/Tutorial";
import Support from "./Pages/Support";
import NotFound from "./Pages/NotFound";
import PrivacyPolicy from "./Pages/PrivacyPolicy";
import TermsOfService from "./Pages/TermsOfService";
import RefundPolicy from "./Pages/RefundPolicy";
import FAQ from "./Pages/FAQ";
import AdminAssists from "./Pages/admin/AdminAssists";

// Layouts
import AppLayout from "./layouts/AppLayout";
import AdminLayout from "./layouts/AdminLayout";

// Admin Pages
import {
  AdminDashboard,
  UserManagement,
  OrderManagement,
  ServerManagement,
  TransactionManagement,
  AdminSettings,
  ServicePricing,
  Analytics,
  SupportSystem,
  ReferralManagement,
  ContentManagement,
  AdminNotifications,
  SalesAnalysis,
  TutorialManagement,
  RegistrationAnalysis,
  TelegramSettings,
  TelegramLiveSupport,
  TelegramAnalytics,
} from "./Pages/admin";
import AdminWallet from "./Pages/admin/AdminWallet";
import UserDetails from "./Pages/admin/UserDetails";
import ServerDetails from "./Pages/admin/ServerDetails";

// Components
import ErrorBoundary from "./components/ErrorBoundary";
import ProtectedAdminRoute from "./components/ProtectedAdminRoute";

function App() {
  return (
    <ErrorBoundary>
      <HelmetProvider>
        <SiteConfigProvider>
          <ThemeProvider>
            <ToastProvider>
              <AuthProvider>
                <LiveChatProvider>
                  <UserProvider>
                    <WalletProvider>
                      <OrderProvider>
                        <AdminLiveChatProvider>
                          <AdminProvider>
                            <Router>
                            <Routes>
                              <Route path="/" element={<Landing />} />
                              <Route path="/splash" element={<Splash />} />
                              <Route path="/login" element={<Login />} />
                              <Route path="/signup" element={<SignUp />} />
                              <Route path="/thank-you" element={<ThankYou />} />
                              <Route
                                path="/forgot-password"
                                element={<ForgotPassword />}
                              />

                              {/* Information Pages */}
                              <Route
                                path="/privacy-policy"
                                element={<PrivacyPolicy />}
                              />
                              <Route
                                path="/terms-of-service"
                                element={<TermsOfService />}
                              />
                              <Route
                                path="/refund-policy"
                                element={<RefundPolicy />}
                              />
                              <Route path="/faq" element={<FAQ />} />

                              {/* App Routes with Desktop Layout */}
                              <Route element={<AppLayout />}>
                                <Route
                                  path="/dashboard"
                                  element={<Dashboard />}
                                />
                                <Route path="/buy" element={<BuyNumber />} />
                                <Route
                                  path="/active-number"
                                  element={<ActiveNumber />}
                                />
                                <Route path="/orders" element={<Orders />} />
                                <Route path="/wallet" element={<Wallet />} />
                                <Route path="/support" element={<Support />} />
                                <Route path="/profile" element={<Profile />} />
                                <Route path="/referral" element={<Referral />} />
                                <Route path="/tutorial" element={<Tutorial />} />
                                <Route
                                  path="/notifications"
                                  element={<Notifications />}
                                />
                                <Route
                                  path="/api-docs"
                                  element={<ApiDocumentation />}
                                />
                              </Route>

                              {/* Admin Routes - Protected */}
                              <Route
                                path="/controller"
                                element={
                                  <ProtectedAdminRoute>
                                    <AdminLayout />
                                  </ProtectedAdminRoute>
                                }
                              >
                                <Route index element={<AdminDashboard />} />
                                <Route
                                  path="dashboard"
                                  element={<AdminDashboard />}
                                />
                                <Route
                                  path="users"
                                  element={<UserManagement />}
                                />
                                <Route
                                  path="users/:userId"
                                  element={<UserDetails />}
                                />
                                <Route
                                  path="orders"
                                  element={<OrderManagement />}
                                />
                                <Route
                                  path="servers"
                                  element={<ServerManagement />}
                                />
                                <Route
                                  path="servers/:serverId"
                                  element={<ServerDetails />}
                                />
                                <Route
                                  path="transactions"
                                  element={<TransactionManagement />}
                                />
                                <Route path="wallet" element={<AdminWallet />} />
                                <Route
                                  path="pricing"
                                  element={<ServicePricing />}
                                />
                                <Route path="analytics" element={<Analytics />} />
                                <Route
                                  path="support"
                                  element={<SupportSystem />}
                                />
                                <Route
                                  path="referrals"
                                  element={<ReferralManagement />}
                                />
                                <Route
                                  path="content"
                                  element={<ContentManagement />}
                                />
                                <Route
                                  path="notifications"
                                  element={<AdminNotifications />}
                                />
                                <Route
                                  path="sales-analysis"
                                  element={<SalesAnalysis />}
                                />
                                <Route
                                  path="registration-analysis"
                                  element={<RegistrationAnalysis />}
                                />
                                <Route
                                  path="tutorials"
                                  element={<TutorialManagement />}
                                />
                                <Route
                                  path="settings"
                                  element={<AdminSettings />}
                                />
                                <Route
                                  path="telegram/settings"
                                  element={<TelegramSettings />}
                                />
                                <Route
                                  path="telegram/live-support"
                                  element={<TelegramLiveSupport />}
                                />
                                <Route
                                  path="telegram/analytics"
                                  element={<TelegramAnalytics />}
                                />
                                <Route
                                  path="assists"
                                  element={<AdminAssists />}
                                />
                              </Route>

                              {/* 404 Not Found - Must be last */}
                              <Route path="*" element={<NotFound />} />
                            </Routes>
                          </Router>
                        </AdminProvider>
                      </AdminLiveChatProvider>
                      </OrderProvider>
                    </WalletProvider>
                  </UserProvider>
                </LiveChatProvider>
              </AuthProvider>
            </ToastProvider>
          </ThemeProvider>
        </SiteConfigProvider>
      </HelmetProvider>
    </ErrorBoundary>
  );
}

export default App;
