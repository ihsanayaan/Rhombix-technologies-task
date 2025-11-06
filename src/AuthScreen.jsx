import { useState, useEffect } from "react";
import { FcGoogle } from "react-icons/fc";
import { FaFacebook } from "react-icons/fa";
import { motion } from "framer-motion";
import { Eye, EyeOff } from "lucide-react"; // 👁️ Icons for show/hide password

export default function AuthScreen() {
  const [isLogin, setIsLogin] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);

  // Dark Mode toggle
  useEffect(() => {
    if (darkMode) document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
  }, [darkMode]);

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4 transition-colors duration-500
      bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 dark:from-gray-900 dark:via-gray-800 dark:to-black"
    >
      {/* 🌙 Dark Mode Button */}
      <button
        onClick={() => setDarkMode(!darkMode)}
        className="absolute top-5 right-5 p-2 bg-white/20 dark:bg-gray-700 rounded-full border border-white/30 dark:border-gray-600 hover:scale-105 transition"
      >
        {darkMode ? (
          <span className="text-yellow-400 text-lg">☀️</span>
        ) : (
          <span className="text-white text-lg">🌙</span>
        )}
      </button>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-sm bg-white/10 dark:bg-gray-800/40 backdrop-blur-lg p-8 rounded-2xl shadow-2xl border border-white/20 dark:border-gray-700"
      >
        {/* Title */}
        <motion.h1
          key={isLogin ? "login" : "signup"}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-2xl font-bold text-center text-white dark:text-gray-100"
        >
          {isLogin ? "Welcome Back 👋" : "Create Account"}
        </motion.h1>

        <p className="text-white/70 dark:text-gray-400 text-center mt-1 mb-6">
          {isLogin
            ? "Login to continue your journey."
            : "Sign up to get started."}
        </p>

        {/* Input Fields */}
        <div className="space-y-3">
          {!isLogin && (
            <input
              type="text"
              placeholder="Full Name"
              className="w-full p-3 bg-white/20 dark:bg-gray-700/40 border border-white/30 dark:border-gray-600 rounded-lg text-white placeholder-white/60 focus:outline-none focus:border-pink-400"
            />
          )}

          <input
            type="email"
            placeholder="Email Address"
            className="w-full p-3 bg-white/20 dark:bg-gray-700/40 border border-white/30 dark:border-gray-600 rounded-lg text-white placeholder-white/60 focus:outline-none focus:border-pink-400"
          />

          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              className="w-full p-3 pr-10 bg-white/20 dark:bg-gray-700/40 border border-white/30 dark:border-gray-600 rounded-lg text-white placeholder-white/60 focus:outline-none focus:border-pink-400"
            />
           <button
  type="button"
  className="absolute right-3 top-3 text-gray-300 dark:text-gray-400 hover:text-gray-200 dark:hover:text-gray-100 transition"
  onClick={() => setShowPassword(!showPassword)}
>
  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
</button>

          </div>
        </div>

        {/* Remember Me + Forgot Password */}
        {isLogin && (
          <div className="flex items-center justify-between text-sm text-white/80 dark:text-gray-300 mt-2 mb-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={remember}
                onChange={() => setRemember(!remember)}
                className="w-4 h-4 text-pink-400 rounded border-gray-400 focus:ring-pink-500"
              />
              Remember me
            </label>
            <p className="text-pink-200 dark:text-pink-400 hover:underline cursor-pointer">
              Forgot Password?
            </p>
          </div>
        )}

        {/* Main Button */}
        <motion.button
          whileTap={{ scale: 0.97 }}
          className="w-full bg-pink-500 dark:bg-pink-600 text-white py-3 rounded-lg font-semibold mt-4 hover:bg-pink-600 dark:hover:bg-pink-700 transition"
        >
          {isLogin ? "Login" : "Sign Up"}
        </motion.button>

        {/* Divider */}
        <div className="my-5 flex items-center justify-center gap-2 text-white/70 dark:text-gray-400">
          <span className="h-px w-16 bg-white/30 dark:bg-gray-600"></span>
          Or continue with
          <span className="h-px w-16 bg-white/30 dark:bg-gray-600"></span>
        </div>

        {/* Social Login */}
       <div className="flex justify-center gap-4 mb-4">
  <button className="p-3 bg-white/20 dark:bg-gray-700/40 border border-white/40 dark:border-gray-600 rounded-full hover:bg-white/30 dark:hover:bg-gray-600 transition">
    <FcGoogle className="w-5 h-5" />
  </button>
  <button className="p-3 bg-white/20 dark:bg-gray-700/40 border border-white/40 dark:border-gray-600 rounded-full hover:bg-white/30 dark:hover:bg-gray-600 transition">
    <FaFacebook className="w-5 h-5 text-blue-500" />
  </button>
</div>

        {/* Toggle Login/Signup */}
        <p className="text-center text-sm text-white/80 dark:text-gray-300">
          {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
          <span
            className="text-pink-300 dark:text-pink-400 font-medium cursor-pointer hover:underline"
            onClick={() => setIsLogin(!isLogin)}
          >
            {isLogin ? "Sign Up" : "Login"}
          </span>
        </p>
      </motion.div>
    </div>
  );
}
