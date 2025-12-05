import axios from "axios";
import { useEffect, useState } from "react";
import MovieCard from "../components/MovieCard";
import { API_KEY, BASE_URL } from "../api";

export default function Home() {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const fetchMovies = async (reset = false) => {
    if (loading) return;
    setLoading(true);

    const url = query
      ? `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(
          query
        )}&page=${page}`
      : `${BASE_URL}/movie/popular?api_key=${API_KEY}&page=${page}`;

    try {
      const res = await axios.get(url);
      const results = res.data.results || [];

      if (reset) {
        setMovies(results);
      } else {
        setMovies((prev) => [...prev, ...results]);
      }

      setHasMore(res.data.page < res.data.total_pages);
    } catch (e) {
      console.error("API Error:", e);
    } finally {
      setLoading(false);
    }
  };

  // initial + on query/page change
  useEffect(() => {
    fetchMovies(page === 1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, query]);

  // Reset when query changes
  useEffect(() => {
    setPage(1);
    setMovies([]);
    setHasMore(true);
  }, [query]);

  // infinite scroll listener
  useEffect(() => {
    const handleScroll = () => {
      if (
        window.innerHeight + window.scrollY >=
          document.body.offsetHeight - 300 &&
        !loading &&
        hasMore
      ) {
        setPage((prev) => prev + 1);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [loading, hasMore]);

  return (
    <div className="px-8 py-6">
      <input
        className="w-full p-3 mb-6 rounded bg-gray-800 text-white outline-none"
        placeholder="Search movies..."
        onChange={(e) => setQuery(e.target.value)}
      />

      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {movies.map((movie) => (
          <MovieCard key={`${movie.id}-${movie.release_date}`} movie={movie} />
        ))}
      </div>

      {loading && (
        <p className="text-center mt-6 text-sm text-gray-400">Loading...</p>
      )}
      {!hasMore && !loading && movies.length > 0 && (
        <p className="text-center mt-6 text-sm text-gray-400">
          No more movies to load.
        </p>
      )}
    </div>
  );
}
