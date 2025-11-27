import Filter from '../components/Filter';
import MovieList from '../components/MovieList';

function Home({
  filters,
  onFilterChange,
  newMovie,
  onNewMovieChange,
  onAddMovie,
  movies,
}) {
  return (
    <div className="app">
      <header className="app__header">
        <h1>Ma bibliothèque de films</h1>
        <p>Ajoutez de nouveaux films et filtrez-les par titre ou note.</p>
      </header>

      <Filter
        title={filters.title}
        rating={filters.rating}
        onTitleChange={(value) => onFilterChange('title', value)}
        onRatingChange={(value) => onFilterChange('rating', value)}
      />

      <section className="new-movie">
        <h2>Ajouter un film</h2>
        <form onSubmit={onAddMovie} className="new-movie__form">
          <label>
            Titre
            <input
              type="text"
              value={newMovie.title}
              onChange={(event) => onNewMovieChange('title', event.target.value)}
              required
            />
          </label>

          <label>
            Description
            <textarea
              value={newMovie.description}
              onChange={(event) => onNewMovieChange('description', event.target.value)}
              required
              rows={3}
            />
          </label>

          <label>
            URL de l’affiche
            <input
              type="url"
              value={newMovie.posterURL}
              onChange={(event) => onNewMovieChange('posterURL', event.target.value)}
              required
            />
          </label>

          <label>
            URL de la bande-annonce (embed)
            <input
              type="url"
              placeholder="https://www.youtube.com/embed/..."
              value={newMovie.trailerURL}
              onChange={(event) => onNewMovieChange('trailerURL', event.target.value)}
              required
            />
          </label>

          <label>
            Note (0-5)
            <input
              type="number"
              min="0"
              max="5"
              step="0.1"
              value={newMovie.rating}
              onChange={(event) => onNewMovieChange('rating', event.target.value)}
            />
          </label>

          <button type="submit">Ajouter</button>
        </form>
      </section>

      <MovieList movies={movies} />
    </div>
  );
}

export default Home;

