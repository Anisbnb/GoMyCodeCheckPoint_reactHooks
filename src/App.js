import { useMemo, useState } from 'react';
import Filter from './components/Filter';
import MovieList from './components/MovieList';
import './App.css';

const initialMovies = [
  {
    title: 'Inception',
    description:
      'Un voleur infiltre les rêves de ses victimes pour dérober des secrets bien gardés.',
    posterURL:
      'https://m.media-amazon.com/images/I/51Qvs9i5a%2BL._AC_SY450_.jpg',
    rating: 4.8,
  },
  {
    title: 'Interstellar',
    description:
      'Des explorateurs partent dans l’espace pour assurer la survie de l’humanité.',
    posterURL:
      'https://m.media-amazon.com/images/I/91kFYg4fX3L._AC_SY679_.jpg',
    rating: 4.7,
  },
  {
    title: 'The Dark Knight',
    description:
      'Batman fait face au Joker, un criminel imprévisible prêt à plonger Gotham dans le chaos.',
    posterURL:
      'https://m.media-amazon.com/images/I/51K8ouYrHeL._AC_SY679_.jpg',
    rating: 4.9,
  },
];

function App() {
  const [movies, setMovies] = useState(initialMovies);
  const [filters, setFilters] = useState({ title: '', rating: 0 });
  const [newMovie, setNewMovie] = useState({
    title: '',
    description: '',
    posterURL: '',
    rating: 0,
  });

  const filteredMovies = useMemo(() => {
    const titleNeedle = filters.title.trim().toLowerCase();
    const minRating = Number(filters.rating) || 0;

    return movies.filter((movie) => {
      const matchesTitle = movie.title.toLowerCase().includes(titleNeedle);
      const matchesRating = movie.rating >= minRating;
      return matchesTitle && matchesRating;
    });
  }, [movies, filters]);

  const handleFilterChange = (field, value) => {
    setFilters((prev) => ({ ...prev, [field]: value }));
  };

  const handleNewMovieChange = (field, value) => {
    setNewMovie((prev) => ({ ...prev, [field]: value }));
  };

  const handleAddMovie = (event) => {
    event.preventDefault();

    if (!newMovie.title.trim() || !newMovie.description.trim() || !newMovie.posterURL.trim()) {
      return;
    }

    setMovies((prev) => [
      ...prev,
      { ...newMovie, rating: Math.max(0, Math.min(5, Number(newMovie.rating) || 0)) },
    ]);

    setNewMovie({
      title: '',
      description: '',
      posterURL: '',
      rating: 0,
    });
  };

  return (
    <div className="app">
      <header className="app__header">
        <h1>Ma bibliothèque de films</h1>
        <p>Ajoutez de nouveaux films et filtrez-les par titre ou note.</p>
      </header>

      <Filter
        title={filters.title}
        rating={filters.rating}
        onTitleChange={(value) => handleFilterChange('title', value)}
        onRatingChange={(value) => handleFilterChange('rating', value)}
      />

      <section className="new-movie">
        <h2>Ajouter un film</h2>
        <form onSubmit={handleAddMovie} className="new-movie__form">
          <label>
            Titre
            <input
              type="text"
              value={newMovie.title}
              onChange={(event) => handleNewMovieChange('title', event.target.value)}
              required
            />
          </label>

          <label>
            Description
            <textarea
              value={newMovie.description}
              onChange={(event) => handleNewMovieChange('description', event.target.value)}
              required
              rows={3}
            />
          </label>

          <label>
            URL de l’affiche
            <input
              type="url"
              value={newMovie.posterURL}
              onChange={(event) => handleNewMovieChange('posterURL', event.target.value)}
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
              onChange={(event) => handleNewMovieChange('rating', event.target.value)}
            />
          </label>

          <button type="submit">Ajouter</button>
        </form>
      </section>

      <MovieList movies={filteredMovies} />
    </div>
  );
}

export default App;
