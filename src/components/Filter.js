import './Filter.css';

function Filter({ title, rating, onTitleChange, onRatingChange }) {
  return (
    <section className="filter">
      <div className="filter__field">
        <label htmlFor="filter-title">Titre</label>
        <input
          id="filter-title"
          type="text"
          placeholder="Rechercher par titre"
          value={title}
          onChange={(event) => onTitleChange(event.target.value)}
        />
      </div>

      <div className="filter__field">
        <label htmlFor="filter-rating">Note minimale</label>
        <input
          id="filter-rating"
          type="number"
          min="0"
          max="5"
          step="0.5"
          value={rating}
          onChange={(event) => onRatingChange(Number(event.target.value))}
        />
      </div>
    </section>
  );
}

export default Filter;

