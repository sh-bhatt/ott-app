// @ts-nocheck

export default async function MovieDetail({ params }) {
  const { id } = params;
  const res = await fetch(`https://www.omdbapi.com/?i=${id}&apikey=a8e22860`);
  const data = await res.json();

  return (
    <div className="bg-[#222831] min-h-screen text-[#EEEEEE] p-4 sm:p-6 md:p-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-start">
        <div className="bg-[#393E46] p-4 sm:p-6 rounded-xl shadow-lg order-2 md:order-1">
          <span className="text-xs sm:text-sm bg-[#FFD369] text-black font-semibold px-3 py-1 rounded-full">
           ABOUT FILM
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold mt-4">{data.Title}</h1>
          <p className="mt-3 text-sm text-[#EEEEEE]/80 leading-relaxed">{data.Plot}</p>

          <div className="mt-6 space-y-2">
            <p className="text-sm sm:text-base"><strong>🎬 Genre:</strong> {data.Genre}</p>
            <p className="text-sm sm:text-base"><strong>📅 Year:</strong> {data.Year}</p>
            <p className="text-sm sm:text-base"><strong>🕒 Runtime:</strong> {data.Runtime}</p>
            <p className="text-sm sm:text-base"><strong>⭐ IMDB:</strong> {data.imdbRating}</p>
          </div>

          <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
            <button className="bg-[#00ADB5] hover:bg-[#00bfc9] text-white font-semibold px-4 py-2 rounded-lg transition text-sm sm:text-base">
              Play Trailer
            </button>
            <button className="text-[#FFD369] underline text-sm sm:text-base">Read more</button>
          </div>
        </div>

        <div className="relative order-1 md:order-2">
          <img
            src={data.Poster}
            alt={data.Title}
            className="rounded-xl shadow-xl w-full h-[300px] sm:h-[400px] md:max-h-[500px] object-cover"
          />
          <div className="absolute top-3 sm:top-4 right-3 sm:right-4 flex flex-col gap-2 sm:gap-3">
            <button className="bg-[#393E46] hover:bg-[#00ADB5] p-2 rounded-full text-white text-sm sm:text-base">
              💬
            </button>
            <button className="bg-[#393E46] hover:bg-[#FFD369] p-2 rounded-full text-white text-sm sm:text-base">
              ❤️
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}