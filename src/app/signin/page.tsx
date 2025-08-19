"use client";

import Link from "next/link";

export default function SignIn() {
  return (
    <div className="relative flex items-center justify-center min-h-screen bg-gradient-to-br from-[#fdf6e3] to-[#f5e6d3] text-gray-900 px-4">
      {/* Wrapper */}
      <div className="relative z-10 flex flex-col items-center w-full">
        {/* Logo */}
        <div className="mb-6 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-[#8b5e3c] tracking-wide">
            Filmz
          </h1>
        </div>

        {/* Sign In Card */}
        <div className="bg-white/90 backdrop-blur-sm p-6 sm:p-8 rounded-2xl shadow-xl border border-[#e6d5b8] w-full max-w-md">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-[#5a3e2b]">
            Sign In
          </h2>

          <form className="flex flex-col space-y-4">
            <input
              type="email"
              placeholder="Email or phone number"
              className="p-3 rounded-lg border border-[#d6c4a6] bg-[#fdfaf5] placeholder-gray-500 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-[#bfa27a] transition"
            />
            <input
              type="password"
              placeholder="Password"
              className="p-3 rounded-lg border border-[#d6c4a6] bg-[#fdfaf5] placeholder-gray-500 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-[#bfa27a] transition"
            />
            <button
              type="submit"
              className="bg-[#bfa27a] hover:bg-[#a68c66] transition p-3 rounded-lg font-semibold text-white text-sm sm:text-base shadow-md"
            >
              Sign In
            </button>
          </form>

          {/* Remember + Help */}
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center text-xs sm:text-sm text-gray-600 mt-3 space-y-2 sm:space-y-0">
            <label className="flex items-center space-x-2">
              <input type="checkbox" className="w-4 h-4 accent-[#bfa27a]" />
              <span>Remember me</span>
            </label>
            <Link href="#" className="hover:underline text-[#8b5e3c]">
              Need help?
            </Link>
          </div>

          {/* Sign Up */}
          <div className="mt-6 text-gray-700 text-sm sm:text-base">
            New here?{" "}
            <Link href="/signup" className="text-[#8b5e3c] hover:underline font-semibold">
              Sign up now
            </Link>
          </div>

          {/* Info Note */}
          <p className="mt-4 text-xs sm:text-sm text-gray-500 leading-snug">
            This page is protected by reCAPTCHA to ensure you're not a bot.{" "}
            <span className="text-[#bfa27a] hover:underline cursor-pointer">
              Learn more.
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
