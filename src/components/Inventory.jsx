import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import {
  Package,
  Search,
  Filter,
  AlertTriangle,
  CheckCircle,
  XCircle,
  ShoppingCart,
  ExternalLink,
  Clock,
  Plus,
  Minus,
} from "lucide-react";
import {
  fetchThingSpeakData,
  getInventoryStats,
  parseThingSpeakEntry,
} from "../utils/thingspeak";

export default function Inventory() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [buyQuantities, setBuyQuantities] = useState({});

  // Fetch ThingSpeak data
  const {
    data: thingspeakData,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ["thingspeak-inventory"],
    queryFn: () => fetchThingSpeakData({ results: 200 }),
    refetchInterval: 30000,
  });

  const stats = thingspeakData
    ? getInventoryStats(thingspeakData.feeds || [])
    : null;
  const products = stats?.products || [];

  // Filter products based on search and status
  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.productName
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    switch (filterStatus) {
      case "active":
        return matchesSearch && product.quantity > 0 && !product.isExpired;
      case "expired":
        return matchesSearch && product.isExpired;
      case "low-stock":
        return matchesSearch && product.quantity > 0 && product.quantity < 3;
      case "out-of-stock":
        return matchesSearch && product.quantity === 0;
      default:
        return matchesSearch;
    }
  });

  const updateBuyQuantity = (productName, change) => {
    setBuyQuantities((prev) => {
      const currentQty = prev[productName] || 1;
      const newQty = Math.max(1, Math.min(50, currentQty + change));
      return { ...prev, [productName]: newQty };
    });
  };

  const getBuyQuantity = (productName) => {
    return buyQuantities[productName] || 1;
  };

  const handleBuyProduct = (productName, quantity = 1) => {
    const searchQuery = encodeURIComponent(
      `buy ${quantity} ${productName} online`,
    );
    window.open(`https://www.google.com/search?q=${searchQuery}`, "_blank");
  };

  const getStatusIcon = (product) => {
    if (product.isExpired)
      return <XCircle className="text-red-500" size={20} />;
    if (product.quantity === 0)
      return <AlertTriangle className="text-gray-400" size={20} />;
    if (product.quantity < 3)
      return <AlertTriangle className="text-orange-500" size={20} />;
    return <CheckCircle className="text-green-500" size={20} />;
  };

  const getStatusText = (product) => {
    if (product.isExpired) return "Expired";
    if (product.quantity === 0) return "Out of Stock";
    if (product.quantity < 3) return "Low Stock";
    return "In Stock";
  };

  const getStatusColor = (product) => {
    if (product.isExpired) return "text-red-500 bg-red-50 dark:bg-red-900/20";
    if (product.quantity === 0)
      return "text-gray-500 bg-gray-50 dark:bg-gray-900/20";
    if (product.quantity < 3)
      return "text-orange-500 bg-orange-50 dark:bg-orange-900/20";
    return "text-green-500 bg-green-50 dark:bg-green-900/20";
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
          <p className="text-red-500 dark:text-red-400 mb-4">
            Error loading inventory: {error.message}
          </p>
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
        <h1 className="text-4xl font-bold mb-4 font-sora">
          Inventory Management
        </h1>
        <p className="text-xl opacity-90 font-inter">
          Monitor and manage your smart shelf inventory in real-time
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-[#1E1E1E] rounded-xl border border-[#E6E6E6] dark:border-[#333333] p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400 font-inter">
                Total Products
              </p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white font-sora">
                {products.length}
              </p>
            </div>
            <Package className="text-blue-500" size={24} />
          </div>
        </div>

        <div className="bg-white dark:bg-[#1E1E1E] rounded-xl border border-[#E6E6E6] dark:border-[#333333] p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400 font-inter">
                In Stock
              </p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white font-sora">
                {products.filter((p) => p.quantity > 0 && !p.isExpired).length}
              </p>
            </div>
            <CheckCircle className="text-green-500" size={24} />
          </div>
        </div>

        <div className="bg-white dark:bg-[#1E1E1E] rounded-xl border border-[#E6E6E6] dark:border-[#333333] p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400 font-inter">
                Low Stock
              </p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white font-sora">
                {
                  products.filter((p) => p.quantity > 0 && p.quantity < 3)
                    .length
                }
              </p>
            </div>
            <AlertTriangle className="text-orange-500" size={24} />
          </div>
        </div>

        <div className="bg-white dark:bg-[#1E1E1E] rounded-xl border border-[#E6E6E6] dark:border-[#333333] p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400 font-inter">
                Expired
              </p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white font-sora">
                {products.filter((p) => p.isExpired).length}
              </p>
            </div>
            <XCircle className="text-red-500" size={24} />
          </div>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="bg-white dark:bg-[#1E1E1E] rounded-xl border border-[#E6E6E6] dark:border-[#333333] p-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search
              size={20}
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-[#262626] text-gray-900 dark:text-white focus:border-[#22C55E] focus:outline-none font-inter"
            />
          </div>
          <div className="flex gap-2">
            <Filter size={20} className="text-gray-400 self-center" />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-[#262626] text-gray-900 dark:text-white focus:border-[#22C55E] focus:outline-none font-inter"
            >
              <option value="all">All Products</option>
              <option value="active">In Stock</option>
              <option value="low-stock">Low Stock</option>
              <option value="out-of-stock">Out of Stock</option>
              <option value="expired">Expired</option>
            </select>
          </div>
        </div>
      </div>

      {/* Product List */}
      <div className="bg-white dark:bg-[#1E1E1E] rounded-xl border border-[#E6E6E6] dark:border-[#333333] overflow-hidden">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white font-sora">
            Product Inventory ({filteredProducts.length})
          </h2>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="p-8 text-center">
            <Package size={48} className="mx-auto text-gray-400 mb-4" />
            <p className="text-gray-600 dark:text-gray-400 font-inter">
              {searchTerm || filterStatus !== "all"
                ? "No products match your filters"
                : "No products found"}
            </p>
          </div>
        ) : (
          <div className="divide-y divide-gray-200 dark:divide-gray-700">
            {filteredProducts.map((product, index) => (
              <div
                key={index}
                className="p-6 hover:bg-gray-50 dark:hover:bg-[#262626] transition-colors"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    {getStatusIcon(product)}
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white font-sora">
                        {product.productName}
                      </h3>
                      <div className="flex items-center gap-4 mt-1">
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(product)}`}
                        >
                          {getStatusText(product)}
                        </span>
                        <span className="text-sm text-gray-600 dark:text-gray-400 font-inter">
                          Quantity: {product.quantity}
                        </span>
                        <span className="text-sm text-gray-600 dark:text-gray-400 font-inter">
                          Weight: {product.weight.toFixed(1)}kg
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                        <Clock size={16} />
                        <span className="font-inter">
                          Expires: {product.expiryDate}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500 dark:text-gray-500 mt-1 font-inter">
                        Last updated:{" "}
                        {product.timestamp?.toLocaleString("en-IN") ||
                          "Unknown"}
                      </p>
                    </div>

                    {(product.quantity < 3 || product.isExpired) && (
                      <div className="flex items-center gap-3">
                        {/* Quantity Controls */}
                        <div className="flex items-center gap-2 bg-gray-100 dark:bg-[#262626] rounded-lg p-2">
                          <button
                            onClick={() =>
                              updateBuyQuantity(product.productName, -1)
                            }
                            className="w-6 h-6 flex items-center justify-center rounded bg-white dark:bg-[#333333] hover:bg-gray-50 dark:hover:bg-[#444444] transition-colors"
                          >
                            <Minus
                              size={14}
                              className="text-gray-600 dark:text-gray-400"
                            />
                          </button>
                          <span className="px-2 text-sm font-medium text-gray-900 dark:text-white font-inter">
                            {getBuyQuantity(product.productName)}
                          </span>
                          <button
                            onClick={() =>
                              updateBuyQuantity(product.productName, 1)
                            }
                            className="w-6 h-6 flex items-center justify-center rounded bg-white dark:bg-[#333333] hover:bg-gray-50 dark:hover:bg-[#444444] transition-colors"
                          >
                            <Plus
                              size={14}
                              className="text-gray-600 dark:text-gray-400"
                            />
                          </button>
                        </div>

                        {/* Buy Button */}
                        <button
                          onClick={() =>
                            handleBuyProduct(
                              product.productName,
                              getBuyQuantity(product.productName),
                            )
                          }
                          className={`flex items-center gap-2 px-4 py-2 text-white rounded-lg transition-colors font-inter ${
                            product.isExpired
                              ? "bg-red-500 hover:bg-red-600"
                              : "bg-[#22C55E] hover:bg-[#16A34A]"
                          }`}
                        >
                          <ShoppingCart size={16} />
                          {product.isExpired ? "Replace" : "Restock"}
                          <ExternalLink size={14} />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
