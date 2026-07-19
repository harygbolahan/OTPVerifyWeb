import { useState, useEffect, useRef } from "react";
import {
  MessageSquare,
  Send,
  User,
  Bot,
  Shield,
  X,
  Check,
  Search,
  RefreshCw,
  Tag,
  UserCheck,
  UserX,
  Star,
  AlertTriangle,
  ChevronRight,
} from "lucide-react";
import { useAdmin } from "../../contexts/AdminContext";
import { useToast } from "../../contexts/ToastContext";
import { formatDate } from "../../lib/utils";

const POLL_INTERVAL = 5000; // ms

function RiskBadge({ tag }) {
  if (!tag || tag === "Low Risk") return null;
  const isHigh = tag.includes("High");
  return (
    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
      isHigh ? "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400" : "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400"
    }`}>{tag}</span>
  );
}

function MessageBubble({ msg }) {
  const isUser  = msg.sender === "user";
  const isAdmin = msg.sender === "admin";
  return (
    <div className={`flex ${isUser ? "justify-start" : "justify-end"} mb-3`}>
      <div className={`max-w-[75%] rounded-2xl px-4 py-2.5 text-sm ${
        isUser
          ? "bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white"
          : isAdmin
          ? "bg-blue-600 text-white"
          : "bg-purple-600 text-white"
      }`}>
        {!isUser && <p className="text-[10px] font-semibold mb-0.5 opacity-70">{isAdmin ? "Support Agent" : "Bot"}</p>}
        <p className="leading-relaxed">{msg.message}</p>
        <p className={`text-[10px] mt-1 opacity-60 ${isUser ? "text-right" : ""}`}>
          {msg.created_at ? new Date(msg.created_at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : ""}
        </p>
      </div>
    </div>
  );
}

export default function TelegramLiveSupport() {
  const {
    fetchTelegramSessions,
    fetchTelegramSession,
    replyTelegramSession,
    toggleTelegramAgent,
    claimTelegramSession,
    releaseTelegramSession,
    closeTelegramSession,
    toggleTelegramBlock,
  } = useAdmin();
  const toast = useToast();

  const [sessions, setSessions]             = useState([]);
  const [selected, setSelected]             = useState(null); // { session, history, stats }
  const [search, setSearch]                 = useState("");
  const [reply, setReply]                   = useState("");
  const [sending, setSending]               = useState(false);
  const [loadingSession, setLoadingSession] = useState(false);
  const [tag, setTag]                       = useState("");
  const [showTagInput, setShowTagInput]     = useState(false);
  const messagesEndRef                      = useRef(null);
  const pollRef                             = useRef(null);

  // ── Load sessions + poll ─────────────────────────────────────────────────

  const loadSessions = async () => {
    const res = await fetchTelegramSessions(search);
    if (res.success) setSessions(Array.isArray(res.data) ? res.data : []);
  };

  useEffect(() => {
    loadSessions();
    pollRef.current = setInterval(loadSessions, POLL_INTERVAL);
    return () => clearInterval(pollRef.current);
  }, [search]);

  // Re-poll selected session history
  useEffect(() => {
    if (!selected) return;
    const interval = setInterval(async () => {
      const res = await fetchTelegramSession(selected.session.telegram_chat_id);
      if (res.success) {
        setSelected((prev) => ({ ...prev, history: res.data.history, session: res.data.session }));
      }
    }, POLL_INTERVAL);
    return () => clearInterval(interval);
  }, [selected?.session?.telegram_chat_id]);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [selected?.history]);

  // ── Select a session ─────────────────────────────────────────────────────

  const selectSession = async (chatId) => {
    setLoadingSession(true);
    const res = await fetchTelegramSession(chatId);
    setLoadingSession(false);
    if (res.success) {
      setSelected(res.data);
      setReply("");
    }
  };

  // ── Actions ──────────────────────────────────────────────────────────────

  const handleReply = async () => {
    if (!reply.trim() || !selected) return;
    setSending(true);
    const res = await replyTelegramSession(selected.session.telegram_chat_id, reply);
    setSending(false);
    if (res.success) {
      setReply("");
      const updated = await fetchTelegramSession(selected.session.telegram_chat_id);
      if (updated.success) setSelected(updated.data);
    } else {
      toast.error(res.error || "Failed to send reply.");
    }
  };

  const action = (fn, successMsg) => async () => {
    if (!selected) return;
    const res = await fn(selected.session.telegram_chat_id);
    if (res?.success ?? true) {
      toast.success(successMsg);
      const updated = await fetchTelegramSession(selected.session.telegram_chat_id);
      if (updated.success) setSelected(updated.data);
      loadSessions();
    }
  };

  const handleClose = async () => {
    if (!selected) return;
    const res = await closeTelegramSession(selected.session.telegram_chat_id, tag);
    if (res.success) {
      toast.success("Session closed. Rating prompt sent.");
      setShowTagInput(false);
      setTag("");
      setSelected(null);
      loadSessions();
    }
  };

  // ─────────────────────────────────────────────────────────────────────────

  return (
    <div className="flex h-[calc(100vh-80px)] gap-4 px-4 py-4 overflow-hidden">

      {/* ── Sessions Panel ── */}
      <div className="w-80 shrink-0 flex flex-col bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 overflow-hidden shadow-sm">
        <div className="p-4 border-b border-gray-100 dark:border-gray-700">
          <div className="flex items-center gap-2 mb-3">
            <MessageSquare className="w-5 h-5 text-purple-600" />
            <h2 className="font-bold text-gray-900 dark:text-white text-sm">Live Support</h2>
            <span className="ml-auto text-xs bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 px-2 py-0.5 rounded-full font-medium">
              {sessions.length}
            </span>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search user..."
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto divide-y divide-gray-50 dark:divide-gray-700">
          {sessions.map((s) => (
            <button
              key={s.id}
              onClick={() => selectSession(s.telegram_chat_id)}
              className={`w-full p-4 text-left hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors ${
                selected?.session?.telegram_chat_id === s.telegram_chat_id ? "bg-purple-50 dark:bg-purple-900/20 border-l-2 border-purple-600" : ""
              }`}
            >
              <div className="flex items-center gap-2 mb-1">
                <div className={`w-2 h-2 rounded-full shrink-0 ${s.is_agent_active ? "bg-green-500" : "bg-gray-400"}`} />
                <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">{s.user?.full_name || "Unknown"}</p>
                {s.is_blocked ? <span className="text-[10px] bg-red-100 text-red-600 px-1.5 py-0.5 rounded-full">Blocked</span> : null}
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{s.last_message || "No messages yet"}</p>
              <p className="text-[10px] text-gray-400 dark:text-gray-500 mt-0.5">{s.last_message_at ? formatDate(s.last_message_at, true) : ""}</p>
            </button>
          ))}
          {sessions.length === 0 && (
            <p className="text-sm text-gray-500 text-center py-8">No sessions found.</p>
          )}
        </div>
      </div>

      {/* ── Chat Panel ── */}
      {selected ? (
        <div className="flex-1 flex flex-col min-w-0 gap-3">
          {/* Header */}
          <div className="flex items-center gap-3 px-4 py-3 bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <p className="font-bold text-gray-900 dark:text-white text-sm">{selected.session.user?.full_name}</p>
                <RiskBadge tag={selected.stats?.risk_tag} />
                {selected.session.is_agent_active ? (
                  <span className="text-[10px] bg-green-100 text-green-700 px-2 py-0.5 rounded-full">Agent Active</span>
                ) : null}
              </div>
              <p className="text-xs text-gray-500">{selected.session.user?.email} · ID: {selected.session.telegram_chat_id}</p>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-2 shrink-0">
              <button title="Toggle Agent Mode" onClick={action(toggleTelegramAgent, "Agent mode toggled.")} className="p-2 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-green-600">
                <UserCheck className="w-4 h-4" />
              </button>
              <button title="Claim Session" onClick={action(claimTelegramSession, "Session claimed.")} className="p-2 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-blue-600">
                <Shield className="w-4 h-4" />
              </button>
              <button title="Release Session" onClick={action(releaseTelegramSession, "Session released.")} className="p-2 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-yellow-600">
                <ChevronRight className="w-4 h-4 rotate-180" />
              </button>
              <button title="Block / Unblock" onClick={action(toggleTelegramBlock, "Block status toggled.")} className="p-2 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-red-500">
                <UserX className="w-4 h-4" />
              </button>
              <button title="Close Session" onClick={() => setShowTagInput(true)} className="p-2 rounded-xl hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors text-red-600">
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Close + tag modal */}
          {showTagInput && (
            <div className="bg-yellow-50 dark:bg-yellow-900/20 rounded-2xl border border-yellow-200 dark:border-yellow-700 p-4 flex items-center gap-3">
              <Tag className="w-4 h-4 text-yellow-600 shrink-0" />
              <input
                value={tag}
                onChange={(e) => setTag(e.target.value)}
                placeholder="Optional conversation tag..."
                className="flex-1 text-sm bg-transparent border-none outline-none text-gray-900 dark:text-white"
              />
              <button onClick={handleClose} className="px-3 py-1.5 bg-red-600 text-white rounded-xl text-xs font-semibold hover:bg-red-700">Close Session</button>
              <button onClick={() => setShowTagInput(false)} className="px-3 py-1.5 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-xl text-xs font-semibold">Cancel</button>
            </div>
          )}

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-1 py-2 space-y-1 min-h-0 bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-4">
            {(selected.history || []).map((msg, i) => (
              <MessageBubble key={i} msg={msg} />
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Reply Input */}
          <div className="flex items-end gap-2 bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-3">
            <textarea
              value={reply}
              onChange={(e) => setReply(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); handleReply(); } }}
              rows={2}
              placeholder="Type a reply... (Enter to send, Shift+Enter for new line)"
              className="flex-1 bg-gray-50 dark:bg-gray-700 rounded-xl px-3 py-2 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
            <button
              onClick={handleReply}
              disabled={sending || !reply.trim()}
              className="p-3 bg-purple-600 hover:bg-purple-700 text-white rounded-xl transition-colors disabled:opacity-60 shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        /* No session selected */
        <div className="flex-1 flex items-center justify-center bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700">
          <div className="text-center">
            <MessageSquare className="w-16 h-16 text-gray-200 dark:text-gray-700 mx-auto mb-4" />
            <p className="text-gray-500 dark:text-gray-400 font-medium">Select a conversation to start</p>
          </div>
        </div>
      )}

      {/* ── User Stats Panel ── */}
      {selected?.stats && (
        <div className="w-64 shrink-0 flex flex-col gap-3 overflow-y-auto">
          <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-4 shadow-sm">
            <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-3">User Stats</p>
            <div className="space-y-2">
              {[
                ["Balance", `₦${Number(selected.stats.wallet_balance).toLocaleString("en-NG", { minimumFractionDigits: 2 })}`],
                ["Total Orders", selected.stats.total_orders],
                ["Completed", selected.stats.completed_orders],
                ["Cancelled", selected.stats.canceled_orders],
                ["Success Rate", `${selected.stats.success_rate}%`],
                ["Total Refunds", selected.stats.total_refunds],
                ["Bot Interactions", selected.stats.bot_interactions],
                ["Avg Rating", selected.stats.avg_support_rating ? `${selected.stats.avg_support_rating} ⭐` : "N/A"],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between text-xs">
                  <span className="text-gray-500 dark:text-gray-400">{k}</span>
                  <span className="font-semibold text-gray-900 dark:text-white">{v}</span>
                </div>
              ))}
            </div>
            <div className="mt-3">
              <RiskBadge tag={selected.stats.risk_tag} />
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-4 shadow-sm">
            <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">Session</p>
            <div className="space-y-1 text-xs">
              <div className="flex justify-between">
                <span className="text-gray-500">State</span>
                <span className="font-medium text-gray-900 dark:text-white capitalize">{selected.session.session_state}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Language</span>
                <span className="font-medium text-gray-900 dark:text-white uppercase">{selected.session.language_code}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Linked</span>
                <span className="font-medium text-gray-900 dark:text-white">{selected.stats.linked_at ? formatDate(selected.stats.linked_at) : "—"}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
