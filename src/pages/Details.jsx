import { useEffect, useState } from "react";
import { useParams, useLocation } from "react-router-dom";
import axios from "axios";
import { API_KEY, BASE_URL, IMAGE_BASE } from "../api";

export default function Details() {
  const { id } = useParams();
  const location = useLocation();
  const [movie, setMovie] = useState(location.state?.movie || null);
  const [trailer, setTrailer] = useState(null);

  const fetchDetails = async () => {
    try {
      const res = await axios.get(
        `${BASE_URL}/movie/${id}?api_key=${API_KEY}&append_to_response=videos`
      );
      setMovie(res.data);

      const ytTrailer = res.data.videos?.results?.find(
        (v) => v.type === "Trailer" && v.site === "YouTube"
      );
      setTrailer(ytTrailer?.key || null);
    } catch (e) {
      console.error("Error fetching movie details:", e);
    }
  };

  useEffect(() => {
    if (!movie) fetchDetails();
    else if (trailer === null) fetchDetails();
    // eslint-disable-next-line
  }, [id]);

  if (!movie) {
    return <p className="p-8 text-xl">Loading movie details...</p>;
  }

  return (
    <div className="px-8 py-6 flex flex-col lg:flex-row gap-8">
      <img
        src={
          movie.poster_path
            ? IMAGE_BASE + movie.poster_path
            : "https://via.placeholder.com/400x600?text=No+Image"
        }
        alt={movie.title}
        className="w-full max-w-sm rounded shadow-lg"
      />

      <div className="flex-1">
        <h1 className="text-3xl font-bold mb-2">
          {movie.title}{" "}
          <span className="text-gray-400 text-xl">
            ({movie.release_date?.slice(0, 4)})
          </span>
        </h1>

        <p className="text-yellow-400 mb-2">
          ⭐ {movie.vote_average} — {movie.runtime} min
        </p>

        <p className="mb-4 leading-7 text-lg">{movie.overview}</p>

        {movie.genres && (
          <div className="mb-4 flex flex-wrap gap-2">
            {movie.genres.map((g) => (
              <span
                key={g.id}
                className="bg-red-600/80 px-3 py-1 rounded-full text-sm"
              >
                {g.name}
              </span>
            ))}
          </div>
        )}

        <h2 className="text-2xl font-semibold mt-6 mb-2">🎥 Trailer</h2>

        {trailer ? (
          <div className="aspect-video rounded overflow-hidden shadow-lg">
            <iframe
              width="100%"
              height="100%"
              src={`https://www.youtube.com/embed/${trailer}`}
              title="Movie Trailer"
              allowFullScreen
              className="rounded"
            />
          </div>
        ) : (
          <p className="text-lg text-red-400">❌ Trailer not available</p>
        )}
      </div>
    </div>
  );
}
