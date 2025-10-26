import { useState, useEffect, useRef } from "react";
import { Search, Bell, MessageCircle, Menu, Clock } from "lucide-react";

export default function Header({ onMenuClick, activePage }) {
  const [searchValue, setSearchValue] = useState("");
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [notifications, setNotifications] = useState([
    { id: 1, message: "Low stock alert: Oil Bottle", type: "warning" },
    { id: 2, message: "Expired product detected", type: "error" },
  ]);
  const [showNotifications, setShowNotifications] = useState(false);
  const notificationRef = useRef(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Close notification dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        notificationRef.current &&
        !notificationRef.current.contains(event.target)
      ) {
        setShowNotifications(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const formatIST = (date) => {
    const istDate = new Date(
      date.toLocaleString("en-US", { timeZone: "Asia/Kolkata" }),
    );
    return {
      date: istDate.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
      time: istDate.toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      }),
    };
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchValue.trim()) {
      // Trigger search in the current active page
      const event = new CustomEvent("globalSearch", {
        detail: { searchTerm: searchValue.trim(), activePage },
      });
      window.dispatchEvent(event);
      console.log(
        "Global search triggered:",
        searchValue,
        "on page:",
        activePage,
      );
      // Show visual feedback
      alert(`Searching for "${searchValue}" in ${activePage}`);
    }
  };

  const handleNotificationClick = () => {
    setShowNotifications(!showNotifications);
  };

  const { date, time } = formatIST(currentTime);

  return (
    <div className="h-16 bg-[#F3F3F3] dark:bg-[#1A1A1A] flex items-center justify-between px-4 md:px-6 flex-shrink-0 relative">
      {/* Left side - Mobile menu button and page title */}
      <div className="flex items-center gap-3">
        {/* Mobile menu button */}
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 rounded-lg transition-all duration-150 hover:bg-[#F5F5F5] dark:hover:bg-[#1E1E1E] active:bg-[#EEEEEE] dark:active:bg-[#2A2A2A] active:scale-95"
        >
          <Menu size={20} className="text-[#4B4B4B] dark:text-[#B0B0B0]" />
        </button>

        <h1 className="text-xl md:text-2xl font-bold text-black dark:text-white tracking-tight font-inter">
          {activePage}
        </h1>
      </div>

      {/* Right side - Search, IST Time and Action buttons */}
      <div className="flex items-center space-x-2 md:space-x-4">
        {/* Search field */}
        <form onSubmit={handleSearch} className="relative hidden md:block">
          <input
            type="text"
            placeholder="Search products…"
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            onFocus={() => setIsSearchFocused(true)}
            onBlur={() => setIsSearchFocused(false)}
            className={`w-[200px] h-10 pl-10 pr-4 rounded-full bg-white dark:bg-[#1E1E1E] border transition-all duration-200 font-inter text-sm text-black dark:text-white placeholder-[#6E6E6E] dark:placeholder-[#888888] placeholder-opacity-80 ${
              isSearchFocused
                ? "border-[#22C55E] dark:border-[#22C55E]"
                : "border-[#E5E5E5] dark:border-[#333333] hover:border-[#D0D0D0] dark:hover:border-[#444444]"
            }`}
          />
          <button
            type="submit"
            className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-[#6E6E6E] dark:text-[#888888] hover:text-[#22C55E] transition-colors"
          >
            <Search size={16} />
          </button>
        </form>

        {/* Mobile search button */}
        <button
          onClick={() => {
            const searchTerm = prompt("Search for products:");
            if (searchTerm) {
              alert(`Searching for: ${searchTerm}`);
              console.log("Mobile search:", searchTerm);
            }
          }}
          className="md:hidden w-10 h-10 rounded-full bg-white dark:bg-[#1E1E1E] border border-[#E5E5E5] dark:border-[#333333] flex items-center justify-center transition-all duration-150 hover:bg-[#F8F8F8] dark:hover:bg-[#262626] hover:border-[#D0D0D0] dark:hover:border-[#444444] active:bg-[#F0F0F0] dark:active:bg-[#2A2A2A] active:scale-95"
        >
          <Search size={18} className="text-[#4B4B4B] dark:text-[#B0B0B0]" />
        </button>

        {/* IST Date and Time */}
        <div className="hidden sm:flex items-center gap-2 px-3 py-2 bg-white dark:bg-[#1E1E1E] border border-[#E5E5E5] dark:border-[#333333] rounded-lg">
          <Clock size={16} className="text-[#22C55E] dark:text-[#22C55E]" />
          <div className="text-xs">
            <div className="text-[#4B4B4B] dark:text-[#B0B0B0] font-semibold font-inter">
              {date}
            </div>
            <div className="text-[#22C55E] dark:text-[#22C55E] font-mono">
              {time}
            </div>
          </div>
        </div>

        {/* Notification Bell */}
        <div className="relative" ref={notificationRef}>
          <button
            onClick={handleNotificationClick}
            className="w-10 h-10 rounded-full bg-white dark:bg-[#1E1E1E] border border-[#E5E5E5] dark:border-[#333333] flex items-center justify-center transition-all duration-150 hover:bg-[#F8F8F8] dark:hover:bg-[#262626] hover:border-[#D0D0D0] dark:hover:border-[#444444] active:bg-[#F0F0F0] dark:active:bg-[#2A2A2A] active:scale-95 relative"
          >
            <Bell size={18} className="text-[#4B4B4B] dark:text-[#B0B0B0]" />
            {/* Notification dot */}
            {notifications.length > 0 && (
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-white dark:border-[#1A1A1A]"></div>
            )}
          </button>

          {/* Notification Dropdown */}
          {showNotifications && (
            <div className="absolute right-0 top-12 w-80 bg-white dark:bg-[#1E1E1E] border border-[#E5E5E5] dark:border-[#333333] rounded-lg shadow-lg z-50">
              <div className="p-4 border-b border-[#E5E5E5] dark:border-[#333333]">
                <h3 className="font-semibold text-gray-900 dark:text-white font-inter">
                  Notifications
                </h3>
              </div>
              <div className="max-h-64 overflow-y-auto">
                {notifications.length === 0 ? (
                  <div className="p-4 text-center text-gray-500 dark:text-gray-400 font-inter">
                    No new notifications
                  </div>
                ) : (
                  notifications.map((notification) => (
                    <div
                      key={notification.id}
                      className="p-4 hover:bg-gray-50 dark:hover:bg-[#262626] border-b border-[#E5E5E5] dark:border-[#333333] last:border-b-0"
                    >
                      <p className="text-sm text-gray-900 dark:text-white font-inter">
                        {notification.message}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 font-inter">
                        Just now
                      </p>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* Message Circle - Hidden on small screens */}
        <button className="hidden sm:flex w-10 h-10 rounded-full bg-white dark:bg-[#1E1E1E] border border-[#E5E5E5] dark:border-[#333333] items-center justify-center transition-all duration-150 hover:bg-[#F8F8F8] dark:hover:bg-[#262626] hover:border-[#D0D0D0] dark:hover:border-[#444444] active:bg-[#F0F0F0] dark:active:bg-[#2A2A2A] active:scale-95">
          <MessageCircle
            size={18}
            className="text-[#4B4B4B] dark:text-[#B0B0B0]"
          />
        </button>

        {/* User Avatar */}
        <div className="relative">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#22C55E] to-[#16A34A] flex items-center justify-center ring-2 ring-white dark:ring-[#333333] transition-all duration-150 hover:ring-[#E0E0E0] dark:hover:ring-[#444444] cursor-pointer">
            <span className="text-white text-sm font-semibold font-inter">
              AS
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
