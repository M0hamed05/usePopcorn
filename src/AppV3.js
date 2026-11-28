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
import { useMovies } from "./customhooks/UseMovies";
import { useLocalStorageState } from "./customhooks/UseLocalStorageState";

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
  const [selectedId, setSelectedId] = useState(null);
  const [query, setQuery] = useState("");
  //   const [watched, setWatched] = useState([]);

  const { movies, isLoading, error } = useMovies(query);
  const [watched, setWatched] = useLocalStorageState([], "watched");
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

//fiber tree craeted once at first render and conatin a linkedlist of hooks
//so there shouldn’t be a case to remove a hook that could broke the linkedlist

//derived state gets updated after rendeing
//and because the states updates happend asynchronously so it might cause problems

/*
  useEffect(
    function () {
      localStorage.setItem("watched", JSON.stringify(watched));
    },
    [watched],
  );
  instead of calling it inside a handleEvent function
  this set in localStorage after the state is updated
  and better to not take care of changing or deleting it
*/
//State -> handleState -> useEffect (as a template)

//REMEBER REACT is DECLARATIVE<=!!!!!
//meaning don't select usual dom elements like imperative way
//tell react what you want, but not how i guess because it deals with dom

//UseRef keeps the data and not updated between renders <=!!!!!
//or not selected every time in useEffect

//using useRef makes them connected without dom element

/*
      return function () {
        document.removeEventListener("keydown", callback);
      };
    },
    don't forget this at the end of useEffect
*/

//useRef is helpful in case there is no render

//export default allows only one export
//usual export allow more than one exports
//prefered to use export default before component and export before any else

//in case the name of data in return in custom hook different, put them inside an array
