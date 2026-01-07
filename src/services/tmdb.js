import axios from "axios";

const TMDB_KEY = import.meta.env.VITE_TMDB_KEY;
const YT_KEY = import.meta.env.VITE_YT_KEY;

const api = axios.create({
  baseURL: "https://api.themoviedb.org/3",
});

export const getTrending = () =>
  api.get(`/trending/movie/week?api_key=${TMDB_KEY}`);

export const searchMovies = (query) =>
  api.get(`/search/movie?api_key=${TMDB_KEY}&query=${query}`);

export const getTrailer = async (title) => {
  const res = await axios.get(
    `https://www.googleapis.com/youtube/v3/search`,
    {
      params: {
        part: "snippet",
        q: `${title} trailer`,
        key: import.meta.env.VITE_YT_KEY,
        maxResults: 1,
      },
    }
  );
  return res.data.items[0]?.id?.videoId;
};

export const getMovieDetails = (id) =>
  api.get(`/movie/${id}?api_key=${TMDB_KEY}`);

