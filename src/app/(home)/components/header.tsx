//@ts-nocheck
'use client'

import { useEffect, useRef, useState } from "react";
import { useTheme } from "@/app/Providers";
import { Switch } from "@radix-ui/themes";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Header() {
  const { isDarkTheme, setIsDarkTheme } = useTheme();
  const [searchQuery, setSearchQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const router = useRouter();
  const inputRef = useRef(null);

  useEffect(() => {
    const fetchSuggestions = async () => {
      if (searchQuery.length < 2) {
        setSuggestions([]);
        return;
      }
      const res = await fetch(`https://www.omdbapi.com/?apikey=a8e22860&s=${searchQuery}`);
      const data = await res.json();
      setSuggestions(data.Search || []);
    };

    const debounce = setTimeout(fetchSuggestions, 300);
    return () => clearTimeout(debounce);
  }, [searchQuery]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${searchQuery}`);
      setShowSuggestions(false);
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md  text-white border-b border-gray-800">
      {/* Desktop Navbar */}
      <div className="  hidden md:flex items-center justify-between px-10 py-4">
        {/* Logo */}
        <Link href={"/"}>
          <h1 className="text-3xl font-extrabold tracking-wide bg-gradient-to-r from-[#bfa27a] to-[#8b5e3c] bg-clip-text text-transparent hover:scale-105 transition-transform duration-300">Filmz</h1>
        </Link>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="relative w-1/2">
          <input
            ref={inputRef}
            type="text"
            placeholder="Search movies..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setShowSuggestions(true);
            }}
            onFocus={() => setShowSuggestions(true)}
            onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
            className="w-full px-5 py-3 rounded-full bg-gray-900 text-white placeholder-gray-400 
                       focus:outline-none focus:ring-2 focus:ring-[#bfa27a] transition-all"
          />
          {showSuggestions && suggestions.length > 0 && (
            <ul className="absolute z-20 w-full bg-gray-900 text-white rounded-xl shadow-lg mt-2 max-h-72 overflow-y-auto animate-fade-in">
              {suggestions.map((movie) => (
                <li key={movie.imdbID}>
                  <Link
                    href={`/movie/${movie.imdbID}`}
                    className="block px-4 py-2 hover:bg-gray-700 rounded-lg transition-colors"
                  >
                    {movie.Title} ({movie.Year})
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </form>

        {/* Actions */}
        <div className="flex gap-5 items-center">
          <Switch
            checked={isDarkTheme}
            onCheckedChange={() => setIsDarkTheme((prev) => !prev)}
            className="scale-125"
          />

          <Link href="/profile">
            <button className="px-5 py-2 bg-gray-800 rounded-full hover:bg-gray-700 transition">
              Profile
            </button>
          </Link>

          <Link href="/signin">
            <button
              className="px-6 py-2 bg-[#bfa27a] text-white rounded-full font-semibold shadow-md 
             hover:bg-[#a68c66] transition-colors"
            >
              SignIn
            </button>

          </Link>
        </div>
      </div>

      {/* Mobile Navbar */}
      <div className="md:hidden">
        <div className="flex items-center justify-between px-5 py-3">
          <Link href={"/"}>

          </Link>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 rounded hover:bg-gray-800"
          >
            <svg
              className="w-7 h-7"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d={
                  isMobileMenuOpen
                    ? "M6 18L18 6M6 6l12 12"
                    : "M4 6h16M4 12h16M4 18h16"
                }
              />
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`overflow-hidden transition-all duration-300 ${isMobileMenuOpen ? "max-h-screen" : "max-h-0"}`}>
          <div className="px-5 pb-5 space-y-5">
            {/* Mobile Search */}
            <form onSubmit={handleSearch} className="relative">
              <input
                type="text"
                placeholder="Search movies..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setShowSuggestions(true);
                }}
                onFocus={() => setShowSuggestions(true)}
                onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                className="w-full px-4 py-2 rounded-full bg-gray-900 text-white placeholder-gray-400 
                           focus:outline-none focus:ring-2 focus:ring-[#bfa27a] transition"
              />
              {showSuggestions && suggestions.length > 0 && (
                <ul className="absolute z-20 w-full bg-gray-900 text-white rounded-xl shadow-lg mt-2 max-h-72 overflow-y-auto animate-fade-in">
                  {suggestions.map((movie) => (
                    <li key={movie.imdbID}>
                      <Link
                        href={`/movie/${movie.imdbID}`}
                        className="block px-4 py-2 hover:bg-[#a68c66] rounded-lg transition-colors"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {movie.Title} ({movie.Year})
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </form>

            {/* Mobile Actions */}
            <div className="flex items-center justify-between">
              <span className="text-sm">Dark Mode</span>
              <Switch
                checked={isDarkTheme}
                onCheckedChange={() => setIsDarkTheme((prev) => !prev)}
              />
            </div>

            <Link href="/profile" onClick={() => setIsMobileMenuOpen(false)}>
              <button className="w-full px-5 py-2 bg-gray-800 rounded-full hover:bg-gray-700 text-left transition">
                Profile
              </button>
            </Link>

            <Link href={"/signin"}>
              <button
                className="w-full px-5 py-2 bg-[#bfa27a] rounded-full font-semibold hover:bg-[#a68c66] text-left transition"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Sign In
              </button>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
