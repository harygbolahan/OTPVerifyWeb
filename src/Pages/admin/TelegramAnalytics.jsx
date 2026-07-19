import { useState, useEffect } from "react";
import {
  Bot,
  Users,
  MessageSquare,
  Star,
  TrendingUp,
  ShieldX,
  BarChart2,
  RefreshCw,
} from "lucide-react";
import { useAdmin } from "../../contexts/AdminContext";

function StatCard({ icon: Icon, label, value, color = "purple", sub }) {
  const colorMap = {
    purple: "from-purple-500 to-purple-700",
    blue: "from-blue-500 to-blue-700",
    green: "from-green-500 to-emerald-700",
    red: "from-red-500 to-red-700",
    yellow: "from-yellow-400 to-orange-500",
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-5 shadow-sm">
      <div className="flex items-center gap-3 mb-3">
        <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${colorMap[color]} flex items-center justify-center`}>
          <Icon className="w-5 h-5 text-white" />
        </div>
        <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">{label}</p>
      </div>
      <p className="text-3xl font-bold text-gray-900 dark:text-white">{value ?? "—"}</p>
      {sub && <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">{sub}</p>}
    </div>
  );
}

function MessageChart({ data }) {
  if (!data || data.length === 0) {
    return (
      <div className="flex items-center justify-center h-32 text-gray-400 text-sm">
        No message data yet.
      </div>
    );
  }

  const max = Math.max(...data.map((d) => d.count), 1);

  return (
    <div className="flex items-end gap-1 h-32">
      {data.map((d) => {
        const height = Math.max(8, Math.round((d.count / max) * 100));
        return (
          <div key={d.date} className="flex-1 flex flex-col items-center gap-1 group relative" title={`${d.date}: ${d.count} messages`}>
            <div
              className="w-full rounded-t-sm bg-purple-400 dark:bg-purple-500 hover:bg-purple-600 dark:hover:bg-purple-400 transition-colors"
              style={{ height: `${height}%` }}
            />
            {/* Tooltip */}
            <div className="absolute bottom-full mb-1 left-1/2 -translate-x-1/2 hidden group-hover:block bg-gray-900 text-white text-[10px] px-2 py-1 rounded-lg whitespace-nowrap z-10">
              {d.date}<br />{d.count} msg
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function TelegramAnalytics() {
  const { fetchTelegramAnalytics } = useAdmin();

  const [data, setData]       = useState(null);
  const [loading, setLoading] = useState(false);

  const load = async () => {
    setLoading(true);
    const res = await fetchTelegramAnalytics();
    setLoading(false);
    if (res.success) setData(res.data);
  };

  useEffect(() => { load(); }, []);

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center">
            <BarChart2 className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900 dark:text-white">Telegram Analytics</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">Last 30 days</p>
          </div>
        </div>
        <button
          onClick={load}
          disabled={loading}
          className="flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-xl text-sm font-medium text-gray-700 dark:text-gray-300 transition-colors"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
          Refresh
        </button>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        <StatCard icon={Users}        label="Total Linked Users" value={data?.total_linked}  color="purple" />
        <StatCard icon={MessageSquare} label="Active Live Agents"  value={data?.live_agents}   color="green"  />
        <StatCard icon={ShieldX}      label="Blocked Users"       value={data?.blocked_users} color="red"    />
        <StatCard
          icon={Star}
          label="Avg Support Rating"
          value={data?.avg_rating ? `${data.avg_rating} ⭐` : "—"}
          color="yellow"
          sub={data?.total_ratings ? `${data.total_ratings} ratings` : ""}
        />
        <StatCard icon={TrendingUp} label="Messages (30 days)" value={data?.daily_messages?.reduce((a, b) => a + b.count, 0) ?? "—"} color="blue" />
      </div>

      {/* Message Volume Chart */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <BarChart2 className="w-5 h-5 text-purple-600" />
          <h2 className="font-semibold text-gray-900 dark:text-white">Message Volume (Last 30 Days)</h2>
        </div>

        {loading ? (
          <div className="flex items-center justify-center h-32">
            <RefreshCw className="w-6 h-6 text-purple-500 animate-spin" />
          </div>
        ) : (
          <MessageChart data={data?.daily_messages} />
        )}

        {/* X-axis labels */}
        {data?.daily_messages?.length > 0 && (
          <div className="flex items-center gap-1 mt-1">
            {data.daily_messages.map((d, i) => (
              <div key={i} className="flex-1 text-center text-[8px] text-gray-400 truncate">
                {i === 0 || i === data.daily_messages.length - 1 ? d.date?.slice(-5) : ""}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
