import { useState, useEffect } from "react";
import {
  Save,
  MessageCircle,
  Instagram,
  Send,
  Twitter,
  Users,
  DollarSign,
  RefreshCw,
  Palette,
  Type,
  FileText,
  Link,
  CreditCard,
  TrendingUp,
} from "lucide-react";
import { useAdmin } from "../../contexts/AdminContext";
import { useToast } from "../../contexts/ToastContext";

export default function AdminSettings() {
  const { loading, fetchSettings, updateSettings } = useAdmin();
  const { success: showSuccess } = useToast();

  const [saving, setSaving] = useState(false);

  // Site settings (including referral settings)
  const [siteSettings, setSiteSettings] = useState({
    siteName: "",
    siteDetails: "",
    siteLogo: null,
    siteColor1: "#ffffff",
    siteColor2: "#ffffff",
    siteColor3: "#ffffff",
    siteColor4: "#ffffff",
    siteFooterText: "",
    whatsapp: "",
    instagram: "",
    tikTok: "",
    x: "",
    telegram: "",
    PocketFiKey: "",
    PocketFiSecret: "",
    PocketFiID: "",
    KudaStatus: "On",
    PagaStatus: "On",
    PalmpayStatus: "On",
    ReferPoint: "",
    ReferralReward: "",
    ReferralRewardType: "flat",
    PocketChragesType: "flat",
    PocketChrages: "",
    ResellerUpgradeFee: "",
    Tutoriallink: "",
  });

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    const result = await fetchSettings();
    console.log("Site settings result:", result);
    if (result.success) {
      // Handle nested response structure: data.data.settings
      const settings =
        result.data?.data?.settings || result.data?.settings || {};
      console.log("Extracted settings:", settings);
      setSiteSettings((prevSettings) => ({
        ...prevSettings,
        ...settings,
      }));
    }
  };

  const handleSave = async () => {
    setSaving(true);

    // Create FormData for file upload support
    const formData = new FormData();

    // Add all settings to FormData
    Object.keys(siteSettings).forEach((key) => {
      // Skip siteLogo if it's null or if it's the old string value (not a new file)
      if (key === "siteLogo") {
        // Only append if it's a File object (new upload)
        if (siteSettings[key] instanceof File) {
          formData.append(key, siteSettings[key]);
        }
        // Skip if it's null or a string (existing logo path)
      } else if (
        siteSettings[key] !== null &&
        siteSettings[key] !== undefined
      ) {
        formData.append(key, siteSettings[key]);
      }
    });

    const result = await updateSettings(formData);
    if (result.success) {
      showSuccess(result.message || "Settings updated successfully");
      // Reload settings to get the updated logo path
      await loadSettings();
    }
    setSaving(false);
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSiteSettings({ ...siteSettings, siteLogo: file });
    }
  };

  if (loading && !siteSettings.siteName) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <RefreshCw className="w-12 h-12 text-primary-purple animate-spin mx-auto mb-4" />
          <p className="text-gray-600 dark:text-gray-400">
            Loading settings...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-3 sm:p-4 md:p-6">
      <div className="max-w-4xl mx-auto space-y-4 sm:space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
            Admin Settings
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1 text-sm">
            Configure platform settings
          </p>
        </div>

        {/* Content */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-4 sm:p-6 shadow-sm border border-gray-100 dark:border-gray-700">
          {/* Site Settings */}
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                Site Settings
              </h2>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
                Configure your site information, branding, and integrations
              </p>
            </div>

            <div className="space-y-6">
              {/* Basic Information */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                  <Type className="w-5 h-5" />
                  Basic Information
                </h3>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Site Name
                  </label>
                  <input
                    type="text"
                    value={siteSettings.siteName}
                    onChange={(e) =>
                      setSiteSettings({
                        ...siteSettings,
                        siteName: e.target.value,
                      })
                    }
                    placeholder="OTPVerify"
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-purple focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Site Details
                  </label>
                  <textarea
                    value={siteSettings.siteDetails}
                    onChange={(e) =>
                      setSiteSettings({
                        ...siteSettings,
                        siteDetails: e.target.value,
                      })
                    }
                    placeholder="Get foreign virtual numbers built for speed, stability, and high OTP success"
                    rows={3}
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-purple focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Footer Text
                  </label>
                  <textarea
                    value={siteSettings.siteFooterText}
                    onChange={(e) =>
                      setSiteSettings({
                        ...siteSettings,
                        siteFooterText: e.target.value,
                      })
                    }
                    placeholder="Strong, reliable virtual numbers built for OTP success"
                    rows={2}
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-purple focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Site Logo
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-purple focus:outline-none file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-primary-purple file:text-white hover:file:bg-[#7030E0] file:cursor-pointer"
                  />
                  {siteSettings.siteLogo && (
                    <div className="mt-3">
                        <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                          <span className="px-2 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded">
                            New file selected
                          </span>
                          <span>{siteSettings.siteLogo.name}</span>
                        </div>
                      
                      
                    </div>
                  )}
                </div>
              </div>

              {/* Brand Colors */}
              <div className="space-y-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                  <Palette className="w-5 h-5" />
                  Brand Colors
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                  {[1, 2].map((num) => (
                    <div key={num}>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Color {num}
                      </label>
                      <div className="flex gap-2">
                        <input
                          type="color"
                          value={siteSettings[`siteColor${num}`]}
                          onChange={(e) =>
                            setSiteSettings({
                              ...siteSettings,
                              [`siteColor${num}`]: e.target.value,
                            })
                          }
                          className="w-12 h-12 rounded-lg cursor-pointer border border-gray-200 dark:border-gray-600"
                        />
                        <input
                          type="text"
                          value={siteSettings[`siteColor${num}`]}
                          onChange={(e) =>
                            setSiteSettings({
                              ...siteSettings,
                              [`siteColor${num}`]: e.target.value,
                            })
                          }
                          className="flex-1 px-3 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-sm text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-purple focus:outline-none"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Social Links */}
              <div className="space-y-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                  <MessageCircle className="w-5 h-5" />
                  Social & Support Links
                </h3>

                <div className="grid gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      WhatsApp
                    </label>
                    <div className="relative">
                      <MessageCircle className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="url"
                        value={siteSettings.whatsapp}
                        onChange={(e) =>
                          setSiteSettings({
                            ...siteSettings,
                            whatsapp: e.target.value,
                          })
                        }
                        placeholder="https://wa.me/1234567890"
                        className="w-full pl-11 pr-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-purple focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Instagram
                    </label>
                    <div className="relative">
                      <Instagram className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="url"
                        value={siteSettings.instagram}
                        onChange={(e) =>
                          setSiteSettings({
                            ...siteSettings,
                            instagram: e.target.value,
                          })
                        }
                        placeholder="https://instagram.com/yourhandle"
                        className="w-full pl-11 pr-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-purple focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      TikTok
                    </label>
                    <div className="relative">
                      <svg
                        className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                      </svg>
                      <input
                        type="url"
                        value={siteSettings.tikTok}
                        onChange={(e) =>
                          setSiteSettings({
                            ...siteSettings,
                            tikTok: e.target.value,
                          })
                        }
                        placeholder="https://www.tiktok.com/@yourhandle"
                        className="w-full pl-11 pr-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-purple focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      X (Twitter)
                    </label>
                    <div className="relative">
                      <Twitter className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="url"
                        value={siteSettings.x}
                        onChange={(e) =>
                          setSiteSettings({
                            ...siteSettings,
                            x: e.target.value,
                          })
                        }
                        placeholder="https://x.com/yourhandle"
                        className="w-full pl-11 pr-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-purple focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Telegram
                    </label>
                    <div className="relative">
                      <Send className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="url"
                        value={siteSettings.telegram}
                        onChange={(e) =>
                          setSiteSettings({
                            ...siteSettings,
                            telegram: e.target.value,
                          })
                        }
                        placeholder="https://t.me/yourhandle"
                        className="w-full pl-11 pr-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-purple focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Payment Gateway Settings */}
              <div className="space-y-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                  <FileText className="w-5 h-5" />
                  Payment Gateway Settings
                </h3>

                <div className="grid gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      PocketFi Key
                    </label>
                    <input
                      type="text"
                      value={siteSettings.PocketFiKey}
                      onChange={(e) =>
                        setSiteSettings({
                          ...siteSettings,
                          PocketFiKey: e.target.value,
                        })
                      }
                      placeholder="Enter PocketFi Key"
                      className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-purple focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      PocketFi Secret
                    </label>
                    <input
                      type="password"
                      value={siteSettings.PocketFiSecret}
                      onChange={(e) =>
                        setSiteSettings({
                          ...siteSettings,
                          PocketFiSecret: e.target.value,
                        })
                      }
                      placeholder="Enter PocketFi Secret"
                      className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-purple focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      PocketFi ID
                    </label>
                    <input
                      type="text"
                      value={siteSettings.PocketFiID}
                      onChange={(e) =>
                        setSiteSettings({
                          ...siteSettings,
                          PocketFiID: e.target.value,
                        })
                      }
                      placeholder="Enter PocketFi ID"
                      className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-purple focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mt-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Kuda Status
                    </label>
                    <select
                      value={siteSettings.KudaStatus}
                      onChange={(e) =>
                        setSiteSettings({
                          ...siteSettings,
                          KudaStatus: e.target.value,
                        })
                      }
                      className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-purple focus:outline-none"
                    >
                      <option value="On">On</option>
                      <option value="Off">Off</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Paga Status
                    </label>
                    <select
                      value={siteSettings.PagaStatus}
                      onChange={(e) =>
                        setSiteSettings({
                          ...siteSettings,
                          PagaStatus: e.target.value,
                        })
                      }
                      className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-purple focus:outline-none"
                    >
                      <option value="On">On</option>
                      <option value="Off">Off</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Palmpay Status
                    </label>
                    <select
                      value={siteSettings.PalmpayStatus}
                      onChange={(e) =>
                        setSiteSettings({
                          ...siteSettings,
                          PalmpayStatus: e.target.value,
                        })
                      }
                      className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-purple focus:outline-none"
                    >
                      <option value="On">On</option>
                      <option value="Off">Off</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6 pt-4 border-t border-gray-100 dark:border-gray-700/50">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      PocketFi Charges Type
                    </label>
                    <select
                      value={siteSettings.PocketChragesType}
                      onChange={(e) =>
                        setSiteSettings({
                          ...siteSettings,
                          PocketChragesType: e.target.value,
                        })
                      }
                      className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-purple focus:outline-none"
                    >
                      <option value="flat">Flat (₦)</option>
                      <option value="percentage">Percentage (%)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      PocketFi Charges Value
                    </label>
                    <div className="relative">
                      <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="number"
                        value={siteSettings.PocketChrages}
                        onChange={(e) =>
                          setSiteSettings({
                            ...siteSettings,
                            PocketChrages: e.target.value,
                          })
                        }
                        placeholder="50"
                        className="w-full pl-11 pr-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-purple focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Referral Settings */}
              <div className="space-y-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  Referral Settings
                </h3>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Referral Reward Type
                  </label>
                  <select
                    value={siteSettings.ReferralRewardType}
                    onChange={(e) =>
                      setSiteSettings({
                        ...siteSettings,
                        ReferralRewardType: e.target.value,
                      })
                    }
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-purple focus:outline-none"
                  >
                    <option value="flat">Flat (₦)</option>
                    <option value="percentage">Percentage (%)</option>
                  </select>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                    Choose whether the reward is a percentage or Flat amount
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Referral Reward Value
                  </label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="number"
                      value={siteSettings.ReferralReward}
                      onChange={(e) =>
                        setSiteSettings({
                          ...siteSettings,
                          ReferralReward: e.target.value,
                        })
                      }
                      placeholder={
                        siteSettings.ReferralRewardType === "percentage"
                          ? "10"
                          : "1000"
                      }
                      className="w-full pl-11 pr-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-purple focus:outline-none"
                    />
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                    {siteSettings.ReferralRewardType === "percentage"
                      ? "Percentage of the referred user's first wallet funding"
                      : "Fixed amount in Naira for each successful referral (e.g., 1000)"}
                  </p>
                </div>
              </div>

              {/* Reseller Settings */}
              <div className="space-y-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                  <TrendingUp className="w-5 h-5" />
                  Reseller Settings
                </h3>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Reseller Upgrade Fee (₦)
                  </label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="number"
                      value={siteSettings.ResellerUpgradeFee}
                      onChange={(e) =>
                        setSiteSettings({
                          ...siteSettings,
                          ResellerUpgradeFee: e.target.value,
                        })
                      }
                      placeholder="5000"
                      className="w-full pl-11 pr-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-purple focus:outline-none"
                    />
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                    Amount users pay to upgrade their account to reseller status
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Save Button */}
          <div className="pt-6 border-t border-gray-200 dark:border-gray-700">
            <button
              onClick={handleSave}
              disabled={saving || loading}
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-primary-purple hover:bg-[#7030E0] text-white px-6 py-3 rounded-xl font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {saving ? (
                <>
                  <RefreshCw className="w-5 h-5 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="w-5 h-5" />
                  Save Settings
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
