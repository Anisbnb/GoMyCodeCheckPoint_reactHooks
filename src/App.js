import { useMemo, useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import MovieDetails from './pages/MovieDetails';
import './App.css';

const baseMovies = [
  {
    title: 'Inception',
    description:
      'Un voleur infiltre les rêves de ses victimes pour dérober des secrets bien gardés.',
    posterURL:
      'https://m.media-amazon.com/images/I/51Qvs9i5a%2BL._AC_SY450_.jpg',
    trailerURL: 'https://www.youtube.com/embed/YoHD9XEInc0',
    rating: 4.8,
  },
  {
    title: 'Interstellar',
    description:
      'Des explorateurs partent dans l’espace pour assurer la survie de l’humanité.',
    posterURL:
      'https://m.media-amazon.com/images/I/91kFYg4fX3L._AC_SY679_.jpg',
    trailerURL: 'https://www.youtube.com/embed/zSWdZVtXT7E',
    rating: 4.7,
  },
  {
    title: 'The Dark Knight',
    description:
      'Batman fait face au Joker, un criminel imprévisible prêt à plonger Gotham dans le chaos.',
    posterURL:
      'https://m.media-amazon.com/images/I/51K8ouYrHeL._AC_SY679_.jpg',
    trailerURL: 'https://www.youtube.com/embed/EXeTwQWrcwY',
    rating: 4.9,
  },
];

const slugify = (value) =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '') || 'film';

const generateUniqueSlug = (title, existingMovies) => {
  const baseSlug = slugify(title);
  const usedSlugs = new Set(existingMovies.map((movie) => movie.slug));

  if (!usedSlugs.has(baseSlug)) {
    return baseSlug;
  }

  let suffix = 1;
  while (usedSlugs.has(`${baseSlug}-${suffix}`)) {
    suffix += 1;
  }

  return `${baseSlug}-${suffix}`;
};

const initialMovies = baseMovies.reduce((acc, movie) => {
  const slug = generateUniqueSlug(movie.title, acc);
  acc.push({ ...movie, slug });
  return acc;
}, []);

function App() {
  const [movies, setMovies] = useState(initialMovies);
  const [filters, setFilters] = useState({ title: '', rating: 0 });
  const [newMovie, setNewMovie] = useState({
    title: '',
    description: '',
    posterURL: '',
    trailerURL: '',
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

    if (
      !newMovie.title.trim() ||
      !newMovie.description.trim() ||
      !newMovie.posterURL.trim() ||
      !newMovie.trailerURL.trim()
    ) {
      return;
    }

    setMovies((prev) => [
      ...prev,
      {
        ...newMovie,
        trailerURL: newMovie.trailerURL.trim(),
        rating: Math.max(0, Math.min(5, Number(newMovie.rating) || 0)),
        slug: generateUniqueSlug(newMovie.title, prev),
      },
    ]);

    setNewMovie({
      title: '',
      description: '',
      posterURL: '',
      trailerURL: '',
      rating: 0,
    });
  };

  return (
    <Routes>
      <Route
        path="/"
        element={
          <Home
            filters={filters}
            onFilterChange={handleFilterChange}
            newMovie={newMovie}
            onNewMovieChange={handleNewMovieChange}
            onAddMovie={handleAddMovie}
            movies={filteredMovies}
          />
        }
      />
      <Route path="/movies/:slug" element={<MovieDetails movies={movies} />} />
    </Routes>
  );
}

export default App;
