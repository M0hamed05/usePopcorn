export default function MovieList({ movies, onChangeSelectedID }) {
  return (
    <ul className="list list-movies">
      {movies?.map((movie) => (
        <MovieCard
          movie={movie}
          key={movie.imdbID}
          onChangeSelectedID={onChangeSelectedID}
        />
      ))}
    </ul>
  );
}

function MovieCard({ movie, onChangeSelectedID }) {
  return (
    <li key={movie.imdbID} onClick={() => onChangeSelectedID(movie.imdbID)}>
      <img src={movie.Poster} alt={`${movie.Title} poster`} />
      <h3>{movie.Title}</h3>
      <div>
        <p>
          <span>🗓</span>
          <span>{movie.Year}</span>
        </p>
      </div>
    </li>
  );
}
