import { useNavigate } from "react-router-dom";

const MovieCard = ({ movie, onTrailer, onToggleWatchlist, isSaved }) => {
  const navigate = useNavigate();

  return (
    <div className="movie-card">
      <img
        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
        alt={movie.title}
        onClick={() => navigate(`/movie/${movie.id}`)}
        style={{ cursor: "pointer" }}
      />

      <h4>{movie.title}</h4>
      <p>⭐ {movie.vote_average}</p>

      <div className="actions">
        <button onClick={() => onTrailer(movie.title)}>▶ Trailer</button>
        <button onClick={() => onToggleWatchlist(movie)}>
          {isSaved ? "✓ Saved" : "+ Watchlist"}
        </button>
      </div>
    </div>
  );
};

export default MovieCard;
