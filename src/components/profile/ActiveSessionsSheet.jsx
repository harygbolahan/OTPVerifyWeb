import { motion } from "framer-motion";
import { Smartphone, Monitor, Tablet, MapPin, Clock, X } from "lucide-react";
import BottomSheet from "../ui/BottomSheet";

export default function ActiveSessionsSheet({ isOpen, onClose }) {
  const sessions = [
    {
      id: 1,
      device: "iPhone 13 Pro",
      type: "mobile",
      location: "Lagos, Nigeria",
      lastActive: "2 minutes ago",
      current: true,
    },
    {
      id: 2,
      device: "Chrome on Windows",
      type: "desktop",
      location: "Abuja, Nigeria",
      lastActive: "2 hours ago",
      current: false,
    },
    {
      id: 3,
      device: "Safari on iPad",
      type: "tablet",
      location: "Port Harcourt, Nigeria",
      lastActive: "1 day ago",
      current: false,
    },
  ];

  const getDeviceIcon = (type) => {
    switch (type) {
      case "mobile":
        return <Smartphone className="w-5 h-5" />;
      case "tablet":
        return <Tablet className="w-5 h-5" />;
      default:
        return <Monitor className="w-5 h-5" />;
    }
  };

  return (
    <BottomSheet isOpen={isOpen} onClose={onClose} title="Active Sessions">
      <div className="space-y-3">
        {sessions.map((session) => (
          <div
            key={session.id}
            className={`bg-gray-50 dark:bg-gray-700 rounded-[16px] p-4 ${
              session.current ? "border-2 border-primary-purple" : ""
            }`}
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-linear-to-br from-purple-100 to-lavender-100 dark:from-purple-900/30 dark:to-lavender-900/30 rounded-[14px] flex items-center justify-center text-primary-purple">
                  {getDeviceIcon(session.type)}
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white">
                    {session.device}
                    {session.current && (
                      <span className="ml-2 text-xs bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 px-2 py-1 rounded-full">
                        Current
                      </span>
                    )}
                  </h4>
                  <div className="flex items-center gap-3 mt-1 text-sm text-gray-600 dark:text-gray-400">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {session.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {session.lastActive}
                    </span>
                  </div>
                </div>
              </div>
              {!session.current && (
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  className="p-2 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-full transition-colors"
                >
                  <X className="w-4 h-4 text-red-600" />
                </motion.button>
              )}
            </div>
          </div>
        ))}

        <motion.button
          whileTap={{ scale: 0.98 }}
          className="w-full bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-[16px] py-4 font-semibold text-red-600 dark:text-red-400"
        >
          Sign Out All Other Sessions
        </motion.button>
      </div>
    </BottomSheet>
  );
}
