import { Users, Zap, Shield, Target } from "lucide-react";

export default function About() {
  const teamMembers = [
    {
      id: 1,
      name: "Darsh Shetty",
      role: "Lead IoT Systems Engineer",
      description:
        "Specializes in RFID integration and sensor networks. Led the hardware implementation of the smart shelf system.",
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face",
    },
    {
      id: 2,
      name: "Sahil Topale",
      role: "Software Full Stack Developer",
      description:
        "Built the web dashboard and API integrations. Expert in React and real-time data visualization.",
      image:
        "https://images.unsplash.com/photo-1494790108755-2616b86ba457?w=300&h=300&fit=crop&crop=face",
    },
    {
      id: 3,
      name: "Rushil Raul",
      role: "Data Analytics Specialist",
      description:
        "Designed the analytics algorithms and ThingSpeak integration for inventory insights and predictions.",
      image:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face",
    },
    {
      id: 4,
      name: "Sebin Sebastian",
      role: "Marketing head",
      description:
        "Created the user-friendly interface design and ensured optimal user experience across all platforms.",
      image:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face",
    },
  ];

  const technologies = [
    {
      category: "Hardware",
      items: [
        "Arduino ESP32",
        "MFRC522 RFID Reader",
        "HX711 Load Cell",
        "LCD Display",
        "Buzzer & LED Indicators",
      ],
    },
    {
      category: "Software",
      items: [
        "React.js",
        "ThingSpeak API",
        "Recharts",
        "Tailwind CSS",
        "Node.js",
      ],
    },
    {
      category: "IoT Platform",
      items: [
        "WiFi Connectivity",
        "Real-time Data Sync",
        "Cloud Storage",
        "REST API",
        "Webhooks",
      ],
    },
  ];

  const features = [
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Real-time Monitoring",
      description:
        "Live tracking of inventory levels with instant updates via IoT sensors and RFID technology.",
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Expiry Management",
      description:
        "Automated alerts for expired products with visual and audio notifications on the smart shelf.",
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "Smart Analytics",
      description:
        "Comprehensive data analysis with charts, trends, and predictive insights for better inventory decisions.",
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "User-Friendly Interface",
      description:
        "Intuitive dashboard with dark mode, responsive design, and seamless user experience across devices.",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-[#22C55E] to-[#16A34A] rounded-2xl p-8 text-white">
        <div className="max-w-4xl">
          <h1 className="text-4xl font-bold mb-4 font-sora">
            Smart Shelf IoT Project
          </h1>
          <p className="text-xl opacity-90 font-inter leading-relaxed">
            An innovative IoT-based inventory management system that combines
            RFID technology, weight sensors, and real-time data analytics to
            revolutionize how we track and manage products.
          </p>
        </div>
      </div>

      {/* Project Overview */}
      <div className="bg-white dark:bg-[#1E1E1E] rounded-xl border border-[#E6E6E6] dark:border-[#333333] p-8">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 font-sora">
          Project Overview
        </h2>
        <div className="prose prose-gray dark:prose-invert max-w-none">
          <p className="text-gray-600 dark:text-gray-300 font-inter leading-relaxed mb-4">
            Our Smart Shelf system represents a cutting-edge approach to
            inventory management, utilizing Internet of Things (IoT) technology
            to provide real-time insights into product availability, expiration
            dates, and usage patterns.
          </p>
          <p className="text-gray-600 dark:text-gray-300 font-inter leading-relaxed">
            The system integrates RFID readers, weight sensors, and WiFi
            connectivity with a sophisticated web dashboard that provides
            analytics, alerts, and automated restocking recommendations. Data is
            securely transmitted to ThingSpeak cloud platform for processing and
            storage.
          </p>
        </div>
      </div>

      {/* Key Features */}
      <div className="bg-white dark:bg-[#1E1E1E] rounded-xl border border-[#E6E6E6] dark:border-[#333333] p-8">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 font-sora">
          Key Features
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="flex gap-4 p-6 bg-gray-50 dark:bg-[#262626] rounded-lg"
            >
              <div className="text-[#22C55E] dark:text-[#22C55E] flex-shrink-0">
                {feature.icon}
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 font-sora">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 font-inter">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Technology Stack */}
      <div className="bg-white dark:bg-[#1E1E1E] rounded-xl border border-[#E6E6E6] dark:border-[#333333] p-8">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 font-sora">
          Technology Stack
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {technologies.map((tech, index) => (
            <div
              key={index}
              className="bg-gray-50 dark:bg-[#262626] rounded-lg p-6"
            >
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 font-sora">
                {tech.category}
              </h3>
              <ul className="space-y-2">
                {tech.items.map((item, itemIndex) => (
                  <li
                    key={itemIndex}
                    className="text-gray-600 dark:text-gray-300 font-inter text-sm"
                  >
                    • {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Team Members */}
      <div className="bg-white dark:bg-[#1E1E1E] rounded-xl border border-[#E6E6E6] dark:border-[#333333] p-8">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 font-sora">
          Our Team
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {teamMembers.map((member) => (
            <div key={member.id} className="text-center group">
              <div className="relative mb-4">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-32 h-32 rounded-full mx-auto object-cover border-4 border-gray-200 dark:border-[#333333] group-hover:border-[#22C55E] transition-colors"
                />
                <div className="absolute inset-0 bg-[#22C55E] bg-opacity-0 group-hover:bg-opacity-10 rounded-full transition-all duration-300"></div>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1 font-sora">
                {member.name}
              </h3>
              <p className="text-[#22C55E] dark:text-[#22C55E] font-medium mb-3 font-inter">
                {member.role}
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-300 mb-4 font-inter">
                {member.description}
              </p>
              {/* --- START: Removed Expertise Section --- */}
              {/* This section was removed to fix the error */}
              {/* --- END: Removed Expertise Section --- */}
            </div>
          ))}
        </div>
      </div>

      {/* Project Timeline */}
      <div className="bg-white dark:bg-[#1E1E1E] rounded-xl border border-[#E6E6E6] dark:border-[#333333] p-8">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 font-sora">
          Project Timeline
        </h2>
        <div className="space-y-6">
          <div className="flex gap-4">
            <div className="w-4 h-4 bg-[#22C55E] rounded-full mt-1 flex-shrink-0"></div>
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white font-sora">
                Phase 1: Research & Planning
              </h3>
              <p className="text-gray-600 dark:text-gray-300 font-inter">
                Market research, component selection, and system architecture
                design.
              </p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="w-4 h-4 bg-[#22C55E] rounded-full mt-1 flex-shrink-0"></div>
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white font-sora">
                Phase 2: Hardware Development
              </h3>
              <p className="text-gray-600 dark:text-gray-300 font-inter">
                Arduino programming, RFID integration, and sensor calibration.
              </p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="w-4 h-4 bg-[#22C55E] rounded-full mt-1 flex-shrink-0"></div>
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white font-sora">
                Phase 3: Software Development
              </h3>
              <p className="text-gray-600 dark:text-gray-300 font-inter">
                Web dashboard creation, API development, and data visualization.
              </p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="w-4 h-4 bg-[#F59E0B] rounded-full mt-1 flex-shrink-0"></div>
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white font-sora">
                Phase 4: Testing & Deployment
              </h3>
              <p className="text-gray-600 dark:text-gray-300 font-inter">
                System testing, bug fixes, and final deployment (In Progress).
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Information */}
      <div className="bg-white dark:bg-[#1E1E1E] rounded-xl border border-[#E6E6E6] dark:border-[#333333] p-8">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 font-sora">
          Get In Touch
        </h2>
        <p className="text-gray-600 dark:text-gray-300 font-inter mb-4">
          Interested in learning more about our Smart Shelf IoT project? We'd
          love to hear from you!
        </p>
        <p className="text-gray-600 dark:text-gray-300 font-inter">
          For project inquiries, collaboration opportunities, or technical
          questions, please visit our Contact page or reach out through our
          Support channels.
        </p>
      </div>
    </div>
  );
}
