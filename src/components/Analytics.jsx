import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area
} from "recharts";
import { 
  TrendingUp, 
  TrendingDown, 
  Activity, 
  Calendar,
  Weight,
  Clock
} from "lucide-react";
import { fetchThingSpeakData, getInventoryStats, getChartData, parseThingSpeakEntry } from "../utils/thingspeak";

export default function Analytics() {
  const [timeRange, setTimeRange] = useState('7d');
  const [selectedMetric, setSelectedMetric] = useState('scans');

  // Fetch ThingSpeak data
  const { data: thingspeakData, isLoading, error, refetch } = useQuery({
    queryKey: ['thingspeak-analytics', timeRange],
    queryFn: () => fetchThingSpeakData({ results: 500 }),
    refetchInterval: 30000,
  });

  const stats = thingspeakData ? getInventoryStats(thingspeakData.feeds || []) : null;
  const chartData = thingspeakData ? getChartData(thingspeakData.feeds || [], timeRange) : [];
  
  // Process scan frequency data
  const processedEntries = thingspeakData ? thingspeakData.feeds.map(parseThingSpeakEntry) : [];
  
  // Product usage analytics
  const productUsage = processedEntries.reduce((acc, entry) => {
    if (!acc[entry.productName]) {
      acc[entry.productName] = { scans: 0, totalWeight: 0, name: entry.productName };
    }
    acc[entry.productName].scans++;
    acc[entry.productName].totalWeight += entry.weight;
    return acc;
  }, {});

  const productUsageData = Object.values(productUsage)
    .sort((a, b) => b.scans - a.scans)
    .slice(0, 10);

  // Weight trends
  const weightTrends = chartData.map(day => ({
    ...day,
    avgWeight: day.totalWeight / (day.scans || 1)
  }));

  // Hour-wise activity
  const hourlyActivity = processedEntries.reduce((acc, entry) => {
    const hour = entry.timestamp.getHours();
    if (!acc[hour]) acc[hour] = 0;
    acc[hour]++;
    return acc;
  }, {});

  const hourlyData = Array.from({ length: 24 }, (_, i) => ({
    hour: i,
    scans: hourlyActivity[i] || 0,
    label: `${i}:00`
  }));

  const pieColors = ['#22C55E', '#3B82F6', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899'];

  const kpiData = [
    {
      title: "Total Scans",
      value: processedEntries.length,
      change: "+12%",
      trend: "up",
      icon: <Activity size={24} />
    },
    {
      title: "Avg. Daily Scans",
      value: Math.round(processedEntries.length / Math.max(chartData.length, 1)),
      change: "+5%",
      trend: "up",
      icon: <Calendar size={24} />
    },
    {
      title: "Total Weight Tracked",
      value: `${processedEntries.reduce((acc, entry) => acc + entry.weight, 0).toFixed(1)}kg`,
      change: "+8%",
      trend: "up",
      icon: <Weight size={24} />
    },
    {
      title: "Peak Activity Hour",
      value: `${Object.entries(hourlyActivity).sort(([,a], [,b]) => b - a)[0]?.[0] || '12'}:00`,
      change: "Consistent",
      trend: "neutral",
      icon: <Clock size={24} />
    }
  ];

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-[#22C55E]"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <p className="text-red-500 dark:text-red-400 mb-4">Error loading analytics: {error.message}</p>
          <button 
            onClick={() => refetch()}
            className="px-4 py-2 bg-[#22C55E] text-white rounded-lg hover:bg-[#16A34A] transition-colors"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#22C55E] to-[#16A34A] rounded-2xl p-8 text-white">
        <h1 className="text-4xl font-bold mb-4 font-sora">Advanced Analytics</h1>
        <p className="text-xl opacity-90 font-inter">
          Comprehensive insights into your Smart Shelf performance and usage patterns
        </p>
      </div>

      {/* Time Range Selector */}
      <div className="bg-white dark:bg-[#1E1E1E] rounded-xl border border-[#E6E6E6] dark:border-[#333333] p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white font-sora">Analytics Dashboard</h2>
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-[#262626] text-gray-900 dark:text-white focus:border-[#22C55E] focus:outline-none font-inter"
          >
            <option value="24h">Last 24 hours</option>
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
          </select>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpiData.map((kpi, index) => (
          <div key={index} className="bg-white dark:bg-[#1E1E1E] rounded-xl border border-[#E6E6E6] dark:border-[#333333] p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400 font-inter">{kpi.title}</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white font-sora">{kpi.value}</p>
                <div className="flex items-center gap-1 mt-1">
                  {kpi.trend === 'up' && <TrendingUp size={16} className="text-green-500" />}
                  {kpi.trend === 'down' && <TrendingDown size={16} className="text-red-500" />}
                  <span className={`text-sm font-inter ${
                    kpi.trend === 'up' ? 'text-green-500' : 
                    kpi.trend === 'down' ? 'text-red-500' : 'text-gray-500'
                  }`}>
                    {kpi.change}
                  </span>
                </div>
              </div>
              <div className="text-[#22C55E]">
                {kpi.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Main Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Activity Trends */}
        <div className="bg-white dark:bg-[#1E1E1E] rounded-xl border border-[#E6E6E6] dark:border-[#333333] p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6 font-sora">Activity Trends</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.3} />
              <XAxis 
                dataKey="date" 
                stroke="#6B7280" 
                fontSize={12}
                tickFormatter={(value) => new Date(value).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })}
              />
              <YAxis stroke="#6B7280" fontSize={12} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1F2937', 
                  border: 'none', 
                  borderRadius: '8px',
                  color: '#F9FAFB'
                }}
                labelFormatter={(value) => new Date(value).toLocaleDateString('en-IN')}
              />
              <Area 
                type="monotone" 
                dataKey="scans" 
                stroke="#22C55E" 
                fill="#22C55E"
                fillOpacity={0.2}
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Product Usage Distribution */}
        <div className="bg-white dark:bg-[#1E1E1E] rounded-xl border border-[#E6E6E6] dark:border-[#333333] p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6 font-sora">Product Usage Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={productUsageData}
                cx="50%"
                cy="50%"
                outerRadius={100}
                dataKey="scans"
                label={({ name, value }) => `${name}: ${value}`}
                labelLine={false}
              >
                {productUsageData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={pieColors[index % pieColors.length]} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1F2937', 
                  border: 'none', 
                  borderRadius: '8px',
                  color: '#F9FAFB'
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Additional Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Hourly Activity Pattern */}
        <div className="bg-white dark:bg-[#1E1E1E] rounded-xl border border-[#E6E6E6] dark:border-[#333333] p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6 font-sora">Hourly Activity Pattern</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={hourlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.3} />
              <XAxis 
                dataKey="label" 
                stroke="#6B7280" 
                fontSize={12}
              />
              <YAxis stroke="#6B7280" fontSize={12} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1F2937', 
                  border: 'none', 
                  borderRadius: '8px',
                  color: '#F9FAFB'
                }}
              />
              <Bar dataKey="scans" fill="#22C55E" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Weight Trends */}
        <div className="bg-white dark:bg-[#1E1E1E] rounded-xl border border-[#E6E6E6] dark:border-[#333333] p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6 font-sora">Average Weight Trends</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={weightTrends}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.3} />
              <XAxis 
                dataKey="date" 
                stroke="#6B7280" 
                fontSize={12}
                tickFormatter={(value) => new Date(value).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })}
              />
              <YAxis stroke="#6B7280" fontSize={12} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1F2937', 
                  border: 'none', 
                  borderRadius: '8px',
                  color: '#F9FAFB'
                }}
                labelFormatter={(value) => new Date(value).toLocaleDateString('en-IN')}
                formatter={(value) => [`${value.toFixed(2)}kg`, 'Avg Weight']}
              />
              <Line 
                type="monotone" 
                dataKey="avgWeight" 
                stroke="#3B82F6" 
                strokeWidth={2}
                dot={{ fill: '#3B82F6', strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6, stroke: '#3B82F6', strokeWidth: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Product Performance Table */}
      <div className="bg-white dark:bg-[#1E1E1E] rounded-xl border border-[#E6E6E6] dark:border-[#333333] overflow-hidden">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white font-sora">Product Performance Metrics</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-[#262626]">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider font-inter">
                  Product
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider font-inter">
                  Total Scans
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider font-inter">
                  Total Weight (kg)
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider font-inter">
                  Avg Weight (kg)
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider font-inter">
                  Usage Rate
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {productUsageData.map((product, index) => (
                <tr key={index} className="hover:bg-gray-50 dark:hover:bg-[#262626]">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white font-inter">
                    {product.name}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-400 font-inter">
                    {product.scans}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-400 font-inter">
                    {product.totalWeight.toFixed(2)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-400 font-inter">
                    {(product.totalWeight / product.scans).toFixed(2)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-inter">
                    <div className="flex items-center">
                      <div className="w-16 bg-gray-200 dark:bg-gray-700 rounded-full h-2 mr-2">
                        <div 
                          className="bg-[#22C55E] h-2 rounded-full" 
                          style={{ width: `${Math.min((product.scans / Math.max(...productUsageData.map(p => p.scans))) * 100, 100)}%` }}
                        ></div>
                      </div>
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        {((product.scans / Math.max(...productUsageData.map(p => p.scans))) * 100).toFixed(0)}%
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}