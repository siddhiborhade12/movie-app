import { useEffect, useState } from "react";
import MovieCard from "../components/MovieCard";

export default function Favorites() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("favorites")) || [];
    setMovies(data);
  }, []);

  return (
    <div className="px-8 py-6">
      <h2 className="text-2xl font-bold mb-4">Your Favorites ❤️</h2>

      {movies.length === 0 ? (
        <p className="text-lg text-gray-400">No favorites yet...</p>
      ) : (
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </div>
  );
}
