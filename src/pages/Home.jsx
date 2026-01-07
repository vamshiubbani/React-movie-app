import { useEffect, useState } from "react";
import { getTrending, searchMovies, getTrailer } from "../services/tmdb";
import MovieCard from "../components/MovieCard";
import TrailerModal from "../components/TrailerModal";
import useLocalStorage from "../hooks/useLocalStorage";

const Home = () => {
  const [movies, setMovies] = useState([]);
  const [query, setQuery] = useState("");
  const [videoId, setVideoId] = useState("");
  const [watchlist, setWatchlist] = useLocalStorage("watchlist", []);

  useEffect(() => {
    getTrending().then((res) => setMovies(res.data.results));
  }, []);

  const handleSearch = async () => {
    if (!query) return;
    const res = await searchMovies(query);
    setMovies(res.data.results);
  };

  const toggleWatchlist = (movie) => {
    const exists = watchlist.find((m) => m.id === movie.id);
    exists
      ? setWatchlist(watchlist.filter((m) => m.id !== movie.id))
      : setWatchlist([...watchlist, movie]);
  };

  return (
    <>
      <div className="search-container">
        <input
          placeholder="Search movies..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button onClick={handleSearch}>Search</button>
      </div>


      <div className="grid">
        {movies.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
            onTrailer={async (t) => setVideoId(await getTrailer(t))}
            onToggleWatchlist={toggleWatchlist}
            isSaved={watchlist.some((m) => m.id === movie.id)}
          />
        ))}
      </div>

      <TrailerModal videoId={videoId} onClose={() => setVideoId("")} />
    </>
  );
};

export default Home;
