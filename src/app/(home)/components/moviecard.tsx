//@ts-nocheck
'use client'

import Link from "next/link";
import { useFavorites } from "@/app/Providers";
import { Heart, Play } from "lucide-react";

export default function MovieCard({ movie }) {
  const { addToFavs } = useFavorites();

  return (
    <Link 
      href={`/search/${movie.imdbID}`} 
      className="relative w-full max-w-[200px] sm:max-w-[180px] md:max-w-[200px] h-[300px] sm:h-[280px] md:h-[300px] rounded-xl overflow-hidden bg-[#fdfaf5] border border-[#e6d5b8] text-gray-900 transition-all duration-300 shadow-md hover:shadow-lg hover:scale-[1.02] flex flex-col cursor-pointer"
    >
      {/* Poster */}
      <img
        src={movie.Poster !== "N/A" ? movie.Poster : "/placeholder.png"}
        alt={movie.Title}
        className="w-full h-[70%] object-cover"
      />

      {/* Info Section */}
      <div className="flex flex-col justify-between p-3 h-[30%] bg-gradient-to-t from-[#fdf6e3]/90 to-[#fdfaf5]">
        <h2 className="text-base font-bold mb-1 line-clamp-1 text-[#5a3e2b]">
          {movie.Title}
        </h2>
        <p className="text-xs text-gray-600 line-clamp-1">Genre • U/A</p>

        <div className="flex justify-between items-center mt-2 gap-2">
          {/* Add to Favorites */}
          <button
            onClick={(e) => {
              e.preventDefault(); // stop link navigation
              addToFavs(movie);
            }}
            className="bg-[#f5e6d3] border border-[#e6d5b8] text-gray-800 text-xs px-2 py-1 rounded-lg hover:bg-[#e8d7c0] flex items-center gap-1"
          >
            <Heart size={12} className="text-red-500" />
            <span className="text-[10px]">Add</span>
          </button>

          {/* Watch Now */}
          <Link
            href={`/search/${movie.imdbID}`}
            className="bg-[#FFD369] border border-[#e6d5b8] text-gray-900 text-xs px-2 py-1 rounded-lg hover:bg-[#fcca2a] flex items-center gap-1 font-medium"
            onClick={(e) => e.stopPropagation()} // prevent triggering main card click
          >
            <Play size={12} />
            <span className="text-[10px]">Watch</span>
          </Link>
        </div>
      </div>
    </Link>
  );
}
