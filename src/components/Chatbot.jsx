import { useState, useRef, useEffect, useCallback } from "react";
import { MessageCircle, X, Send, Bot, User, Loader } from "lucide-react";
import { Link, useNavigate } from "react-router-dom"; // 🧠 added
import useHandleStreamResponse from "../utils/useHandleStreamResponse";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

// ✅ 50 FAQs with Instant Answers
const faqs = {
  "what is smart shelf?":
    "Smart Shelf is an IoT-based inventory management system that tracks products using **RFID** and **weight sensors (HX711)**, displaying data on a web dashboard.",
  "what pages are there?":
    "Our app has a **Dashboard**, **Inventory**, **Analytics**, **History**, **About**, and **Contact** pages.",
  "how does smart shelf work?":
    "Smart Shelf uses **RFID (MFRC522)** to detect item presence and **weight sensors (HX711)** to monitor quantity, all connected via an **ESP32** to the cloud.",
  "what is shown on the dashboard?":
    "The dashboard shows **total products**, **active items**, **expired items**, and **low-stock alerts** in real time.",

  // 🧠 Navigation commands
  "go to dashboard": "Sure! [Click here to go to Dashboard](/)",
  "go to inventory": "Sure! [Click here to go to Inventory](/inventory)",
  "go to analytics": "Sure! [Click here to go to Analytics](/analytics)",
  "go to history": "Sure! [Click here to go to History](/history)",
  "go to about": "Sure! [Click here to go to About](/about)",
  "go to contact": "Sure! [Click here to go to Contact](/contact)",

  "what sensors are used?":
    "We use **RFID (MFRC522)** for identification and **HX711 with load cell** for weight measurement.",
  "what microcontroller is used?": "We use an **ESP32** as the master node.",
  "what is rfid?":
    "RFID stands for **Radio Frequency Identification**. It uses tags and a reader (MFRC522) to detect items.",
  "what is hx711?":
    "HX711 is a **weight sensor amplifier** module used with load cells to measure product weight accurately.",
  "what is esp32?":
    "ESP32 is a **WiFi and Bluetooth-enabled microcontroller** used to connect hardware data to the web app.",
  // ... (keep rest unchanged)
};

// Mock data for dashboard preview
const MOCK_DATA = {
  totalProducts: 2,
  activeItems: 1,
  expiredItems: 1,
  lowStockItems: [{ name: "Oil Bottle", quantity: 1, expires: "2025-09-06" }],
};

export default function Chatbot({ dashboardData = MOCK_DATA }) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Hi! I'm your Smart Shelf AI assistant 🤖. I can help you with inventory, sensors, navigation, and troubleshooting. What would you like to know?",
    },
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [streamingMessage, setStreamingMessage] = useState("");
  const messagesEndRef = useRef(null);
  const navigate = useNavigate(); // 🧠 added

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, streamingMessage]);

  const handleFinish = useCallback((message) => {
    setMessages((prev) => [...prev, { role: "assistant", content: message }]);
    setStreamingMessage("");
    setIsLoading(false);
  }, []);

  const handleStreamResponse = useHandleStreamResponse({
    onChunk: setStreamingMessage,
    onFinish: handleFinish,
  });

  const handleSubmit = async (e, messageOverride) => {
    if (e) e.preventDefault();

    const messageContent = (messageOverride || inputMessage).trim();
    if (!messageContent || isLoading) return;

    const userMessage = { role: "user", content: messageContent };
    const updatedMessages = [...messages, userMessage];

    setMessages(updatedMessages);
    setInputMessage("");
    setIsLoading(true);

    // ✅ Check for an instant FAQ answer first
    const faqAnswer = faqs[messageContent.toLowerCase()];
    if (faqAnswer) {
      // 🧠 auto navigate when “go to …” command detected
      if (faqAnswer.includes("Click here to go to")) {
        const path = faqAnswer.match(/\((.*?)\)/)?.[1];
        if (path) setTimeout(() => navigate(path), 1200);
      }

      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: faqAnswer },
      ]);
      setIsLoading(false);
      return;
    }

    // 🔄 Fallback to AI API if not an FAQ
    try {
      const systemMessage = {
        role: "system",
        content: `You are a helpful AI for Smart Shelf inventory system. Use live data and navigation links in answers.`,
      };

      const response = await fetch("/integrations/chat-gpt/conversationgpt4", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [systemMessage, ...updatedMessages.slice(-10)],
          stream: true,
        }),
      });

      if (!response.ok)
        throw new Error(`API request failed: ${response.status}`);
      handleStreamResponse(response);
    } catch (error) {
      console.error("Chat error:", error);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "I’m having trouble connecting right now. Please try again shortly.",
        },
      ]);
      setIsLoading(false);
    }
  };

  const suggestionQuestions = [
    "What item is low on stock?",
    "How many active items do I have?",
    "Take me to my inventory list",
    "How do I troubleshoot RFID issues?",
    "Explain my analytics dashboard",
  ];

  const handleSuggestionClick = (question) => handleSubmit(null, question);
  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 bg-gradient-to-r from-[#22C55E] to-[#16A34A] rounded-full shadow-lg hover:scale-105 text-white flex items-center justify-center transition"
      >
        {dashboardData.lowStockItems.length > 0 && !isOpen && (
          <span className="absolute top-0 right-0 w-3 h-3 bg-red-500 rounded-full border-2 border-white" />
        )}
        {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
      </button>

      {isOpen && (
        <div className="absolute bottom-16 right-0 w-96 h-[500px] bg-white dark:bg-[#1E1E1E] border border-[#333] rounded-2xl shadow-2xl flex flex-col overflow-hidden">
          <div className="bg-gradient-to-r from-[#22C55E] to-[#16A34A] p-4 text-white">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                <Bot size={18} />
              </div>
              <div>
                <h3 className="font-semibold font-sora">Smart Shelf AI</h3>
                <p className="text-xs opacity-90 font-inter">
                  Your IoT assistant
                </p>
              </div>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50 dark:bg-[#0A0A0A]">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex gap-3 ${
                  message.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                {message.role === "assistant" && (
                  <div className="w-7 h-7 bg-[#22C55E] rounded-full flex items-center justify-center mt-1">
                    <Bot size={14} className="text-white" />
                  </div>
                )}
                <div
                  className={`max-w-[280px] p-3 rounded-2xl text-sm ${
                    message.role === "user"
                      ? "bg-[#22C55E] text-white ml-auto"
                      : "bg-white dark:bg-[#262626] text-gray-900 dark:text-white border"
                  }`}
                >
                  <ReactMarkdown
                    remarkPlugins={[remarkGfm]}
                    components={{
                      a: ({ href, children }) => (
                        <Link
                          to={href}
                          className="text-[#22C55E] hover:underline font-medium"
                        >
                          {children}
                        </Link>
                      ),
                    }}
                  >
                    {message.content}
                  </ReactMarkdown>
                </div>
                {message.role === "user" && (
                  <div className="w-7 h-7 bg-gradient-to-r from-[#22C55E] to-[#16A34A] rounded-full flex items-center justify-center mt-1">
                    <User size={14} className="text-white" />
                  </div>
                )}
              </div>
            ))}
            {streamingMessage && (
              <div className="flex gap-3 justify-start">
                <div className="w-7 h-7 bg-[#22C55E] rounded-full flex items-center justify-center mt-1">
                  <Bot size={14} className="text-white" />
                </div>
                <div className="max-w-[280px] p-3 rounded-2xl bg-white dark:bg-[#262626] border text-sm">
                  <ReactMarkdown
                    remarkPlugins={[remarkGfm]}
                    components={{
                      a: ({ href, children }) => (
                        <Link
                          to={href}
                          className="text-[#22C55E] hover:underline font-medium"
                        >
                          {children}
                        </Link>
                      ),
                    }}
                  >
                    {streamingMessage}
                  </ReactMarkdown>
                  <span className="inline-block w-2 h-4 bg-[#22C55E] ml-1 animate-pulse" />
                </div>
              </div>
            )}
            {isLoading && !streamingMessage && (
              <div className="flex gap-3 justify-start">
                <Loader size={16} className="animate-spin text-[#22C55E]" />
                <span className="text-sm text-gray-400">Thinking...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="p-4 border-t dark:border-[#333]">
            <form onSubmit={handleSubmit} className="flex gap-2">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask about your Smart Shelf..."
                disabled={isLoading}
                className="flex-1 p-3 bg-gray-100 dark:bg-[#262626] border rounded-xl focus:border-[#22C55E] text-sm"
              />
              <button
                type="submit"
                disabled={!inputMessage.trim() || isLoading}
                className="p-3 bg-[#22C55E] text-white rounded-xl hover:bg-[#16A34A]"
              >
                <Send size={16} />
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
