'use client';

import Link from "next/link";
import { useFavorites } from "@/app/Providers";
import { Heart, Flame, Search, LogIn, User, Home } from "lucide-react";

export default function Sidebar() {
  const { favs } = useFavorites();

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className="hidden md:flex fixed right-0 top-10 h-screen 
        flex-col items-center justify-between py-10 
        bg-black/15 backdrop-blur-xl w-20 
        border-l border-white/10 shadow-2xl z-50"
      >
        <div className="flex flex-col space-y-8">
          {[
            { href: "/", icon: <Home size={26} />, label: "Home" },
            { href: "/search", icon: <Search size={26} />, label: "Search" },
            { href: "/trending", icon: <Flame size={26} />, label: "Trending" },
            { href: "/favs", icon: <Heart size={26} />, label: "Favorites" },
          ].map((item, i) => (
            <Link
              key={i}
              href={item.href}
              className="group relative flex justify-center"
            >
              <span className="text-white/80 group-hover:text-[#a68c66] transition drop-shadow-lg">
                {item.icon}
              </span>

              {/* Tooltip */}
              <span
                className="absolute right-12 top-1/2 -translate-y-1/2 
                  bg-gray-900/90 text-white text-xs px-2 py-1 rounded-md 
                  opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 
                  transition-all duration-300 shadow-lg whitespace-nowrap"
              >
                {item.label}
              </span>

              {/* Badge for Favorites */}
              {item.label === "Favorites" && favs.length > 0 && (
                <span
                  className="absolute -bottom-1.5 -right-1.5 bg-[#bfa27a] text-white 
                  text-[10px] w-5 h-5 flex items-center justify-center rounded-full shadow-md"
                >
                  {favs.length}
                </span>
              )}
            </Link>
          ))}
        </div>

        {/* Bottom Links */}
        {/* Bottom Links */}
<div className="flex flex-col space-y-8 pb-8">   {/* added pb-8 for spacing */}
  {[
    { href: "/signin", icon: <LogIn size={26} />, label: "Sign In" },
    { href: "/profile", icon: <User size={26} />, label: "Profile" },
  ].map((item, i) => (
    <Link
      key={i}
      href={item.href}
      className="group relative flex justify-center"
    >
      <span className="text-white/80 group-hover:text-[#a68c66] transition drop-shadow-lg">
        {item.icon}
      </span>

      {/* Tooltip */}
      <span
        className="absolute right-12 top-1/2 -translate-y-1/2 
          bg-gray-900/90 text-white text-xs px-2 py-1 rounded-md 
          opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 
          transition-all duration-300 shadow-lg whitespace-nowrap"
      >
        {item.label}
      </span>
    </Link>
  ))}
</div>

      </aside>

      {/* Mobile Bottom Nav */}
      <nav
        className="md:hidden fixed bottom-6 left-4 right-4 
        bg-black/60 backdrop-blur-xl rounded-full p-3 
        flex justify-around items-center shadow-2xl border border-white/10 z-50"
      >
        {[
          { href: "/", icon: <Home size={22} /> },
          { href: "/search", icon: <Search size={22} /> },
          { href: "/trending", icon: <Flame size={22} /> },
          { href: "/favs", icon: <Heart size={22} /> },
          { href: "/signin", icon: <LogIn size={22} /> },
          { href: "/profile", icon: <User size={22} /> },
        ].map((item, i) => (
          <Link
            key={i}
            href={item.href}
            className="relative group p-2 flex flex-col items-center"
          >
            <span className="text-white/80 group-hover:text-[#a68c66] transition">
              {item.icon}
            </span>

            {/* Badge for Favorites */}
            {item.href === "/favs" && favs.length > 0 && (
              <span
                className="absolute -top-1 -right-1 bg-[#bfa27a] text-white 
                  text-[10px] w-4 h-4 flex items-center justify-center rounded-full shadow-md"
              >
                {favs.length}
              </span>
            )}
          </Link>
        ))}
      </nav>
    </>
  );
}
