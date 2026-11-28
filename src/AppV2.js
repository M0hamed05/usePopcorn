import { useEffect, useState } from "react";
import Navbar from "./navbar/navbar";
import Main from "./main/main";
import NumResults from "./navbar/numresults";
import MoviesList from "./movieslist/movieslist";
import MoviesWatched from "./movieswatched/movieswatched";
import Box from "./box/box";
import Loader from "./loader/Loader";
import ErrorMessage from "./errormessage/ErrorMessage";
import Search from "./navbar/search";
import MovieDetails from "./moviedetails/MovieDetails";
import MoviesWatchedStatics from "./movieswatchedstatics/movieswatechedstatics";
import MoviesWatchedList from "./movieswatched/MoviesWatchedList";

const tempMovieData = [
  {
    imdbID: "tt1375666",
    Title: "Inception",
    Year: "2010",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_SX300.jpg",
  },
  {
    imdbID: "tt0133093",
    Title: "The Matrix",
    Year: "1999",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BNzQzOTk3OTAtNDQ0Zi00ZTVkLWI0MTEtMDllZjNkYzNjNTc4L2ltYWdlXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_SX300.jpg",
  },
  {
    imdbID: "tt6751668",
    Title: "Parasite",
    Year: "2019",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BYWZjMjk3ZTItODQ2ZC00NTY5LWE0ZDYtZTI3MjcwN2Q5NTVkXkEyXkFqcGdeQXVyODk4OTc3MTY@._V1_SX300.jpg",
  },
];

const tempWatchedData = [
  {
    imdbID: "tt1375666",
    Title: "Inception",
    Year: "2010",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_SX300.jpg",
    runtime: 148,
    imdbRating: 8.8,
    userRating: 10,
  },
  {
    imdbID: "tt0088763",
    Title: "Back to the Future",
    Year: "1985",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BZmU0M2Y1OGUtZjIxNi00ZjBkLTg1MjgtOWIyNThiZWIwYjRiXkEyXkFqcGdeQXVyMTQxNzMzNDI@._V1_SX300.jpg",
    runtime: 116,
    imdbRating: 8.5,
    userRating: 9,
  },
];

const KEY = "3d1a87d6";
const tempQuery = "interstellar";

export default function App() {
  const [movies, setMovies] = useState([]);
  const [watched, setWatched] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [selectedId, setSelectedId] = useState(null);
  const [query, setQuery] = useState("");

  function handleChangeQuery(query) {
    setQuery(query);
  }

  function getUserRating(movieID) {
    return watched.find((m) => m.imdbID === movieID)?.userRating ?? null;
  }

  function handleChangeSelectedID(newID) {
    setSelectedId((prevID) => (newID === prevID ? null : newID));
    // onChangeTitle("MOVIE: " + movies.find((m) => m.imdbID === newID)?.Title);
  }
  function handleCloseMovie() {
    setSelectedId(null);
  }

  function handleAddWatched(movie) {
    if (
      watched.some(
        (m) => m.imdbID === movie.imdbID && m.userRating === movie.userRating,
      )
    )
      return;

    if (watched.some((m) => m.imdbID === movie.imdbID)) {
      setWatched(
        watched.map((m) => {
          if (m.userRating !== movie.userRating) {
            m.userRating = movie.userRating;
          }
          return m;
        }),
      );
    } else {
      setWatched((watched) => [...watched, movie]);
      // console.log(watched);
    }
  }
  function handleDeleteWatched(id) {
    setWatched((watched) => watched.filter((m) => m.imdbID !== id));
  }

  useEffect(
    function () {
      const controller = new AbortController();

      async function fetchMovies() {
        try {
          setIsLoading(true);
          setError("");

          const res = await fetch(
            `http://www.omdbapi.com/?apikey=${KEY}&s=${query}`,
            { signal: controller.signal },
          );

          if (!res.ok) throw new Error("Failed to fetch");

          const data = await res.json();
          console.log(query);
          console.log(data);
          if (data.Response === "False") throw new Error("No movie found");

          setMovies(data.Search);
          setError("");
        } catch (err) {
          if (err.name !== "AbortError") {
            setError(err.message);
          }
          setError(err.message);
        } finally {
          setIsLoading(false);
        }
      }

      if (query.length < 3) {
        setMovies([]);
        setError("");

        return;
      }

      handleCloseMovie();
      const timer = setTimeout(() => {
        fetchMovies();
      }, 400);

      return function () {
        clearTimeout(timer);
        controller.abort();
      };
    },
    [query],
  );

  return (
    <>
      <Navbar>
        <Search query={query} onChangeQuery={handleChangeQuery} />
        <NumResults moviesLength={movies.length} />
      </Navbar>
      <Main>
        <Box>
          {/* {error ? (
            <ErrorMessage/>
          ) : isLoading ? (
            <Loader />
          ) : (
            <MoviesList movies={movies} />
          )} */}
          {isLoading && <Loader />}
          {!isLoading && !error && (
            <MoviesList
              movies={movies}
              onChangeSelectedID={handleChangeSelectedID}
            />
          )}
          {error && <ErrorMessage message={error} />}
        </Box>
        <Box>
          {selectedId ? (
            <MovieDetails
              selectedID={selectedId}
              onCloseMovie={handleCloseMovie}
              onAddWatched={handleAddWatched}
              KEY={KEY}
              userRating={getUserRating(selectedId)}
              key={selectedId}
            />
          ) : (
            <MoviesWatched>
              <MoviesWatchedStatics watched={watched} />
              <MoviesWatchedList
                watched={watched}
                onDeleteWatched={handleDeleteWatched}
              />
            </MoviesWatched>
          )}
        </Box>
      </Main>
    </>
  );
}

//Don't update the state in render logic
//If variable doesn't depend on anything inside the component just declare it outside
//no side effects inside render login<=!!!!
/*
  fetch(`http://www.omdbapi.com/?apikey=${KEY}&s=Inception`)
    .then((res) => res.json())
    .then((data) => setMovies(data));
=>DON'T DO THIS, will go in infinite loop, No fetch in render logic as it is side effect <=!!!
=>setMovies will let the component re-render to update it's state<=!!!
=>and you can't send the reference only there<=!!!
=>Network in console will help in that
*/

/*
  useEffect( [Function(side effect)] <= run AFTER component render, not during it,
   [](Dependency Array) <= means effect will be excuted on first mount);
*/

//Effects(UseFfect) to keep a component synchronized with some external system and Excute after the component mount
//Event handlers used to react to an event when curresponding events happens
//Preferred ways of creating side effects is Event handlers <=!!!

//React strict mode  will cause to run twice in development only

//[](Dependency Array) takes the state and props used in the useEffect to keep it syncronized
//if any changes, useEffect is excuted again
//if no [] are there it will run on every render
//and use usual event handlers because effects requires and addtional render

//    setWatched([...watched,movie]), ok
//    setWatched((watched) => [...watched,movie]) to ensure that watched is up to date

//!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
//There is a PROBLEM in API, Which is RACE CONDITION
//Some responses are faster than other
//which affect the upcoming responses
//it doesn't made by order it made by faster
//LAST TO COME will be the painted on the screen
//So if movies come, but comes after them the responses says fails -> the movie won't display<=!!!!!!!
//and causes too many unwanted rquests
//handled by Debouncing or AbortController or both
//!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!

//in JS, it remember the varibles even after component unmounted because of closure<=!!!!!!!!!!

//AbortController is a browser api, nothing to do with react
