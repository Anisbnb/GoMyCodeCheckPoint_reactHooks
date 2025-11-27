import MovieCard from './MovieCard';
import './MovieList.css';

function MovieList({ movies }) {
  if (!movies.length) {
    return <p className="movie-list__empty">Aucun film ne correspond aux critères.</p>;
  }

  return (
    <section className="movie-list">
      {movies.map((movie) => (
        <MovieCard key={movie.title} movie={movie} />
      ))}
    </section>
  );
}

export default MovieList;

