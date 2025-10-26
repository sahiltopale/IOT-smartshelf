import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { 
  Package, 
  AlertTriangle, 
  TrendingUp, 
  Activity,
  ShoppingCart,
  ExternalLink
} from "lucide-react";
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell
} from "recharts";
import { fetchThingSpeakData, getInventoryStats, getChartData } from "../utils/thingspeak";

export default function Dashboard() {
  const [timeRange, setTimeRange] = useState('7d');

  // Fetch ThingSpeak data
  const { data: thingspeakData, isLoading, error, refetch } = useQuery({
    queryKey: ['thingspeak-data'],
    queryFn: () => fetchThingSpeakData({ results: 200 }),
    refetchInterval: 30000, // Refetch every 30 seconds
  });

  const stats = thingspeakData ? getInventoryStats(thingspeakData.feeds || []) : null;
  const chartData = thingspeakData ? getChartData(thingspeakData.feeds || [], timeRange) : [];

  const pieData = stats ? [
    { name: 'Active Products', value: stats.activeProducts, color: '#22C55E' },
    { name: 'Expired Products', value: stats.expiredProducts, color: '#EF4444' },
    { name: 'Low Stock', value: stats.lowStockProducts, color: '#F59E0B' }
  ] : [];

  const handleBuyProduct = (productName) => {
    // In a real app, this would integrate with an e-commerce platform
    const searchQuery = encodeURIComponent(`buy ${productName} online`);
    window.open(`https://www.google.com/search?q=${searchQuery}`, '_blank');
  };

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
          <p className="text-red-500 dark:text-red-400 mb-4">Error loading data: {error.message}</p>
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
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-[#1E1E1E] rounded-xl border border-[#E6E6E6] dark:border-[#333333] p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400 font-inter">Total Products</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white font-sora">{stats?.totalProducts || 0}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/20 rounded-lg flex items-center justify-center">
              <Package size={24} className="text-blue-600 dark:text-blue-400" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-[#1E1E1E] rounded-xl border border-[#E6E6E6] dark:border-[#333333] p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400 font-inter">Active Items</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white font-sora">{stats?.activeProducts || 0}</p>
            </div>
            <div className="w-12 h-12 bg-green-100 dark:bg-green-900/20 rounded-lg flex items-center justify-center">
              <TrendingUp size={24} className="text-green-600 dark:text-green-400" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-[#1E1E1E] rounded-xl border border-[#E6E6E6] dark:border-[#333333] p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400 font-inter">Expired Items</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white font-sora">{stats?.expiredProducts || 0}</p>
            </div>
            <div className="w-12 h-12 bg-red-100 dark:bg-red-900/20 rounded-lg flex items-center justify-center">
              <AlertTriangle size={24} className="text-red-600 dark:text-red-400" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-[#1E1E1E] rounded-xl border border-[#E6E6E6] dark:border-[#333333] p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400 font-inter">Low Stock Alerts</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white font-sora">{stats?.lowStockProducts || 0}</p>
            </div>
            <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900/20 rounded-lg flex items-center justify-center">
              <Activity size={24} className="text-orange-600 dark:text-orange-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Low Stock Alerts */}
      {stats?.lowStockProducts > 0 && (
        <div className="bg-orange-50 dark:bg-orange-900/10 border border-orange-200 dark:border-orange-800 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-orange-800 dark:text-orange-300 mb-4 font-sora">Low Stock Alerts</h3>
          <div className="space-y-3">
            {stats.products
              .filter(p => p.quantity > 0 && p.quantity < 3)
              .map((product, index) => (
                <div key={index} className="flex items-center justify-between bg-white dark:bg-[#1E1E1E] rounded-lg p-4 border border-orange-200 dark:border-orange-800">
                  <div>
                    <h4 className="font-medium text-gray-900 dark:text-white font-inter">{product.productName}</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Quantity: {product.quantity} | Expires: {product.expiryDate}</p>
                  </div>
                  <button
                    onClick={() => handleBuyProduct(product.productName)}
                    className="flex items-center gap-2 px-4 py-2 bg-[#22C55E] text-white rounded-lg hover:bg-[#16A34A] transition-colors font-inter"
                  >
                    <ShoppingCart size={16} />
                    Buy Now
                    <ExternalLink size={14} />
                  </button>
                </div>
              ))}
          </div>
        </div>
      )}

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Activity Chart */}
        <div className="bg-white dark:bg-[#1E1E1E] rounded-xl border border-[#E6E6E6] dark:border-[#333333] p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white font-sora">Scan Activity</h3>
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="px-3 py-1 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-[#262626] text-gray-900 dark:text-white text-sm font-inter"
            >
              <option value="24h">Last 24 hours</option>
              <option value="7d">Last 7 days</option>
              <option value="30d">Last 30 days</option>
            </select>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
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
              <Line 
                type="monotone" 
                dataKey="scans" 
                stroke="#22C55E" 
                strokeWidth={2}
                dot={{ fill: '#22C55E', strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6, stroke: '#22C55E', strokeWidth: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Product Distribution Pie Chart */}
        <div className="bg-white dark:bg-[#1E1E1E] rounded-xl border border-[#E6E6E6] dark:border-[#333333] p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6 font-sora">Product Status Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                outerRadius={100}
                dataKey="value"
                label={({ name, value }) => `${name}: ${value}`}
                labelLine={false}
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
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

      {/* Recent Products */}
      <div className="bg-white dark:bg-[#1E1E1E] rounded-xl border border-[#E6E6E6] dark:border-[#333333] p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6 font-sora">Recent Product Activity</h3>
        <div className="space-y-4">
          {stats?.products.slice(0, 5).map((product, index) => (
            <div key={index} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-[#262626] rounded-lg">
              <div className="flex items-center gap-4">
                <div className={`w-3 h-3 rounded-full ${
                  product.isExpired ? 'bg-red-500' : 
                  product.quantity === 0 ? 'bg-gray-400' :
                  product.quantity < 3 ? 'bg-orange-500' : 'bg-green-500'
                }`}></div>
                <div>
                  <h4 className="font-medium text-gray-900 dark:text-white font-inter">{product.productName}</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Quantity: {product.quantity} | Weight: {product.weight.toFixed(1)}kg
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-600 dark:text-gray-400">Expires</p>
                <p className="text-sm font-medium text-gray-900 dark:text-white">{product.expiryDate}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-white dark:bg-[#1E1E1E] rounded-xl border border-[#E6E6E6] dark:border-[#333333] p-6 mt-8">
        <div className="text-center">
          <p className="text-gray-600 dark:text-gray-400 font-inter">
            © 2025 Smart Shelf IoT Inventory Management System. All rights reserved.
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-500 mt-2 font-inter">
            Data updates every 30 seconds from ThingSpeak IoT platform
          </p>
        </div>
      </footer>
    </div>
  );
}