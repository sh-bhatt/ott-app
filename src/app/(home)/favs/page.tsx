'use client'

import { useFavorites } from "@/app/Providers";
import MovieCard from "../components/moviecard";

export default function FavsPage() {
  const { favs } = useFavorites();

  return (
    <div className="p-3 sm:p-6 text-white bg-black min-h-screen">
      <h1 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6 ml-4 sm:ml-15">Your Favorite Movies!</h1>

      {favs.length === 0 ? (
        <p className="text-gray-400 ml-4 sm:ml-15">No Movies Added ＞︿＜ </p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-6 ml-4 sm:ml-15">
          {favs.map((movie) => (
            <MovieCard key={movie.imdbID} movie={movie} />
          ))}
        </div>
      )}
    </div>
  );
}