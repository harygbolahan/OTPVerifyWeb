import { useState, useEffect, useRef } from "react";
import { useAdmin } from "../../contexts/AdminContext";
import { 
  TrendingUp, 
  Users, 
  UserPlus, 
  Calendar, 
  Filter,
  ChevronDown
} from "lucide-react";

export default function RegistrationAnalysis() {
  const { fetchRegistrationAnalysis, loading } = useAdmin();
  const [data, setData] = useState(null);
  
  // Initialize with current month and year
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth() + 1);
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  
  // Local state for dropdown selectors (so they don't trigger fetch until "Generate" is clicked)
  const [tempMonth, setTempMonth] = useState(new Date().getMonth() + 1);
  const [tempYear, setTempYear] = useState(new Date().getFullYear());

  // Interactive Chart Tooltip State
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });
  const chartRef = useRef(null);

  // Month options helper
  const months = [
    { value: 1, name: "January" },
    { value: 2, name: "February" },
    { value: 3, name: "March" },
    { value: 4, name: "April" },
    { value: 5, name: "May" },
    { value: 6, name: "June" },
    { value: 7, name: "July" },
    { value: 8, name: "August" },
    { value: 9, name: "September" },
    { value: 10, name: "October" },
    { value: 11, name: "November" },
    { value: 12, name: "December" },
  ];

  // Year options helper (current year +/- a few years)
  const years = Array.from(
    { length: 5 }, 
    (_, i) => new Date().getFullYear() - 2 + i
  );

  const loadData = async (m = selectedMonth, y = selectedYear) => {
    const response = await fetchRegistrationAnalysis(m, y);
    if (response && response.status === "success" && response.data) {
      setData(response.data);
    } else {
      console.error("Failed to load registration analysis data:", response);
    }
  };

  useEffect(() => {
    loadData(selectedMonth, selectedYear);
  }, [selectedMonth, selectedYear]);

  const handleGenerate = () => {
    setSelectedMonth(tempMonth);
    setSelectedYear(tempYear);
  };

  // SVG Chart Computations
  const growthTrend = data?.growth_trend || [];
  const chartWidth = 800;
  const chartHeight = 350;
  const paddingLeft = 60;
  const paddingRight = 30;
  const paddingTop = 40;
  const paddingBottom = 50;

  // Nice Upper Bound for Y Axis Ticks
  const maxCount = growthTrend.length > 0 
    ? Math.max(...growthTrend.map(d => d.count), 0)
    : 0;

  const getNiceMax = (val) => {
    if (val <= 10) return 10;
    if (val <= 50) return 50;
    if (val <= 100) return 100;
    if (val <= 200) return 200;
    if (val <= 500) return 500;
    if (val <= 1000) return 1000;
    return Math.ceil(val / 500) * 500;
  };
  const niceMax = getNiceMax(maxCount);
  
  // Y-axis grid ticks (e.g. 5 ticks)
  const yTicks = [0, niceMax * 0.25, niceMax * 0.5, niceMax * 0.75, niceMax];

  // Calculate coordinates for points
  const points = growthTrend.map((item, idx) => {
    const x = paddingLeft + (idx * (chartWidth - paddingLeft - paddingRight) / (growthTrend.length - 1 || 1));
    const y = chartHeight - paddingBottom - (item.count * (chartHeight - paddingTop - paddingBottom) / niceMax);
    return { x, y, date: item.date, count: item.count };
  });

  // SVG path generation
  const linePath = points.map((p, idx) => `${idx === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");
  const areaPath = points.length > 0 
    ? `${linePath} L ${points[points.length - 1].x} ${chartHeight - paddingBottom} L ${points[0].x} ${chartHeight - paddingBottom} Z`
    : "";

  // Handle Tooltip Mouse Move
  const handleMouseMove = (e) => {
    if (!chartRef.current || points.length === 0) return;
    const rect = chartRef.current.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    
    // Scale factor to map SVG viewBox coordinates to actual pixel size
    const scaleX = chartWidth / rect.width;
    const svgMouseX = mouseX * scaleX;

    // Find the point closest to mouseX
    let closestIndex = 0;
    let minDistance = Infinity;

    points.forEach((p, idx) => {
      const dist = Math.abs(p.x - svgMouseX);
      if (dist < minDistance) {
        minDistance = dist;
        closestIndex = idx;
      }
    });

    setHoveredIndex(closestIndex);

    // Calculate position for the tooltip overlay relative to the container
    const activePoint = points[closestIndex];
    const tooltipX = (activePoint.x * rect.width) / chartWidth;
    const tooltipY = (activePoint.y * rect.height) / chartHeight;
    setTooltipPos({ x: tooltipX, y: tooltipY });
  };

  const handleMouseLeave = () => {
    setHoveredIndex(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-4 md:p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-primary-purple/10 text-primary-purple rounded-xl">
                <TrendingUp className="w-6 h-6" />
              </div>
              <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">
                Registration Analysis
              </h1>
            </div>
            <p className="text-gray-600 dark:text-gray-400 mt-1 text-sm">
              Track new user sign-ups by day, month and year (Nigeria time).
            </p>
          </div>

          {/* Filter Panel */}
          <div className="flex flex-wrap items-center gap-3 bg-white dark:bg-gray-800 p-3 rounded-2xl border border-gray-200/60 dark:border-gray-700/60 shadow-sm">
            <span className="text-xs font-bold text-gray-400 dark:text-gray-500 tracking-wider uppercase pl-1">
              Filter
            </span>
            
            <div className="relative">
              <select
                value={tempMonth}
                onChange={(e) => setTempMonth(Number(e.target.value))}
                className="appearance-none pl-3 pr-8 py-2 bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 border border-gray-200 dark:border-gray-600 rounded-xl text-sm font-semibold text-gray-700 dark:text-white transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary-purple/20"
              >
                {months.map((m) => (
                  <option key={m.value} value={m.value}>
                    {m.name}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-4 h-4 text-gray-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>

            <div className="relative">
              <select
                value={tempYear}
                onChange={(e) => setTempYear(Number(e.target.value))}
                className="appearance-none pl-3 pr-8 py-2 bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 border border-gray-200 dark:border-gray-600 rounded-xl text-sm font-semibold text-gray-700 dark:text-white transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary-purple/20"
              >
                {years.map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-4 h-4 text-gray-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>

            <button
              onClick={handleGenerate}
              disabled={loading}
              className="flex items-center gap-2 bg-primary-purple hover:bg-primary-purple/95 disabled:bg-primary-purple/50 text-white px-4 py-2 rounded-xl text-sm font-bold shadow-md shadow-primary-purple/10 hover:shadow-primary-purple/20 transition-all cursor-pointer"
            >
              <Filter className="w-4 h-4" />
              Generate
            </button>
          </div>
        </div>

        {/* Loading Spinner Overlays */}
        {loading && !data && (
          <div className="flex flex-col items-center justify-center min-h-[400px] bg-white dark:bg-gray-800 rounded-3xl border border-gray-200/50 dark:border-gray-700/50 shadow-sm">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary-purple/20 border-t-primary-purple"></div>
            <p className="text-gray-500 dark:text-gray-400 mt-4 text-sm font-medium">
              Loading sign-up analysis data...
            </p>
          </div>
        )}

        {/* Data Cards & Grid */}
        {data && (
          <div className="space-y-6">
            
            {/* Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              
              {/* Card 1: Total Users */}
              <div className="bg-white dark:bg-gray-800 rounded-3xl p-6 border border-gray-150 dark:border-gray-750 shadow-sm flex items-center justify-between hover:shadow-md hover:border-gray-300/40 dark:hover:border-gray-600/40 transition-all duration-300 group">
                <div className="space-y-1">
                  <p className="text-xs font-bold text-gray-400 dark:text-gray-500 tracking-wider uppercase">
                    Total Registered Users
                  </p>
                  <p className="text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">
                    {data.total_registered_users?.toLocaleString()}
                  </p>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <Users className="w-6 h-6" />
                </div>
              </div>

              {/* Card 2: New Today */}
              <div className="bg-white dark:bg-gray-800 rounded-3xl p-6 border border-gray-150 dark:border-gray-750 shadow-sm flex items-center justify-between hover:shadow-md hover:border-gray-300/40 dark:hover:border-gray-600/40 transition-all duration-300 group">
                <div className="space-y-1">
                  <p className="text-xs font-bold text-gray-400 dark:text-gray-500 tracking-wider uppercase">
                    New Today (Nigeria Time)
                  </p>
                  <p className="text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">
                    {data.new_today?.toLocaleString()}
                  </p>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <UserPlus className="w-6 h-6" />
                </div>
              </div>

              {/* Card 3: Selected Month Total */}
              <div className="bg-white dark:bg-gray-800 rounded-3xl p-6 border border-gray-150 dark:border-gray-750 shadow-sm flex items-center justify-between hover:shadow-md hover:border-gray-300/40 dark:hover:border-gray-600/40 transition-all duration-300 group">
                <div className="space-y-1">
                  <p className="text-xs font-bold text-gray-400 dark:text-gray-500 tracking-wider uppercase">
                    Total for {data.month} {data.year}
                  </p>
                  <p className="text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">
                    {data.total_for_month?.toLocaleString()}
                  </p>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <Calendar className="w-6 h-6" />
                </div>
              </div>

            </div>

            {/* Main Visual Panels */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Trend Chart (2/3 width) */}
              <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-3xl border border-gray-150 dark:border-gray-750 p-5 shadow-sm space-y-4 relative">
                <div className="flex items-center justify-between border-b border-gray-100 dark:border-gray-700 pb-4">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white tracking-tight">
                    Registration Growth Trend
                  </h3>
                  <span className="text-xs text-gray-400 font-medium">
                    Daily registrations (WAT)
                  </span>
                </div>

                {/* SVG Line Chart Container */}
                <div 
                  className="relative select-none"
                  onMouseMove={handleMouseMove}
                  onMouseLeave={handleMouseLeave}
                  ref={chartRef}
                >
                  {growthTrend.length === 0 ? (
                    <div className="h-64 flex items-center justify-center bg-gray-50 dark:bg-gray-700/30 rounded-2xl">
                      <p className="text-gray-400 dark:text-gray-500 text-sm font-medium">
                        No trend data available for this month
                      </p>
                    </div>
                  ) : (
                    <>
                      <svg 
                        viewBox={`0 0 ${chartWidth} ${chartHeight}`} 
                        className="w-full h-auto overflow-visible"
                      >
                        <defs>
                          {/* Gradient Fill under line */}
                          <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.25" />
                            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.00" />
                          </linearGradient>
                        </defs>

                        {/* Horizontal Grid lines */}
                        {yTicks.map((tick, index) => {
                          const y = chartHeight - paddingBottom - (tick * (chartHeight - paddingTop - paddingBottom) / niceMax);
                          return (
                            <g key={index} className="opacity-40 dark:opacity-20">
                              <line 
                                x1={paddingLeft} 
                                y1={y} 
                                x2={chartWidth - paddingRight} 
                                y2={y} 
                                className="stroke-gray-300 dark:stroke-gray-600 stroke-1" 
                              />
                              <text 
                                x={paddingLeft - 10} 
                                y={y + 4} 
                                textAnchor="end" 
                                className="fill-gray-400 dark:fill-gray-500 font-semibold text-[11px]"
                              >
                                {Math.round(tick).toLocaleString()}
                              </text>
                            </g>
                          );
                        })}

                        {/* X-axis labels (render subset of labels if too crowded) */}
                        {points.map((p, idx) => {
                          // Render every 2nd, 3rd, or 4th label on small views, or just draw nice rotated steps
                          const stepToShow = Math.ceil(points.length / 10) || 1;
                          if (idx % stepToShow !== 0 && idx !== points.length - 1) return null;

                          return (
                            <text
                              key={idx}
                              x={p.x}
                              y={chartHeight - paddingBottom + 20}
                              textAnchor="middle"
                              className="fill-gray-400 dark:fill-gray-500 font-bold text-[10px]"
                            >
                              {p.date}
                            </text>
                          );
                        })}

                        {/* Chart Area Fill */}
                        <path d={areaPath} fill="url(#areaGradient)" />

                        {/* Chart Line */}
                        <path 
                          d={linePath} 
                          fill="none" 
                          className="stroke-blue-500 stroke-[3px]"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />

                        {/* Chart Point Circles */}
                        {points.map((p, idx) => (
                          <circle 
                            key={idx} 
                            cx={p.x} 
                            cy={p.y} 
                            r={hoveredIndex === idx ? "6" : "3.5"} 
                            className={`fill-blue-500 stroke-white dark:stroke-gray-800 transition-all duration-150 ${
                              hoveredIndex === idx ? "stroke-[3px] scale-110" : "stroke-2"
                            }`}
                          />
                        ))}

                        {/* Vertical Crosshair Line */}
                        {hoveredIndex !== null && points[hoveredIndex] && (
                          <line
                            x1={points[hoveredIndex].x}
                            y1={paddingTop}
                            x2={points[hoveredIndex].x}
                            y2={chartHeight - paddingBottom}
                            className="stroke-gray-300 dark:stroke-gray-600 stroke-[1.5px] pointer-events-none"
                            style={{ strokeDasharray: '4 4' }}
                          />
                        )}
                      </svg>

                      {/* Floating Absolute Tooltip */}
                      {hoveredIndex !== null && points[hoveredIndex] && (
                        <div 
                          className="absolute pointer-events-none bg-gray-900/95 dark:bg-gray-850/95 text-white p-2.5 rounded-xl shadow-xl border border-gray-800 flex flex-col gap-0.5 text-xs transition-all duration-75 z-20"
                          style={{
                            left: `${tooltipPos.x}px`,
                            top: `${tooltipPos.y - 70}px`,
                            transform: "translateX(-50%)",
                          }}
                        >
                          <span className="font-bold text-gray-300">
                            {points[hoveredIndex].date}
                          </span>
                          <span className="font-extrabold text-blue-400">
                            {points[hoveredIndex].count} new users
                          </span>
                        </div>
                      )}
                    </>
                  )}
                </div>
              </div>

              {/* Daily Breakdown List (1/3 width) */}
              <div className="bg-white dark:bg-gray-800 rounded-3xl border border-gray-150 dark:border-gray-700 p-5 shadow-sm flex flex-col h-[460px]">
                <div className="flex items-center justify-between border-b border-gray-100 dark:border-gray-700 pb-4 shrink-0">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white tracking-tight">
                    Daily Breakdown
                  </h3>
                </div>

                {/* Table Header */}
                <div className="flex justify-between items-center py-3 text-xs font-bold text-gray-400 uppercase tracking-wider border-b border-gray-100 dark:border-gray-700 shrink-0">
                  <span>Date</span>
                  <span className="pr-2">New Users</span>
                </div>

                {/* Scrollable list */}
                <div className="flex-1 overflow-y-auto divide-y divide-gray-100 dark:divide-gray-700 pr-1">
                  {data.daily_breakdown?.length === 0 ? (
                    <div className="h-full flex items-center justify-center">
                      <p className="text-gray-400 dark:text-gray-500 text-sm font-medium text-center">
                        No registrations recorded for this month
                      </p>
                    </div>
                  ) : (
                    data.daily_breakdown?.map((day, idx) => (
                      <div 
                        key={idx} 
                        className="flex justify-between items-center py-3 hover:bg-gray-50/50 dark:hover:bg-gray-700/20 px-1 rounded-xl transition-all"
                      >
                        <span className="text-sm font-semibold text-gray-700 dark:text-gray-350">
                          {day.date}
                        </span>
                        <span className="px-3 py-1 text-xs font-extrabold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 rounded-full border border-blue-100/50 dark:border-blue-800/30">
                          {day.new_users}
                        </span>
                      </div>
                    ))
                  )}
                </div>
              </div>

            </div>

          </div>
        )}

      </div>
    </div>
  );
}
