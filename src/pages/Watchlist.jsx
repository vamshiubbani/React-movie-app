import useLocalStorage from "../hooks/useLocalStorage";
import MovieCard from "../components/MovieCard";

const Watchlist = () => {
  const [watchlist, setWatchlist] = useLocalStorage("watchlist", []);

  return (
    <div className="grid">
      {watchlist.map((movie) => (
        <MovieCard
          key={movie.id}
          movie={movie}
          onToggleWatchlist={() =>
            setWatchlist(watchlist.filter((m) => m.id !== movie.id))
          }
          isSaved
        />
      ))}
    </div>
  );
};

export default Watchlist;
