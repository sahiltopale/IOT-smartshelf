import { useState } from "react";
import { 
  Search, 
  ChevronDown, 
  ChevronRight, 
  BookOpen, 
  HelpCircle, 
  Lightbulb,
  Settings,
  Smartphone,
  Wifi,
  Database,
  BarChart3,
  Mail
} from "lucide-react";

export default function Help() {
  const [searchTerm, setSearchTerm] = useState("");
  const [expandedSection, setExpandedSection] = useState(null);
  const [activeCategory, setActiveCategory] = useState("getting-started");

  const helpCategories = [
    { id: "getting-started", name: "Getting Started", icon: <BookOpen size={20} /> },
    { id: "hardware", name: "Hardware Setup", icon: <Settings size={20} /> },
    { id: "mobile", name: "Mobile App", icon: <Smartphone size={20} /> },
    { id: "connectivity", name: "Connectivity", icon: <Wifi size={20} /> },
    { id: "data", name: "Data & Analytics", icon: <BarChart3 size={20} /> },
    { id: "troubleshooting", name: "Troubleshooting", icon: <HelpCircle size={20} /> }
  ];

  const helpContent = {
    "getting-started": [
      {
        title: "Welcome to Smart Shelf",
        content: `Smart Shelf is an IoT-based inventory management system that automatically tracks products using RFID technology and weight sensors. This guide will help you get started with your Smart Shelf system.`
      },
      {
        title: "System Overview",
        content: `Your Smart Shelf consists of:
• Arduino ESP32 microcontroller
• MFRC522 RFID reader
• HX711 load cell (weight sensor)
• LCD display
• WiFi connectivity
• Web dashboard (this application)`
      },
      {
        title: "Quick Start Guide",
        content: `1. Ensure your Smart Shelf is connected to WiFi
2. Place RFID-tagged products on the shelf
3. View real-time data in this dashboard
4. Monitor inventory levels and alerts
5. Access analytics and history reports`
      },
      {
        title: "Login Information",
        content: `Demo Credentials:
• Email: admin@smartshelf.com
• Password: admin123

These credentials provide access to the full dashboard functionality.`
      }
    ],
    "hardware": [
      {
        title: "RFID System",
        content: `The MFRC522 RFID reader detects products with RFID tags. Ensure:
• RFID tags are properly attached to products
• Tags are within 3cm of the reader for detection
• Each product has a unique RFID tag`
      },
      {
        title: "Weight Sensor Calibration",
        content: `The HX711 load cell measures product weight:
• Calibration factor is set to -458.0
• Place known weights to verify accuracy
• Tare the scale when empty for best results`
      },
      {
        title: "LCD Display",
        content: `The 16x2 LCD shows:
• Welcome message on startup
• Product information when scanned
• Expiry status and warnings
• Weight measurements`
      },
      {
        title: "Power and Connections",
        content: `Pin Configuration:
• RST_PIN: 22
• SS_PIN: 21
• LED_PIN: 27
• BUZZER_PIN: 14
• DT_PIN: 32 (Load cell)
• SCK_PIN: 33 (Load cell)
• I2C: SDA=25, SCL=26 (LCD)`
      }
    ],
    "mobile": [
      {
        title: "Mobile Compatibility",
        content: `The Smart Shelf dashboard is fully responsive and works on:
• iOS devices (iPhone, iPad)
• Android devices
• Desktop browsers
• Tablet devices`
      },
      {
        title: "Mobile Features",
        content: `Mobile-optimized features include:
• Touch-friendly navigation
• Responsive charts and graphs
• Mobile search functionality
• Optimized data tables
• Real-time notifications`
      },
      {
        title: "Installation",
        content: `To access on mobile:
1. Open your mobile browser
2. Navigate to the dashboard URL
3. Add to home screen for quick access
4. Enable notifications if prompted`
      }
    ],
    "connectivity": [
      {
        title: "WiFi Setup",
        content: `WiFi Configuration:
• SSID: Configure in Arduino code
• Password: Set in Arduino code
• Ensure 2.4GHz network compatibility
• Check signal strength near shelf location`
      },
      {
        title: "ThingSpeak Integration",
        content: `Data is sent to ThingSpeak cloud:
• Channel ID: 3094557
• Write API Key: Configured in Arduino
• Read API Key: SV6HEFSFMRVB6OEB
• Data updates every scan`
      },
      {
        title: "Network Requirements",
        content: `For optimal performance:
• Stable internet connection
• Open ports for HTTPS (443)
• Low latency network preferred
• Firewall exceptions if needed`
      },
      {
        title: "Connection Troubleshooting",
        content: `If experiencing connectivity issues:
• Check WiFi credentials in code
• Verify network signal strength
• Restart the Arduino device
• Check ThingSpeak API limits`
      }
    ],
    "data": [
      {
        title: "Data Fields",
        content: `Each scan sends 6 data fields:
• Field 1: Product name
• Field 2: Quantity
• Field 3: Expiry status (0/1)
• Field 4: RFID UID
• Field 5: Expiry date
• Field 6: Weight in kg`
      },
      {
        title: "Analytics Dashboard",
        content: `The Analytics page provides:
• Activity trends over time
• Product usage distribution
• Hourly activity patterns
• Weight trend analysis
• Performance metrics table`
      },
      {
        title: "Historical Data",
        content: `Access complete scan history:
• Sortable by timestamp, product, quantity
• Filterable by product and action type
• Exportable to CSV format
• Detailed view for each entry`
      },
      {
        title: "Real-time Updates",
        content: `Dashboard updates automatically:
• Every 30 seconds for new data
• Instant alerts for low stock
• Real-time IST time display
• Live inventory status`
      }
    ],
    "troubleshooting": [
      {
        title: "Common Issues",
        content: `Product not detected:
• Check RFID tag placement
• Ensure tag is within range
• Verify tag is not damaged
• Check RFID reader connections`
      },
      {
        title: "Weight Sensor Issues",
        content: `Incorrect weight readings:
• Re-calibrate the load cell
• Check for loose connections
• Ensure shelf is level
• Remove any interference`
      },
      {
        title: "Dashboard Loading Issues",
        content: `If dashboard won't load:
• Check internet connection
• Clear browser cache
• Try different browser
• Verify ThingSpeak API status`
      },
      {
        title: "Data Not Updating",
        content: `If data seems stale:
• Check Arduino WiFi connection
• Verify ThingSpeak API limits
• Restart the Arduino device
• Check system time settings`
      },
      {
        title: "Login Problems",
        content: `Cannot log in:
• Use correct demo credentials
• Clear browser cookies
• Try incognito/private mode
• Check for typos in email/password`
      }
    ]
  };

  const filteredContent = helpContent[activeCategory]?.filter(item =>
    item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.content.toLowerCase().includes(searchTerm.toLowerCase())
  ) || [];

  const quickActions = [
    {
      title: "Contact Support",
      description: "Get help from our team",
      icon: <Mail size={24} />,
      action: "Go to Contact page for support options",
      color: "bg-blue-500"
    },
    {
      title: "System Status",
      description: "Check if everything is working",
      icon: <Settings size={24} />,
      action: "View Dashboard for real-time status",
      color: "bg-green-500"
    },
    {
      title: "View Analytics",
      description: "Understand your data",
      icon: <BarChart3 size={24} />,
      action: "Visit Analytics page for insights",
      color: "bg-purple-500"
    },
    {
      title: "Best Practices",
      description: "Tips for optimal usage",
      icon: <Lightbulb size={24} />,
      action: "Follow hardware setup guidelines",
      color: "bg-orange-500"
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#22C55E] to-[#16A34A] rounded-2xl p-8 text-white">
        <h1 className="text-4xl font-bold mb-4 font-sora">Help & Documentation</h1>
        <p className="text-xl opacity-90 font-inter">
          Everything you need to know about your Smart Shelf IoT system
        </p>
      </div>

      {/* Search */}
      <div className="bg-white dark:bg-[#1E1E1E] rounded-xl border border-[#E6E6E6] dark:border-[#333333] p-6">
        <div className="relative">
          <Search size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search help articles..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-[#262626] text-gray-900 dark:text-white focus:border-[#22C55E] focus:outline-none font-inter"
          />
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {quickActions.map((action, index) => (
          <div key={index} className="bg-white dark:bg-[#1E1E1E] rounded-xl border border-[#E6E6E6] dark:border-[#333333] p-6 hover:shadow-lg transition-all duration-200">
            <div className="flex items-center gap-4">
              <div className={`w-12 h-12 ${action.color} rounded-lg flex items-center justify-center text-white`}>
                {action.icon}
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white font-sora">{action.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 font-inter">{action.description}</p>
                <p className="text-xs text-[#22C55E] mt-1 font-inter">{action.action}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Categories Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white dark:bg-[#1E1E1E] rounded-xl border border-[#E6E6E6] dark:border-[#333333] p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 font-sora">Categories</h3>
            <div className="space-y-2">
              {helpCategories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg transition-all duration-200 text-left font-inter ${
                    activeCategory === category.id
                      ? "bg-[#22C55E] text-white"
                      : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-[#262626]"
                  }`}
                >
                  {category.icon}
                  <span>{category.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="lg:col-span-3">
          <div className="bg-white dark:bg-[#1E1E1E] rounded-xl border border-[#E6E6E6] dark:border-[#333333] overflow-hidden">
            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white font-sora">
                {helpCategories.find(cat => cat.id === activeCategory)?.name}
              </h2>
            </div>

            {filteredContent.length === 0 ? (
              <div className="p-8 text-center">
                <HelpCircle size={48} className="mx-auto text-gray-400 mb-4" />
                <p className="text-gray-600 dark:text-gray-400 font-inter">
                  {searchTerm ? "No help articles match your search" : "No articles found"}
                </p>
              </div>
            ) : (
              <div className="divide-y divide-gray-200 dark:divide-gray-700">
                {filteredContent.map((item, index) => (
                  <div key={index} className="p-6">
                    <button
                      onClick={() => setExpandedSection(expandedSection === index ? null : index)}
                      className="w-full flex items-center justify-between text-left"
                    >
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white font-sora">
                        {item.title}
                      </h3>
                      {expandedSection === index ? (
                        <ChevronDown size={20} className="text-gray-500" />
                      ) : (
                        <ChevronRight size={20} className="text-gray-500" />
                      )}
                    </button>
                    
                    {expandedSection === index && (
                      <div className="mt-4 text-gray-700 dark:text-gray-300 font-inter">
                        <div className="whitespace-pre-line leading-relaxed">
                          {item.content}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Need More Help */}
      <div className="bg-white dark:bg-[#1E1E1E] rounded-xl border border-[#E6E6E6] dark:border-[#333333] p-8">
        <div className="text-center">
          <HelpCircle size={48} className="mx-auto text-[#22C55E] mb-4" />
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 font-sora">Need More Help?</h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6 font-inter">
            Can't find what you're looking for? Our support team is here to help.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-6 py-3 bg-[#22C55E] text-white rounded-lg hover:bg-[#16A34A] transition-colors font-inter">
              Contact Support
            </button>
            <button className="px-6 py-3 bg-gray-100 dark:bg-[#262626] text-gray-900 dark:text-white rounded-lg hover:bg-gray-200 dark:hover:bg-[#333333] transition-colors font-inter">
              Try the Chatbot
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}