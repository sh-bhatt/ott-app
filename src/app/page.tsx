// @ts-nocheck
import Sidebar from "./(home)/components/sidebar";
import Header from "./(home)/components/header";
import MovieCard from "./(home)/components/moviecard";

export default async function GetStarted() {
  const keywords = [
    "love",
    "space",
    "hero",
    "ghost",
    "dragon",
    "detective",
    "magic",
    "school",
    "future",
    "wild",
    "pirate",
    "robot",
    "king",
    "queen",
    "village",
    "journey",
    "alien",
    "monster",
    "revenge",
    "war",
  ];

  const randomKeyword = keywords[Math.floor(Math.random() * keywords.length)];

  const res = await fetch(
    `http://www.omdbapi.com/?s=${randomKeyword}&apikey=a8e22860`
  );
  const data = await res.json();
  console.log("Keyword used:", randomKeyword, data);

  return (
    <div className="flex min-h-screen  text-white">
      <Sidebar />

      <div className="flex-1 flex flex-col ml-0 md:ml-15"> 

        <Header />

        <main className="p-3 md:p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 md:gap-6">
          {data.Search?.map((movie, index) => (
            <MovieCard key={index} movie={movie} />
          )) || <p>No movies found for "{randomKeyword}"</p>}
        </main>
      </div>
    </div>
  );
}



