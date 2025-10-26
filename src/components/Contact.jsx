import { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  MessageSquare,
  Instagram,
  Youtube,
  Github,
  Linkedin,
  Twitter,
  ExternalLink,
} from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      setSubmitStatus("success");
      setIsSubmitting(false);
      setFormData({ name: "", email: "", subject: "", message: "" });

      setTimeout(() => {
        setSubmitStatus(null);
      }, 3000);
    }, 1000);
  };

  const socialLinks = [
    {
      name: "Instagram",
      icon: <Instagram size={24} />,
      url: "https://instagram.com/smartshelf_iot",
      color: "bg-gradient-to-r from-purple-500 to-pink-500",
      description: "Follow our latest updates and behind-the-scenes content",
    },
    {
      name: "YouTube",
      icon: <Youtube size={24} />,
      url: "https://youtube.com/@smartshelf",
      color: "bg-red-500",
      description: "Watch demo videos and technical tutorials",
    },
    {
      name: "GitHub",
      icon: <Github size={24} />,
      url: "https://github.com/smartshelf-iot",
      color: "bg-gray-800 dark:bg-gray-600",
      description: "Explore our open-source code repository",
    },
    {
      name: "LinkedIn",
      icon: <Linkedin size={24} />,
      url: "https://linkedin.com/company/smartshelf-iot",
      color: "bg-blue-600",
      description: "Connect with our team professionally",
    },
    {
      name: "Twitter",
      icon: <Twitter size={24} />,
      url: "https://twitter.com/smartshelf_iot",
      color: "bg-blue-400",
      description: "Follow our latest announcements and tech updates",
    },
    {
      name: "WhatsApp",
      icon: <MessageSquare size={24} />,
      url: "https://wa.me/919876543210",
      color: "bg-green-500",
      description: "Direct message for quick support and queries",
    },
  ];

  const contactInfo = [
    {
      icon: <Mail size={24} />,
      title: "Email Us",
      details: ["info@smartshelf.iot", "support@smartshelf.iot"],
      action: "mailto:info@smartshelf.iot",
    },
    {
      icon: <Phone size={24} />,
      title: "Call Us",
      details: ["+91 79779 35807", "+91 77601 93777"],
      action: "tel:+ 125012501250",
    },
    {
      icon: <MapPin size={24} />,
      title: "Visit Us",
      details: ["Smart Shelf Technologies", "Tech Park, Bangalore, India"],
      action: "https://maps.google.com",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#22C55E] to-[#16A34A] rounded-2xl p-8 text-white">
        <h1 className="text-4xl font-bold mb-4 font-sora">Get In Touch</h1>
        <p className="text-xl opacity-90 font-inter">
          We'd love to hear from you. Send us a message and we'll respond as
          soon as possible.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Contact Form */}
        <div className="bg-white dark:bg-[#1E1E1E] rounded-xl border border-[#E6E6E6] dark:border-[#333333] p-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 font-sora">
            Send a Message
          </h2>

          {submitStatus === "success" && (
            <div className="mb-6 p-4 bg-green-100 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg">
              <p className="text-green-800 dark:text-green-300 font-inter">
                Thank you! Your message has been sent successfully. We'll get
                back to you soon.
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 font-inter">
                  Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-[#262626] text-gray-900 dark:text-white focus:border-[#22C55E] focus:outline-none transition-colors font-inter"
                  placeholder="Your full name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 font-inter">
                  Email *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-[#262626] text-gray-900 dark:text-white focus:border-[#22C55E] focus:outline-none transition-colors font-inter"
                  placeholder="your.email@example.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 font-inter">
                Subject *
              </label>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-[#262626] text-gray-900 dark:text-white focus:border-[#22C55E] focus:outline-none transition-colors font-inter"
                placeholder="What's this about?"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 font-inter">
                Message *
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                required
                rows={5}
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-[#262626] text-gray-900 dark:text-white focus:border-[#22C55E] focus:outline-none transition-colors resize-none font-inter"
                placeholder="Tell us more about your inquiry..."
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-[#22C55E] to-[#16A34A] text-white font-semibold rounded-lg transition-all duration-200 hover:from-[#20C65D] hover:to-[#15803D] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed font-inter"
            >
              {isSubmitting ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  Sending...
                </>
              ) : (
                <>
                  <Send size={20} />
                  Send Message
                </>
              )}
            </button>
          </form>
        </div>

        {/* Contact Information */}
        <div className="space-y-6">
          {/* Contact Details */}
          <div className="bg-white dark:bg-[#1E1E1E] rounded-xl border border-[#E6E6E6] dark:border-[#333333] p-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 font-sora">
              Contact Information
            </h2>
            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <div key={index} className="flex gap-4">
                  <div className="w-12 h-12 bg-[#22C55E]/10 rounded-lg flex items-center justify-center text-[#22C55E] flex-shrink-0">
                    {info.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-2 font-sora">
                      {info.title}
                    </h3>
                    {info.details.map((detail, detailIndex) => (
                      <p
                        key={detailIndex}
                        className="text-gray-600 dark:text-gray-300 font-inter"
                      >
                        {info.action ? (
                          <a
                            href={info.action}
                            className="hover:text-[#22C55E] transition-colors"
                          >
                            {detail}
                          </a>
                        ) : (
                          detail
                        )}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Business Hours */}
          <div className="bg-white dark:bg-[#1E1E1E] rounded-xl border border-[#E6E6E6] dark:border-[#333333] p-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 font-sora">
              Business Hours
            </h2>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-300 font-inter">
                  Monday - Friday
                </span>
                <span className="text-gray-900 dark:text-white font-medium font-inter">
                  9:00 AM - 6:00 PM
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-300 font-inter">
                  Saturday
                </span>
                <span className="text-gray-900 dark:text-white font-medium font-inter">
                  10:00 AM - 4:00 PM
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-300 font-inter">
                  Sunday
                </span>
                <span className="text-red-500 dark:text-red-400 font-medium font-inter">
                  Closed
                </span>
              </div>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-4 font-inter">
              All times are in Indian Standard Time (IST)
            </p>
          </div>
        </div>
      </div>

      {/* Social Media Links */}
      <div className="bg-white dark:bg-[#1E1E1E] rounded-xl border border-[#E6E6E6] dark:border-[#333333] p-8">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 font-sora">
          Connect With Us
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {socialLinks.map((social, index) => (
            <a
              key={index}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 p-6 border border-gray-200 dark:border-gray-600 rounded-lg hover:border-[#22C55E] dark:hover:border-[#22C55E] transition-all duration-200 hover:shadow-lg"
            >
              <div
                className={`w-12 h-12 ${social.color} rounded-lg flex items-center justify-center text-white flex-shrink-0 group-hover:scale-110 transition-transform`}
              >
                {social.icon}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-gray-900 dark:text-white font-sora">
                    {social.name}
                  </h3>
                  <ExternalLink
                    size={14}
                    className="text-gray-400 group-hover:text-[#22C55E] transition-colors"
                  />
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-300 font-inter">
                  {social.description}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* FAQ Section */}
      <div className="bg-white dark:bg-[#1E1E1E] rounded-xl border border-[#E6E6E6] dark:border-[#333333] p-8">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 font-sora">
          Frequently Asked Questions
        </h2>
        <div className="space-y-6">
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2 font-sora">
              How does the Smart Shelf system work?
            </h3>
            <p className="text-gray-600 dark:text-gray-300 font-inter">
              Our system uses RFID technology and weight sensors to
              automatically track products placed on the shelf. Data is sent to
              our cloud platform for real-time monitoring and analytics.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2 font-sora">
              Can I integrate this with my existing inventory system?
            </h3>
            <p className="text-gray-600 dark:text-gray-300 font-inter">
              Yes! Our system provides REST APIs that can be integrated with
              most existing inventory management systems. Contact us for
              specific integration requirements.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2 font-sora">
              What support do you provide?
            </h3>
            <p className="text-gray-600 dark:text-gray-300 font-inter">
              We offer comprehensive support including installation assistance,
              training, and ongoing technical support. Our team is available
              during business hours for immediate assistance.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
