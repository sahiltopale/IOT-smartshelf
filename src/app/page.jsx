import { useState, useEffect } from "react";
import { useAuth } from "../utils/auth";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import Dashboard from "../components/Dashboard";
import About from "../components/About";
import Contact from "../components/Contact";
import Chatbot from "../components/Chatbot";
import Inventory from "../components/Inventory";
import Analytics from "../components/Analytics";
import History from "../components/History";
import Help from "../components/Help";

export default function HomePage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activePage, setActivePage] = useState("Dashboard");
  const { isAuthenticated, loading } = useAuth();

  useEffect(() => {
    // Redirect to login if not authenticated
    if (!loading && !isAuthenticated) {
      window.location.href = "/login";
    }
  }, [isAuthenticated, loading]);

  const renderPage = () => {
    switch (activePage) {
      case "Dashboard":
        return <Dashboard />;
      case "Inventory":
        return <Inventory />;
      case "Analytics":
        return <Analytics />;
      case "History":
        return <History />;
      case "About":
        return <About />;
      case "Contact":
        return <Contact />;
      case "Help":
        return <Help />;
      default:
        return <Dashboard />;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F3F3F3] dark:bg-[#0A0A0A] flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-[#22C55E]"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null; // Will redirect to login
  }

  return (
    <div className="flex h-screen bg-[#F3F3F3] dark:bg-[#0A0A0A]">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 dark:bg-black dark:bg-opacity-70 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar - Responsive: hidden on mobile, toggleable via overlay */}
      <div
        className={`
        fixed lg:static inset-y-0 left-0 z-50 lg:z-auto
        transform ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
        lg:translate-x-0 transition-transform duration-300 ease-in-out
      `}
      >
        <Sidebar
          onClose={() => setSidebarOpen(false)}
          activePage={activePage}
          setActivePage={setActivePage}
        />
      </div>

      {/* Main content area - Takes remaining width, contains header and main sections */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header - Fixed top bar spanning full width of main content area */}
        <Header
          onMenuClick={() => setSidebarOpen(true)}
          activePage={activePage}
        />

        {/* Content area below header - Scrollable, contains main dashboard sections */}
        <div className="flex-1 overflow-y-auto">
          <div className="p-4 md:p-8">{renderPage()}</div>
        </div>
      </div>

      {/* Chatbot - Fixed position */}
      <Chatbot />
    </div>
  );
}
