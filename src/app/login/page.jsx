import { useState } from "react";
import { useAuth } from "../../utils/auth";
import { Eye, EyeOff, Lock, Mail } from "lucide-react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const result = await login(email, password);
      if (!result.success) {
        setError(result.error);
      } else {
        window.location.href = "/";
      }
    } catch (err) {
      setError("An unexpected error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0A0A0A] via-[#1A1A1A] to-[#2A2A2A] flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo and Header */}
        <div className="text-center mb-8">
          <img
            src="/smartshelflogo.png"
            alt="Smart Shelf Logo"
            className="w-16 h-16 mx-auto mb-4 rounded-2xl"
          />
          <h1 className="text-3xl font-bold text-white mb-2 font-sora">
            Smart Shelf
          </h1>
          <p className="text-gray-400 font-inter">
            Smart IoT Inventory Management System
          </p>
        </div>

        {/* Login Form */}
        <div className="bg-[#1E1E1E] rounded-2xl border border-[#333333] p-8 shadow-2xl">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-white mb-2 font-sora">
              Welcome Back!
            </h2>
            <p className="text-gray-400 font-inter">Sign in to your account</p>
          </div>

          {/* --- START: Removed Demo Credentials Info --- */}
          {/*
          <div className="bg-[#262626] border border-[#404040] rounded-lg p-4 mb-6">
            <p className="text-sm text-gray-300 mb-2 font-inter">
              Demo Credentials:
            </p>
            <p className="text-xs text-gray-400 font-mono">
              admin@smartshelf.com
            </p>
            <p className="text-xs text-gray-400 font-mono">admin123</p>
          </div>
          */}
          {/* --- END: Removed Demo Credentials Info --- */}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email Field */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2 font-inter">
                Email Address
              </label>
              <div className="relative">
                <Mail
                  size={20}
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full pl-10 pr-4 py-3 bg-[#262626] border border-[#404040] rounded-lg text-white placeholder-gray-500 focus:border-[#22C55E] focus:outline-none transition-colors font-inter"
                  placeholder="Enter your email"
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2 font-inter">
                Password
              </label>
              <div className="relative">
                <Lock
                  size={20}
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full pl-10 pr-12 py-3 bg-[#262626] border border-[#404040] rounded-lg text-white placeholder-gray-500 focus:border-[#22C55E] focus:outline-none transition-colors font-inter"
                  placeholder="Enter your password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-300 transition-colors"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="bg-red-900/20 border border-red-500/20 rounded-lg p-3">
                <p className="text-red-400 text-sm font-inter">{error}</p>
              </div>
            )}

            {/* Login Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-gradient-to-r from-[#22C55E] to-[#16A34A] text-white font-semibold rounded-lg transition-all duration-200 hover:from-[#20C65D] hover:to-[#15803D] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed font-inter"
            >
              {loading ? "Signing In..." : "Sign In"}
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-[#333333]">
            <p className="text-center text-gray-400 text-sm font-inter">
              IoT-based Smart Inventory Management
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-8">
          <p className="text-gray-500 text-sm font-inter">
            © 2025 Smart Shelf. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
}
