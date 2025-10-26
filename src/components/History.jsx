import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import {
  History as HistoryIcon,
  Search,
  Filter,
  Download,
  Calendar,
  Clock,
  Package,
  Weight,
  Tag,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { fetchThingSpeakData, parseThingSpeakEntry } from "../utils/thingspeak";

export default function History() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterProduct, setFilterProduct] = useState("all");
  const [filterAction, setFilterAction] = useState("all");
  const [sortBy, setSortBy] = useState("timestamp");
  const [sortOrder, setSortOrder] = useState("desc");
  const [expandedEntry, setExpandedEntry] = useState(null);

  // Fetch ThingSpeak data
  const {
    data: thingspeakData,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ["thingspeak-history"],
    queryFn: () => fetchThingSpeakData({ results: 1000 }),
    refetchInterval: 30000,
  });

  const allEntries = thingspeakData
    ? thingspeakData.feeds.map(parseThingSpeakEntry)
    : [];
  const uniqueProducts = [
    ...new Set(allEntries.map((entry) => entry.productName)),
  ];

  // Filter and sort entries
  const filteredEntries = allEntries
    .filter((entry) => {
      const matchesSearch =
        entry.productName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        entry.uid.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesProduct =
        filterProduct === "all" || entry.productName === filterProduct;

      let matchesAction = true;
      if (filterAction === "placed") matchesAction = entry.quantity > 0;
      else if (filterAction === "removed") matchesAction = entry.quantity === 0;
      else if (filterAction === "expired") matchesAction = entry.isExpired;

      return matchesSearch && matchesProduct && matchesAction;
    })
    .sort((a, b) => {
      const aValue = a[sortBy];
      const bValue = b[sortBy];

      if (sortBy === "timestamp") {
        return sortOrder === "desc"
          ? new Date(bValue) - new Date(aValue)
          : new Date(aValue) - new Date(bValue);
      }

      if (typeof aValue === "string") {
        return sortOrder === "desc"
          ? bValue.localeCompare(aValue)
          : aValue.localeCompare(bValue);
      }

      return sortOrder === "desc" ? bValue - aValue : aValue - bValue;
    });

  const handleSort = (field) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === "desc" ? "asc" : "desc");
    } else {
      setSortBy(field);
      setSortOrder("desc");
    }
  };

  const handleExport = () => {
    const csvContent = [
      [
        "Timestamp",
        "Product Name",
        "UID",
        "Quantity",
        "Weight (g)",
        "Expiry Date",
        "Status",
      ],
      ...filteredEntries.map((entry) => [
        entry.timestamp.toLocaleString("en-IN"),
        entry.productName,
        entry.uid,
        entry.quantity,
        entry.weight.toFixed(2),
        entry.expiryDate,
        entry.isExpired ? "Expired" : entry.quantity > 0 ? "Placed" : "Removed",
      ]),
    ]
      .map((row) => row.join(","))
      .join("\n");

    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `smart-shelf-history-${
      new Date().toISOString().split("T")[0]
    }.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const getActionIcon = (entry) => {
    if (entry.isExpired) return <Tag className="text-red-500" size={16} />;
    if (entry.quantity > 0)
      return <Package className="text-green-500" size={16} />;
    return <Package className="text-gray-400" size={16} />;
  };

  const getActionText = (entry) => {
    if (entry.isExpired) return "Expired Product";
    if (entry.quantity > 0) return "Item Placed";
    return "Item Removed";
  };

  const getActionColor = (entry) => {
    if (entry.isExpired) return "text-red-600 bg-red-50 dark:bg-red-900/20";
    if (entry.quantity > 0)
      return "text-green-600 bg-green-50 dark:bg-green-900/20";
    return "text-gray-600 bg-gray-50 dark:bg-gray-900/20";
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
            Error loading history: {error.message}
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
        <h1 className="text-4xl font-bold mb-4 font-sora">Scan History</h1>
        <p className="text-xl opacity-90 font-inter">
          Complete log of all RFID scans and product activities on your Smart
          Shelf
        </p>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-[#1E1E1E] rounded-xl border border-[#E6E6E6] dark:border-[#333333] p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400 font-inter">
                Total Scans
              </p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white font-sora">
                {allEntries.length}
              </p>
            </div>
            <HistoryIcon className="text-blue-500" size={24} />
          </div>
        </div>

        <div className="bg-white dark:bg-[#1E1E1E] rounded-xl border border-[#E6E6E6] dark:border-[#333333] p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400 font-inter">
                Today's Scans
              </p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white font-sora">
                {
                  allEntries.filter(
                    (entry) =>
                      entry.timestamp.toDateString() ===
                      new Date().toDateString()
                  ).length
                }
              </p>
            </div>
            <Calendar className="text-green-500" size={24} />
          </div>
        </div>

        <div className="bg-white dark:bg-[#1E1E1E] rounded-xl border border-[#E6E6E6] dark:border-[#333333] p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400 font-inter">
                Unique Products
              </p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white font-sora">
                {uniqueProducts.length}
              </p>
            </div>
            <Package className="text-orange-500" size={24} />
          </div>
        </div>

        <div className="bg-white dark:bg-[#1E1E1E] rounded-xl border border-[#E6E6E6] dark:border-[#333333] p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400 font-inter">
                Filtered Results
              </p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white font-sora">
                {filteredEntries.length}
              </p>
            </div>
            <Filter className="text-purple-500" size={24} />
          </div>
        </div>
      </div>

      {/* Filters and Export */}
      <div className="bg-white dark:bg-[#1E1E1E] rounded-xl border border-[#E6E6E6] dark:border-[#333333] p-6">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search
              size={20}
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              placeholder="Search by product name or UID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-[#262626] text-gray-900 dark:text-white focus:border-[#22C55E] focus:outline-none font-inter"
            />
          </div>

          {/* Product Filter */}
          <select
            value={filterProduct}
            onChange={(e) => setFilterProduct(e.target.value)}
            className="px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-[#262626] text-gray-900 dark:text-white focus:border-[#22C55E] focus:outline-none font-inter"
          >
            <option value="all">All Products</option>
            {uniqueProducts.map((product) => (
              <option key={product} value={product}>
                {product}
              </option>
            ))}
          </select>

          {/* Action Filter */}
          <select
            value={filterAction}
            onChange={(e) => setFilterAction(e.target.value)}
            className="px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-[#262626] text-gray-900 dark:text-white focus:border-[#22C55E] focus:outline-none font-inter"
          >
            <option value="all">All Actions</option>
            <option value="placed">Items Placed</option>
            <option value="removed">Items Removed</option>
            <option value="expired">Expired Items</option>
          </select>

          {/* Export Button */}
          <button
            onClick={handleExport}
            className="flex items-center gap-2 px-4 py-3 bg-[#22C55E] text-white rounded-lg hover:bg-[#16A34A] transition-colors font-inter"
          >
            <Download size={20} />
            Export CSV
          </button>
        </div>
      </div>

      {/* History Table */}
      <div className="bg-white dark:bg-[#1E1E1E] rounded-xl border border-[#E6E6E6] dark:border-[#333333] overflow-hidden">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white font-sora">
            Scan History ({filteredEntries.length} entries)
          </h2>
        </div>

        {filteredEntries.length === 0 ? (
          <div className="p-8 text-center">
            <HistoryIcon size={48} className="mx-auto text-gray-400 mb-4" />
            <p className="text-gray-600 dark:text-gray-400 font-inter">
              {searchTerm || filterProduct !== "all" || filterAction !== "all"
                ? "No entries match your filters"
                : "No scan history found"}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 dark:bg-[#262626]">
                <tr>
                  <th
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider cursor-pointer hover:bg-gray-100 dark:hover:bg-[#333333] font-inter"
                    onClick={() => handleSort("timestamp")}
                  >
                    <div className="flex items-center gap-2">
                      Timestamp
                      {sortBy === "timestamp" &&
                        (sortOrder === "desc" ? (
                          <ChevronDown size={16} />
                        ) : (
                          <ChevronUp size={16} />
                        ))}
                    </div>
                  </th>
                  <th
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider cursor-pointer hover:bg-gray-100 dark:hover:bg-[#333333] font-inter"
                    onClick={() => handleSort("productName")}
                  >
                    <div className="flex items-center gap-2">
                      Product
                      {sortBy === "productName" &&
                        (sortOrder === "desc" ? (
                          <ChevronDown size={16} />
                        ) : (
                          <ChevronUp size={16} />
                        ))}
                    </div>
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider font-inter">
                    Action
                  </th>
                  <th
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider cursor-pointer hover:bg-gray-100 dark:hover:bg-[#333333] font-inter"
                    onClick={() => handleSort("quantity")}
                  >
                    <div className="flex items-center gap-2">
                      Quantity
                      {sortBy === "quantity" &&
                        (sortOrder === "desc" ? (
                          <ChevronDown size={16} />
                        ) : (
                          <ChevronUp size={16} />
                        ))}
                    </div>
                  </th>
                  <th
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider cursor-pointer hover:bg-gray-100 dark:hover:bg-[#333333] font-inter"
                    onClick={() => handleSort("weight")}
                  >
                    <div className="flex items-center gap-2">
                      Weight
                      {sortBy === "weight" &&
                        (sortOrder === "desc" ? (
                          <ChevronDown size={16} />
                        ) : (
                          <ChevronUp size={16} />
                        ))}
                    </div>
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider font-inter">
                    Details
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                {filteredEntries.map((entry, index) => (
                  <tr
                    key={index}
                    className="hover:bg-gray-50 dark:hover:bg-[#262626] transition-colors"
                  >
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white font-inter">
                      <div>
                        <div className="font-medium">
                          {entry.timestamp.toLocaleDateString("en-IN")}
                        </div>
                        <div className="text-gray-500 dark:text-gray-400 text-xs">
                          {entry.timestamp.toLocaleTimeString("en-IN")}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white font-inter">
                      {entry.productName}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      <div className="flex items-center gap-2">
                        {getActionIcon(entry)}
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium ${getActionColor(
                            entry
                          )}`}
                        >
                          {getActionText(entry)}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-400 font-inter">
                      {entry.quantity}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-400 font-inter">
                      {entry.weight.toFixed(2)}g
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      <button
                        onClick={() =>
                          setExpandedEntry(
                            expandedEntry === index ? null : index
                          )
                        }
                        className="text-[#22C55E] hover:text-[#16A34A] font-medium font-inter"
                      >
                        {expandedEntry === index ? "Hide" : "Show"} Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Expanded Details */}
            {expandedEntry !== null && (
              <div className="border-t border-gray-200 dark:border-gray-700 p-6 bg-gray-50 dark:bg-[#262626]">
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 font-sora">
                  Detailed Information
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400 font-inter">
                      UID
                    </p>
                    <p className="text-sm text-gray-900 dark:text-white font-mono">
                      {filteredEntries[expandedEntry].uid}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400 font-inter">
                      Expiry Date
                    </p>
                    <p className="text-sm text-gray-900 dark:text-white font-inter">
                      {filteredEntries[expandedEntry].expiryDate}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400 font-inter">
                      Entry ID
                    </p>
                    <p className="text-sm text-gray-900 dark:text-white font-mono">
                      {filteredEntries[expandedEntry].id}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400 font-inter">
                      Status
                    </p>
                    <p className="text-sm text-gray-900 dark:text-white font-inter">
                      {filteredEntries[expandedEntry].isExpired
                        ? "Expired"
                        : "Valid"}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400 font-inter">
                      Full Timestamp
                    </p>
                    <p className="text-sm text-gray-900 dark:text-white font-mono">
                      {filteredEntries[expandedEntry].timestamp.toLocaleString(
                        "en-IN"
                      )}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
