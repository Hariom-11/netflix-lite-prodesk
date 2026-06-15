function MovieCard({ movie }) {
  const imageUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : "https://via.placeholder.com/500x750";

  return (
    <div className="movie-card">
      <img
        src={imageUrl}
        alt={movie.title}
      />

      <div className="movie-info">
        <h3>{movie.title}</h3>

        <p>
          {movie.release_date?.slice(0, 4)}
        </p>

        <span>
          ⭐ {movie.vote_average.toFixed(1)}
        </span>
      </div>
    </div>
  );
}

export default MovieCard;