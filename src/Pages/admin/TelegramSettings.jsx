import { useState, useEffect } from "react";
import {
  Bot,
  Save,
  RefreshCw,
  Link2,
  CheckCircle,
  XCircle,
  Plus,
  Trash2,
  Send,
  Calendar,
  Users,
  Zap,
  Clock,
  Globe,
  AlertTriangle,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { useAdmin } from "../../contexts/AdminContext";
import { useToast } from "../../contexts/ToastContext";
import { formatDate } from "../../lib/utils";

const SECTION = {
  BOT: "bot",
  AI: "ai",
  HOURS: "hours",
  TRIGGERS: "triggers",
  BROADCAST: "broadcast",
};

export default function TelegramSettings() {
  const {
    fetchTelegramSettings,
    saveTelegramSettings,
    registerTelegramWebhook,
    fetchTelegramTriggers,
    addTelegramTrigger,
    deleteTelegramTrigger,
    sendTelegramBroadcast,
    scheduleTelegramBroadcast,
    fetchScheduledBroadcasts,
  } = useAdmin();
  const toast = useToast();

  const [openSection, setOpenSection] = useState(SECTION.BOT);
  const [saving, setSaving] = useState(false);
  const [registering, setRegistering] = useState(false);
  const [webhookUrl, setWebhookUrl] = useState("");

  const [settings, setSettings] = useState({
    telegram_bot_token: "",
    telegram_bot_username: "",
    telegram_bot_webhook_secret: "",
    telegram_bot_status: "active",
    telegram_staff_group_chat_id: "",
    telegram_groq_api_key: "",
    telegram_gemini_api_key: "",
    telegram_ai_system_prompt: "",
    telegram_bot_agent_timeout_minutes: "15",
    telegram_working_hours_enabled: "0",
    telegram_working_hours_timezone: "Africa/Lagos",
    telegram_working_hours_start: "09:00",
    telegram_working_hours_end: "18:00",
    telegram_working_hours_offline_msg: "",
    telegram_support_dm_link: "",
    telegram_support_agent_chat_id: "",
  });

  const [triggers, setTriggers] = useState([]);
  const [newTrigger, setNewTrigger] = useState({ keyword: "", response_text: "" });
  const [addingTrigger, setAddingTrigger] = useState(false);

  const [broadcast, setBroadcast] = useState({
    message: "",
    image_url: "",
    target_segment: "all",
    target_value: "",
    is_priority: false,
    scheduled_at: "",
    schedule: false,
  });
  const [broadcasting, setBroadcasting] = useState(false);
  const [scheduledBroadcasts, setScheduledBroadcasts] = useState([]);

  useEffect(() => {
    loadAll();
  }, []);

  const loadAll = async () => {
    const [settingsRes, triggersRes, scheduledRes] = await Promise.all([
      fetchTelegramSettings(),
      fetchTelegramTriggers(),
      fetchScheduledBroadcasts(),
    ]);

    if (settingsRes.success) {
      setSettings((prev) => ({ ...prev, ...(settingsRes.data?.settings || {}) }));
      setWebhookUrl(settingsRes.data?.webhook_url || "");
    }
    if (triggersRes.success) setTriggers(Array.isArray(triggersRes.data) ? triggersRes.data : []);
    if (scheduledRes.success) setScheduledBroadcasts(Array.isArray(scheduledRes.data) ? scheduledRes.data : []);
  };

  const handleSave = async () => {
    setSaving(true);
    const res = await saveTelegramSettings(settings);
    setSaving(false);
    if (res.success) {
      toast.success("Settings saved successfully!");
    } else {
      toast.error(res.error || "Failed to save settings.");
    }
  };

  const handleRegisterWebhook = async () => {
    setRegistering(true);
    const res = await registerTelegramWebhook();
    setRegistering(false);
    if (res.success) {
      toast.success("Webhook registered with Telegram!");
    } else {
      toast.error(res.error || "Failed to register webhook.");
    }
  };

  const handleAddTrigger = async () => {
    if (!newTrigger.keyword || !newTrigger.response_text) return;
    setAddingTrigger(true);
    const res = await addTelegramTrigger(newTrigger);
    setAddingTrigger(false);
    if (res.success) {
      toast.success("Trigger added!");
      setNewTrigger({ keyword: "", response_text: "" });
      loadAll();
    } else {
      toast.error(res.error || "Failed to add trigger.");
    }
  };

  const handleDeleteTrigger = async (id) => {
    const res = await deleteTelegramTrigger(id);
    if (res.success) {
      toast.success("Trigger deleted.");
      setTriggers((prev) => prev.filter((t) => t.id !== id));
    }
  };

  const handleBroadcast = async () => {
    if (!broadcast.message) return;
    setBroadcasting(true);
    const payload = {
      message: broadcast.message,
      image_url: broadcast.image_url || undefined,
      target_segment: broadcast.target_segment,
      target_value: broadcast.target_value || undefined,
      is_priority: broadcast.is_priority,
    };

    const res = broadcast.schedule
      ? await scheduleTelegramBroadcast({ ...payload, scheduled_at: broadcast.scheduled_at })
      : await sendTelegramBroadcast(payload);

    setBroadcasting(false);
    if (res.success) {
      toast.success(broadcast.schedule ? "Broadcast scheduled!" : `Broadcast sent to ${res.data?.sent_count ?? "?"} users!`);
      setBroadcast({ message: "", image_url: "", target_segment: "all", target_value: "", is_priority: false, scheduled_at: "", schedule: false });
      if (broadcast.schedule) loadAll();
    } else {
      toast.error(res.error || "Broadcast failed.");
    }
  };

  const toggle = (s) => setOpenSection((prev) => (prev === s ? null : s));
  const set = (k) => (v) => setSettings((prev) => ({ ...prev, [k]: v }));

  const SectionHeader = ({ id, icon: Icon, title }) => (
    <button
      onClick={() => toggle(id)}
      className="w-full flex items-center justify-between p-4 bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-md transition-all"
    >
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-purple-50 dark:bg-purple-900/20 flex items-center justify-center text-purple-600 dark:text-purple-400">
          <Icon className="w-5 h-5" />
        </div>
        <span className="font-semibold text-gray-900 dark:text-white">{title}</span>
      </div>
      {openSection === id ? <ChevronUp className="w-4 h-4 text-gray-500" /> : <ChevronDown className="w-4 h-4 text-gray-500" />}
    </button>
  );

  const InputField = ({ label, value, onChange, type = "text", placeholder = "", hint }) => (
    <div>
      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full px-3 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
      />
      {hint && <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{hint}</p>}
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center">
            <Bot className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900 dark:text-white">Telegram Bot Settings</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">Configure your support bot</p>
          </div>
        </div>
        <button
          onClick={handleSave}
          disabled={saving}
          className="flex items-center gap-2 px-5 py-2.5 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-sm font-semibold transition-colors disabled:opacity-60"
        >
          <Save className="w-4 h-4" />
          {saving ? "Saving..." : "Save Settings"}
        </button>
      </div>

      {/* ── Bot Configuration ── */}
      <SectionHeader id={SECTION.BOT} icon={Bot} title="Bot Configuration" />
      {openSection === SECTION.BOT && (
        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-5 space-y-4">
          <InputField label="Bot Token" value={settings.telegram_bot_token} onChange={set("telegram_bot_token")} placeholder="1234567890:ABC..." hint="Get this from @BotFather on Telegram" />
          <InputField label="Bot Username" value={settings.telegram_bot_username} onChange={set("telegram_bot_username")} placeholder="@YourBotUsername" />
          <InputField label="Webhook Secret" value={settings.telegram_bot_webhook_secret} onChange={set("telegram_bot_webhook_secret")} placeholder="random_secret_string" />

          {/* Webhook URL display */}
          {webhookUrl && (
            <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-3">
              <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Webhook URL</p>
              <p className="text-xs text-gray-900 dark:text-white font-mono break-all">{webhookUrl}</p>
              <button
                onClick={handleRegisterWebhook}
                disabled={registering}
                className="mt-3 flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold transition-colors"
              >
                <Link2 className="w-3 h-3" />
                {registering ? "Registering..." : "Register with Telegram"}
              </button>
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Bot Status</label>
            <select
              value={settings.telegram_bot_status}
              onChange={(e) => set("telegram_bot_status")(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option value="active">🟢 Active</option>
              <option value="maintenance">🔧 Maintenance</option>
              <option value="live_agent_only">👤 Live Agent Only</option>
              <option value="disabled">🔴 Disabled</option>
            </select>
          </div>

          <InputField label="Staff Group Chat ID" value={settings.telegram_staff_group_chat_id} onChange={set("telegram_staff_group_chat_id")} placeholder="-1001234567890" hint="Negative number — your Telegram staff group" />
          <InputField label="Support DM Link" value={settings.telegram_support_dm_link} onChange={set("telegram_support_dm_link")} placeholder="https://t.me/YourSupportHandle" />
          <InputField label="Agent's Personal Chat ID" value={settings.telegram_support_agent_chat_id} onChange={set("telegram_support_agent_chat_id")} placeholder="123456789" hint="Receives summary DMs when users request live support" />
          <InputField label="Agent Timeout (minutes)" value={settings.telegram_bot_agent_timeout_minutes} onChange={set("telegram_bot_agent_timeout_minutes")} type="number" placeholder="15" />
        </div>
      )}

      {/* ── AI Settings ── */}
      <SectionHeader id={SECTION.AI} icon={Zap} title="AI Support (Groq + Gemini)" />
      {openSection === SECTION.AI && (
        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-5 space-y-4">
          <InputField label="Groq API Key" value={settings.telegram_groq_api_key} onChange={set("telegram_groq_api_key")} placeholder="gsk_..." hint="Primary AI provider — fastest responses" />
          <InputField label="Gemini API Key" value={settings.telegram_gemini_api_key} onChange={set("telegram_gemini_api_key")} placeholder="AIza..." hint="Fallback AI provider when Groq fails" />
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">System Prompt</label>
            <textarea
              value={settings.telegram_ai_system_prompt}
              onChange={(e) => set("telegram_ai_system_prompt")(e.target.value)}
              rows={5}
              placeholder="You are the OTPVerify support bot. Keep replies brief and polite..."
              className="w-full px-3 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
            />
          </div>
        </div>
      )}

      {/* ── Working Hours ── */}
      <SectionHeader id={SECTION.HOURS} icon={Clock} title="Working Hours" />
      {openSection === SECTION.HOURS && (
        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-5 space-y-4">
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              id="hours-enabled"
              checked={settings.telegram_working_hours_enabled === "1"}
              onChange={(e) => set("telegram_working_hours_enabled")(e.target.checked ? "1" : "0")}
              className="w-4 h-4 text-purple-600"
            />
            <label htmlFor="hours-enabled" className="text-sm font-medium text-gray-700 dark:text-gray-300">Enable working hours enforcement</label>
          </div>
          <InputField label="Timezone" value={settings.telegram_working_hours_timezone} onChange={set("telegram_working_hours_timezone")} placeholder="Africa/Lagos" />
          <div className="grid grid-cols-2 gap-4">
            <InputField label="Start Time" value={settings.telegram_working_hours_start} onChange={set("telegram_working_hours_start")} type="time" />
            <InputField label="End Time" value={settings.telegram_working_hours_end} onChange={set("telegram_working_hours_end")} type="time" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Offline Message</label>
            <textarea
              value={settings.telegram_working_hours_offline_msg}
              onChange={(e) => set("telegram_working_hours_offline_msg")(e.target.value)}
              rows={3}
              placeholder="We're currently offline. Our working hours are {start} – {end} ({tz})."
              className="w-full px-3 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
            />
            <p className="text-xs text-gray-500 mt-1">Use {"{start}"}, {"{end}"}, {"{tz}"} as placeholders</p>
          </div>
        </div>
      )}

      {/* ── Keyword Triggers ── */}
      <SectionHeader id={SECTION.TRIGGERS} icon={Globe} title="Keyword Triggers" />
      {openSection === SECTION.TRIGGERS && (
        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-5 space-y-4">
          {/* Add new trigger */}
          <div className="flex gap-2">
            <input
              value={newTrigger.keyword}
              onChange={(e) => setNewTrigger((p) => ({ ...p, keyword: e.target.value }))}
              placeholder="Keyword (e.g. refund)"
              className="flex-1 px-3 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
            <button
              onClick={handleAddTrigger}
              disabled={addingTrigger}
              className="flex items-center gap-1 px-4 py-2 bg-purple-600 text-white rounded-xl text-sm font-semibold hover:bg-purple-700 transition-colors disabled:opacity-60"
            >
              <Plus className="w-4 h-4" />
              Add
            </button>
          </div>
          <textarea
            value={newTrigger.response_text}
            onChange={(e) => setNewTrigger((p) => ({ ...p, response_text: e.target.value }))}
            rows={2}
            placeholder="Response text for this keyword..."
            className="w-full px-3 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
          />

          {/* Triggers list */}
          <div className="space-y-2 max-h-72 overflow-y-auto">
            {triggers.length === 0 ? (
              <p className="text-sm text-gray-500 dark:text-gray-400 text-center py-4">No triggers yet. Add one above.</p>
            ) : (
              triggers.map((t) => (
                <div key={t.id} className="flex items-start gap-3 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-purple-600 dark:text-purple-400">/{t.keyword}</p>
                    <p className="text-xs text-gray-600 dark:text-gray-300 mt-0.5 line-clamp-2">{t.response_text}</p>
                  </div>
                  <button onClick={() => handleDeleteTrigger(t.id)} className="p-1.5 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* ── Broadcast ── */}
      <SectionHeader id={SECTION.BROADCAST} icon={Send} title="Broadcast Messages" />
      {openSection === SECTION.BROADCAST && (
        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-5 space-y-4">
          <textarea
            value={broadcast.message}
            onChange={(e) => setBroadcast((p) => ({ ...p, message: e.target.value }))}
            rows={4}
            placeholder="Type your broadcast message here..."
            className="w-full px-3 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
          />

          <input
            value={broadcast.image_url}
            onChange={(e) => setBroadcast((p) => ({ ...p, image_url: e.target.value }))}
            placeholder="Image URL (optional)"
            className="w-full px-3 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
          />

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Target Segment</label>
              <select
                value={broadcast.target_segment}
                onChange={(e) => setBroadcast((p) => ({ ...p, target_segment: e.target.value }))}
                className="w-full px-3 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                <option value="all">All Users</option>
                <option value="balance_above">Balance Above</option>
                <option value="balance_below">Balance Below</option>
                <option value="ordered_last_30">Ordered Last 30 Days</option>
                <option value="live_support">Live Support Active</option>
              </select>
            </div>
            {["balance_above", "balance_below"].includes(broadcast.target_segment) && (
              <div>
                <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Amount (₦)</label>
                <input
                  type="number"
                  value={broadcast.target_value}
                  onChange={(e) => setBroadcast((p) => ({ ...p, target_value: e.target.value }))}
                  placeholder="e.g. 1000"
                  className="w-full px-3 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
            )}
          </div>

          <div className="flex items-center gap-6">
            <label className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300 cursor-pointer">
              <input type="checkbox" checked={broadcast.is_priority} onChange={(e) => setBroadcast((p) => ({ ...p, is_priority: e.target.checked }))} className="w-4 h-4" />
              ⚠️ Priority Alert
            </label>
            <label className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300 cursor-pointer">
              <input type="checkbox" checked={broadcast.schedule} onChange={(e) => setBroadcast((p) => ({ ...p, schedule: e.target.checked }))} className="w-4 h-4" />
              📅 Schedule
            </label>
          </div>

          {broadcast.schedule && (
            <input
              type="datetime-local"
              value={broadcast.scheduled_at}
              onChange={(e) => setBroadcast((p) => ({ ...p, scheduled_at: e.target.value }))}
              className="w-full px-3 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          )}

          <button
            onClick={handleBroadcast}
            disabled={broadcasting || !broadcast.message}
            className="w-full flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl font-semibold text-sm hover:opacity-90 transition-opacity disabled:opacity-60"
          >
            {broadcast.schedule ? <Calendar className="w-4 h-4" /> : <Send className="w-4 h-4" />}
            {broadcasting ? "Sending..." : broadcast.schedule ? "Schedule Broadcast" : "Send Broadcast"}
          </button>

          {/* Scheduled list */}
          {scheduledBroadcasts.length > 0 && (
            <div className="mt-2 space-y-2">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Scheduled</p>
              {scheduledBroadcasts.map((b) => (
                <div key={b.id} className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-900 dark:text-white line-clamp-1">{b.message}</p>
                    <p className="text-xs text-gray-500">{formatDate(b.scheduled_at, true)} · {b.target_segment} · {b.status}</p>
                  </div>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                    b.status === "sent" ? "bg-green-100 text-green-700" :
                    b.status === "failed" ? "bg-red-100 text-red-700" :
                    "bg-yellow-100 text-yellow-700"
                  }`}>{b.status}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
