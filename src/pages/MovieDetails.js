import { Link, useParams } from 'react-router-dom';

function MovieDetails({ movies }) {
  const { slug } = useParams();
  const movie = movies.find((item) => item.slug === slug);

  if (!movie) {
    return (
      <div className="movie-details">
        <p>Film introuvable.</p>
        <Link className="movie-details__home-link" to="/">
          Revenir à l’accueil
        </Link>
      </div>
    );
  }

  return (
    <div className="movie-details">
      <Link className="movie-details__home-link" to="/">
        ← Retour à l’accueil
      </Link>

      <div className="movie-details__header">
        <img src={movie.posterURL} alt={movie.title} />
        <div>
          <h1>{movie.title}</h1>
          <p className="movie-details__rating">Note : {movie.rating.toFixed(1)}/5</p>
          <p>{movie.description}</p>
        </div>
      </div>

      <div className="movie-details__trailer">
        <iframe
          src={movie.trailerURL}
          title={`Bande-annonce de ${movie.title}`}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    </div>
  );
}

export default MovieDetails;

