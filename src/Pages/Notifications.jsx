import { useState, useEffect, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bell, ExternalLink, Check } from "lucide-react";
import AppHeader from "../components/ui/AppHeader";
import SEO from "../components/SEO";
import { useUser } from "../contexts/UserContext";
import { useToast } from "../contexts/ToastContext";

export default function Notifications() {
  const { notifications, fetchNotifications, loading } = useUser();
  const toast = useToast();
  const [dismissedIds, setDismissedIds] = useState([]);
  const [selectedNotification, setSelectedNotification] = useState(null);

  useEffect(() => {
    // Load dismissed notifications from localStorage
    const stored = JSON.parse(
      localStorage.getItem("dismissed_notifications") || "[]",
    );
    setDismissedIds(stored);

    // Fetch notifications only once on mount
    const loadNotifications = async () => {
      const result = await fetchNotifications();
      if (!result.success && result.error) {
        toast.error(result.error);
      }
    };

    loadNotifications();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Only run once on mount

  const handleMarkAsRead = useCallback(
    (id) => {
      setDismissedIds((prev) => {
        const updated = [...prev, id];
        localStorage.setItem(
          "dismissed_notifications",
          JSON.stringify(updated),
        );
        return updated;
      });
      toast.success("Marked as read");
    },
    [toast],
  );

  const handleMarkAllAsRead = useCallback(() => {
    if (!notifications || notifications.length === 0) return;

    const allIds = notifications.map((n) => n.id);
    setDismissedIds(allIds);
    localStorage.setItem("dismissed_notifications", JSON.stringify(allIds));
    toast.success("All notifications marked as read");
  }, [notifications, toast]);

  const openLink = useCallback((url) => {
    if (!url) return;
    window.open(url, "_blank", "noopener,noreferrer");
  }, []);

  const isRead = useCallback((id) => dismissedIds.includes(id), [dismissedIds]);

  const unreadCount = useMemo(() => {
    return (notifications || []).filter((n) => !dismissedIds.includes(n.id))
      .length;
  }, [notifications, dismissedIds]);

  const containerVariants = useMemo(
    () => ({
      hidden: { opacity: 0 },
      visible: {
        opacity: 1,
        transition: {
          staggerChildren: 0.05,
        },
      },
    }),
    [],
  );

  const itemVariants = useMemo(
    () => ({
      hidden: { opacity: 0, y: 20 },
      visible: { opacity: 1, y: 0 },
    }),
    [],
  );

  return (
    <>
      <SEO title="Notifications" />
      <div className="flex flex-col min-h-screen bg-gray-50 dark:bg-gray-900">
        <AppHeader
          title="Notifications"
          showBackButton={true}
          showNotifications={false}
          rightAction={
            unreadCount > 0 && (
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={handleMarkAllAsRead}
                className="text-sm text-primary-purple hover:text-secondary-purple font-medium transition-colors"
              >
                Mark All Read
              </motion.button>
            )
          }
        />

        <motion.div
          className="flex-1 max-w-7xl w-full mx-auto px-6 py-6 space-y-4 pb-32 md:pb-8"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {loading && !notifications ? (
            <div className="flex items-center justify-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-purple"></div>
            </div>
          ) : !notifications || notifications.length === 0 ? (
            <motion.div
              variants={itemVariants}
              className="bg-white dark:bg-gray-800 rounded-[18px] p-12 shadow-md border border-gray-100 dark:border-gray-700 text-center"
            >
              <div className="w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center mx-auto mb-4">
                <Bell className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                No notifications
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                You're all caught up! Check back later for updates.
              </p>
            </motion.div>
          ) : (
            notifications.map((notification) => {
              const read = isRead(notification.id);
              return (
                <motion.div
                  key={notification.id}
                  variants={itemVariants}
                  whileHover={{ scale: 1.01 }}
                  className={`bg-white dark:bg-gray-800 rounded-[18px] p-5 shadow-md border cursor-pointer transition-all ${
                    read
                      ? "border-gray-100 dark:border-gray-700 opacity-60"
                      : "border-primary-purple/30 dark:border-primary-purple/30"
                  }`}
                  onClick={() => setSelectedNotification(notification)}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                        read
                          ? "bg-gray-100 dark:bg-gray-700"
                          : "bg-primary-purple/10"
                      }`}
                    >
                      <Bell
                        className={`w-5 h-5 ${read ? "text-gray-400" : "text-primary-purple"}`}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <h3
                          className={`font-semibold truncate ${
                            read
                              ? "text-gray-600 dark:text-gray-400"
                              : "text-gray-900 dark:text-white"
                          }`}
                        >
                          {notification.title || "Notification"}
                        </h3>
                        {!read && (
                          <span className="w-2 h-2 rounded-full bg-primary-purple shrink-0 mt-2"></span>
                        )}
                      </div>
                      <p
                        className={`text-sm line-clamp-2 ${
                          read
                            ? "text-gray-500 dark:text-gray-500"
                            : "text-gray-600 dark:text-gray-400"
                        }`}
                      >
                        {notification.content}
                      </p>
                      {notification.created_at && (
                        <p className="text-xs text-gray-500 dark:text-gray-500 mt-2">
                          {new Date(notification.created_at).toLocaleString()}
                        </p>
                      )}
                    </div>
                    {!read && (
                      <motion.button
                        whileTap={{ scale: 0.9 }}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleMarkAsRead(notification.id);
                        }}
                        className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl transition-colors shrink-0"
                        aria-label="Mark as read"
                      >
                        <Check className="w-5 h-5 text-gray-400 hover:text-green-500" />
                      </motion.button>
                    )}
                  </div>
                </motion.div>
              );
            })
          )}
        </motion.div>

        {/* Notification Detail Modal */}
        <AnimatePresence>
          {selectedNotification && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.5 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black z-40"
                onClick={() => setSelectedNotification(null)}
              />
              <motion.div
                initial={{ scale: 0.95, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.95, opacity: 0, y: 20 }}
                className="fixed inset-0 z-50 flex items-center justify-center p-4"
              >
                <div className="w-full max-w-md bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700 overflow-hidden">
                  <div className="px-6 py-5 border-b border-gray-100 dark:border-gray-700 flex items-center justify-between">
                    <div className="flex items-center gap-3 min-w-0 flex-1">
                      <div className="w-10 h-10 rounded-full bg-primary-purple/10 flex items-center justify-center shrink-0">
                        <Bell className="w-5 h-5 text-primary-purple" />
                      </div>
                      <h3 className="text-lg font-bold text-gray-900 dark:text-white truncate">
                        {selectedNotification.title || "Notification"}
                      </h3>
                    </div>
                    <button
                      onClick={() => setSelectedNotification(null)}
                      className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl transition-colors shrink-0"
                      aria-label="Close"
                    >
                      <span className="text-gray-500 text-xl leading-none">
                        &times;
                      </span>
                    </button>
                  </div>
                  <div className="px-6 py-5 space-y-4">
                    <p className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap">
                      {selectedNotification.content}
                    </p>
                    {selectedNotification.created_at && (
                      <p className="text-xs text-gray-500">
                        {new Date(
                          selectedNotification.created_at,
                        ).toLocaleString()}
                      </p>
                    )}
                  </div>
                  <div className="px-6 py-4 border-t border-gray-100 dark:border-gray-700 flex items-center justify-end gap-3">
                    {!isRead(selectedNotification.id) && (
                      <button
                        onClick={() => {
                          handleMarkAsRead(selectedNotification.id);
                          setSelectedNotification(null);
                        }}
                        className="px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                      >
                        Mark as Read
                      </button>
                    )}
                    {selectedNotification.button_name &&
                      selectedNotification.button_url && (
                        <button
                          onClick={() => {
                            openLink(selectedNotification.button_url);
                            if (!isRead(selectedNotification.id)) {
                              handleMarkAsRead(selectedNotification.id);
                            }
                          }}
                          className="px-4 py-2 rounded-xl bg-primary-purple text-white hover:opacity-90 transition-opacity flex items-center gap-2"
                        >
                          {selectedNotification.button_name}
                          <ExternalLink className="w-4 h-4" />
                        </button>
                      )}
                    {!selectedNotification.button_name && (
                      <button
                        onClick={() => setSelectedNotification(null)}
                        className="px-4 py-2 rounded-xl bg-primary-purple text-white hover:opacity-90 transition-opacity"
                      >
                        Close
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
