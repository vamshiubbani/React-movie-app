// import { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// import { getMovieDetails, getTrailer } from "../services/tmdb";
// import TrailerModal from "../components/TrailerModal";

// const MovieDetails = () => {
//   const { id } = useParams();
//   const [movie, setMovie] = useState(null);
//   const [videoId, setVideoId] = useState("");

//   useEffect(() => {
//     getMovieDetails(id).then((res) => setMovie(res.data));
//   }, [id]);

//   if (!movie) return <p style={{ padding: 20 }}>Loading...</p>;

//   return (
//     <div className="details">
//       <img
//         src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
//         alt={movie.title}
//       />

//       <div className="details-info">
//         <h1>{movie.title}</h1>
//         <p className="rating">⭐ {movie.vote_average}</p>
//         <p className="overview">{movie.overview}</p>

//         <p>
//           <strong>Release:</strong> {movie.release_date}
//         </p>
//         <p>
//           <strong>Language:</strong> {movie.original_language.toUpperCase()}
//         </p>

//         <button onClick={async () => setVideoId(await getTrailer(movie.title))}>
//           ▶ Watch Trailer
//         </button>
//       </div>

//       <TrailerModal videoId={videoId} onClose={() => setVideoId("")} />
//     </div>
//   );
// };

// export default MovieDetails;



import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getMovieDetails, getTrailer } from "../services/tmdb";
import TrailerModal from "../components/TrailerModal";

const MovieDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [movie, setMovie] = useState(null);
  const [videoId, setVideoId] = useState("");

  useEffect(() => {
    getMovieDetails(id).then((res) => setMovie(res.data));
  }, [id]);

  if (!movie) return <p style={{ padding: 20 }}>Loading...</p>;

  return (
    <>
      {/* 🔙 BACK BUTTON */}
      <button
        className="back-btn"
        onClick={() => navigate(-1)}
      >
        ← Back
      </button>

      <div className="details">
        <img
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.title}
        />

        <div className="details-info">
          <h1>{movie.title}</h1>
          <p className="rating">⭐ {movie.vote_average}</p>
          <p className="overview">{movie.overview}</p>

          <p>
            <strong>Release:</strong> {movie.release_date}
          </p>
          <p>
            <strong>Language:</strong>{" "}
            {movie.original_language.toUpperCase()}
          </p>

          <button
            onClick={async () =>
              setVideoId(await getTrailer(movie.title))
            }
          >
            ▶ Watch Trailer
          </button>
        </div>

        <TrailerModal
          videoId={videoId}
          onClose={() => setVideoId("")}
        />
      </div>
    </>
  );
};

export default MovieDetails;
