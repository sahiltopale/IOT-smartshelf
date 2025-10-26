import { useState } from "react";
import {
  LayoutDashboard,
  Package,
  BarChart3,
  History,
  Users,
  Phone,
  HelpCircle,
  Settings,
  ChevronDown,
  MessageCircle,
  LogOut,
} from "lucide-react";
import { useAuth } from "../utils/auth";

export default function Sidebar({ onClose, activePage, setActivePage }) {
  const [expandedMenus, setExpandedMenus] = useState({});
  const { logout } = useAuth();

  const toggleSubmenu = (item) => {
    setExpandedMenus((prev) => ({
      ...prev,
      [item]: !prev[item],
    }));
  };

  const handleItemClick = (itemName, hasSubmenu) => {
    setActivePage(itemName);
    if (hasSubmenu) {
      toggleSubmenu(itemName);
    }
    // Close sidebar on mobile when item is clicked
    if (onClose && typeof window !== "undefined" && window.innerWidth < 1024) {
      onClose();
    }
  };

  const handleLogout = () => {
    logout();
    window.location.href = "/login";
  };

  const navigationItems = [
    { name: "Dashboard", icon: LayoutDashboard, hasSubmenu: false },
    { name: "Inventory", icon: Package, hasSubmenu: false },
    { name: "Analytics", icon: BarChart3, hasSubmenu: false },
    { name: "History", icon: History, hasSubmenu: false },
    { name: "About", icon: Users, hasSubmenu: false },
    { name: "Contact", icon: Phone, hasSubmenu: false },
    { name: "Help", icon: HelpCircle, hasSubmenu: false },
  ];

  return (
    <div className="w-60 bg-[#F3F3F3] dark:bg-[#1A1A1A] flex-shrink-0 flex flex-col h-full">
      {/* Brand Logo */}
      <div className="p-4 flex justify-start items-center">
        {/* --- START: Logo Changed with Border --- */}
        <img
          src="/smartshelflogo.png"
          alt="Smart Shelf Logo"
          className="w-12 h-12 rounded-full border-2 border-[#22C55E]" // <-- ADDED border-2 and border-[#22C55E]
        />
        {/* --- END: Logo Changed with Border --- */}
        <div className="ml-3 flex flex-col justify-center">
          <h2 className="text-lg font-bold text-black dark:text-white font-sora">
            Smart Shelf
          </h2>
          <p className="text-xs text-gray-500 dark:text-gray-400 font-inter">
            IoT Inventory
          </p>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 px-4">
        <div className="space-y-2">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.name;
            const isExpanded = expandedMenus[item.name];

            return (
              <div key={item.name}>
                <button
                  onClick={() => handleItemClick(item.name, item.hasSubmenu)}
                  className={`w-full flex items-center justify-between px-3 py-3 rounded-lg transition-all duration-200 ${
                    isActive
                      ? "bg-white dark:bg-[#262626] border border-[#E4E4E4] dark:border-[#404040] text-black dark:text-white"
                      : "text-black/70 dark:text-white/70 hover:text-black dark:hover:text-white hover:bg-white/50 dark:hover:bg-white/10 active:bg-white/70 dark:active:bg-white/15 active:scale-[0.98]"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon
                      size={20}
                      className={
                        isActive
                          ? "text-black dark:text-white"
                          : "text-black/70 dark:text-white/70"
                      }
                    />
                    <span
                      className={`font-medium text-sm font-plus-jakarta ${
                        isActive
                          ? "text-black dark:text-white"
                          : "text-black/70 dark:text-white/70"
                      }`}
                    >
                      {item.name}
                    </span>
                  </div>
                  {item.hasSubmenu && (
                    <ChevronDown
                      size={16}
                      className={`transition-transform duration-200 ${
                        isExpanded ? "rotate-180" : ""
                      } ${
                        isActive
                          ? "text-black dark:text-white"
                          : "text-black/70 dark:text-white/70"
                      }`}
                    />
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </nav>

      {/* Utility Actions */}
      <div className="p-4 space-y-3">
        {/* Chat Button */}
        <button className="w-10 h-10 bg-white dark:bg-[#262626] rounded-full border border-[#DADADA] dark:border-[#404040] flex items-center justify-center transition-all duration-200 hover:bg-[#F8F8F8] dark:hover:bg-[#2A2A2A] hover:border-[#C0C0C0] dark:hover:border-[#505050] active:bg-[#F0F0F0] dark:active:bg-[#333333] active:scale-95">
          <MessageCircle
            size={18}
            className="text-black/70 dark:text-white/70"
          />
        </button>

        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-3 rounded-lg transition-all duration-200 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 active:scale-[0.98]"
        >
          <LogOut size={20} />
          <span className="font-medium text-sm font-plus-jakarta">Logout</span>
        </button>
      </div>
    </div>
  );
}
