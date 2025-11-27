import './MovieCard.css';

function MovieCard({ movie }) {
  return (
    <article className="movie-card">
      <img className="movie-card__poster" src={movie.posterURL} alt={movie.title} />
      <div className="movie-card__body">
        <header className="movie-card__header">
          <h3>{movie.title}</h3>
          <span className="movie-card__rating">{movie.rating.toFixed(1)}</span>
        </header>
        <p className="movie-card__description">{movie.description}</p>
      </div>
    </article>
  );
}

export default MovieCard;

