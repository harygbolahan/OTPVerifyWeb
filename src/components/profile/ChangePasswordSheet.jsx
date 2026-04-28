import { motion } from "framer-motion";
import { Lock, Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import BottomSheet from "../ui/BottomSheet";
import { useUser } from "../../contexts/UserContext";
import { useToast } from "../../contexts/ToastContext";

export default function ChangePasswordSheet({ isOpen, onClose }) {
  const { changePassword, loading } = useUser();
  const toast = useToast();
  const [showPasswords, setShowPasswords] = useState({
    current: false,
    new: false,
    confirm: false,
  });

  const [passwords, setPasswords] = useState({
    current: "",
    new: "",
    confirm: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate passwords match
    if (passwords.new !== passwords.confirm) {
      toast.error("New passwords do not match");
      return;
    }

    // Validate password strength
    if (passwords.new.length < 8) {
      toast.error("Password must be at least 8 characters long");
      return;
    }

    const result = await changePassword({
      old_password: passwords.current,
      password: passwords.new,
      password_confirmation: passwords.confirm,
    });

    if (result.success) {
      toast.success(result.message || "Password changed successfully");
      setPasswords({ current: "", new: "", confirm: "" });
      onClose();
    } else {
      toast.error(result.error || "Failed to change password");
    }
  };

  return (
    <BottomSheet isOpen={isOpen} onClose={onClose} title="Change Password">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="bg-gray-50 dark:bg-gray-700 rounded-[16px] p-4">
          <label className="text-sm text-gray-600 dark:text-gray-400 mb-2 block">
            Current Password
          </label>
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-gray-400" />
            <input
              type={showPasswords.current ? "text" : "password"}
              value={passwords.current}
              onChange={(e) =>
                setPasswords({ ...passwords, current: e.target.value })
              }
              className="flex-1 bg-transparent border-none outline-none text-gray-900 dark:text-white"
              placeholder="Enter current password"
            />
            <button
              type="button"
              onClick={() =>
                setShowPasswords({
                  ...showPasswords,
                  current: !showPasswords.current,
                })
              }
              className="text-gray-400 hover:text-gray-600"
            >
              {showPasswords.current ? (
                <EyeOff className="w-4 h-4" />
              ) : (
                <Eye className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        <div className="bg-gray-50 dark:bg-gray-700 rounded-[16px] p-4">
          <label className="text-sm text-gray-600 dark:text-gray-400 mb-2 block">
            New Password
          </label>
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-gray-400" />
            <input
              type={showPasswords.new ? "text" : "password"}
              value={passwords.new}
              onChange={(e) =>
                setPasswords({ ...passwords, new: e.target.value })
              }
              className="flex-1 bg-transparent border-none outline-none text-gray-900 dark:text-white"
              placeholder="Enter new password"
            />
            <button
              type="button"
              onClick={() =>
                setShowPasswords({ ...showPasswords, new: !showPasswords.new })
              }
              className="text-gray-400 hover:text-gray-600"
            >
              {showPasswords.new ? (
                <EyeOff className="w-4 h-4" />
              ) : (
                <Eye className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        <div className="bg-gray-50 dark:bg-gray-700 rounded-[16px] p-4">
          <label className="text-sm text-gray-600 dark:text-gray-400 mb-2 block">
            Confirm New Password
          </label>
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-gray-400" />
            <input
              type={showPasswords.confirm ? "text" : "password"}
              value={passwords.confirm}
              onChange={(e) =>
                setPasswords({ ...passwords, confirm: e.target.value })
              }
              className="flex-1 bg-transparent border-none outline-none text-gray-900 dark:text-white"
              placeholder="Confirm new password"
            />
            <button
              type="button"
              onClick={() =>
                setShowPasswords({
                  ...showPasswords,
                  confirm: !showPasswords.confirm,
                })
              }
              className="text-gray-400 hover:text-gray-600"
            >
              {showPasswords.confirm ? (
                <EyeOff className="w-4 h-4" />
              ) : (
                <Eye className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        <div className="bg-blue-50 dark:bg-blue-900/20 rounded-[16px] p-4 border border-blue-200 dark:border-blue-800">
          <p className="text-sm text-blue-800 dark:text-blue-300">
            Password must be at least 8 characters long and include uppercase,
            lowercase, numbers, and special characters.
          </p>
        </div>

        <motion.button
          whileTap={{ scale: 0.98 }}
          type="submit"
          disabled={loading}
          className="w-full bg-gradient-to-r from-[#8942FE] to-[#7030E0] text-white rounded-[16px] py-4 font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? "Updating..." : "Update Password"}
        </motion.button>
      </form>
    </BottomSheet>
  );
}
