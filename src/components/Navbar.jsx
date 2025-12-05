import { Link, useLocation } from "react-router-dom";

export default function Navbar({ darkMode, toggleDarkMode }) {
  const location = useLocation();

  const isActive = (path) =>
    location.pathname === path ? "text-red-400 font-semibold" : "";

  return (
    <nav className="bg-gray-900 text-white px-8 py-4 flex justify-between items-center shadow-md">
      <Link to="/" className="text-2xl font-bold text-red-500">
        🎬 Movie App
      </Link>

      <div className="flex items-center gap-6">
        <Link to="/" className={isActive("/")}>
          Home
        </Link>
        <Link to="/favorites" className={isActive("/favorites")}>
          Favorites ❤️
        </Link>

        <button
          onClick={toggleDarkMode}
          className="ml-4 text-sm px-3 py-1 rounded border border-gray-500 hover:bg-gray-800"
        >
          {darkMode ? "Light Mode ☀️" : "Dark Mode 🌙"}
        </button>
      </div>
    </nav>
  );
}
