import MovieList from "./movielist";

export default function MoviesList({ movies, onChangeSelectedID }) {
  return (
    <div className="box">
      <MovieList movies={movies} onChangeSelectedID={onChangeSelectedID} />
    </div>
  );
}
