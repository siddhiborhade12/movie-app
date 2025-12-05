import { useNavigate } from "react-router-dom";
import { IMAGE_BASE } from "../api";

export default function MovieCard({ movie }) {
  const navigate = useNavigate();

  const poster = movie.poster_path
    ? `${IMAGE_BASE}${movie.poster_path}`
    : "https://via.placeholder.com/300x450?text=No+Image";

  const goToDetails = () => {
    navigate(`/movie/${movie.id}`, { state: { movie } });
  };

  const addToFavorites = () => {
    const fav = JSON.parse(localStorage.getItem("favorites")) || [];
    if (!fav.find((f) => f.id === movie.id)) {
      fav.push(movie);
      localStorage.setItem("favorites", JSON.stringify(fav));
      alert("Added to Favorites ❤️");
    } else {
      alert("Already in Favorites");
    }
  };

  return (
    <div className="bg-gray-900 rounded overflow-hidden shadow hover:scale-105 transition cursor-pointer">
      <div onClick={goToDetails}>
        <img src={poster} alt={movie.title} className="w-full h-80 object-cover" />
      </div>
      <div className="p-4">
        <h3
          className="font-bold text-lg mb-1 hover:text-red-400"
          onClick={goToDetails}
        >
          {movie.title}
        </h3>
        <p className="text-yellow-400 text-sm mb-2">⭐ {movie.vote_average}</p>
        <button
          onClick={addToFavorites}
          className="bg-red-600 px-3 py-1 mt-1 rounded text-sm"
        >
          Add to Favorites
        </button>
      </div>
    </div>
  );
}
