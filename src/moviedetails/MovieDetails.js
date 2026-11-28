import { useEffect, useRef, useState } from "react";
import Loader from "../loader/Loader";
import ErrorMessage from "../errormessage/ErrorMessage";
import StarRating from "../starrating/StarRating";
import { useKey } from "../customhooks/UseKey";

export default function MovieDetails({
  selectedID,
  onCloseMovie,
  KEY,
  onAddWatched,
  userRating,
}) {
  const [movie, setMovie] = useState({});
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [externalRate, setExternalRate] = useState(userRating);

  const countRef = useRef(0);

  const {
    Title: title,
    Year: year,
    Poster: poster,
    Runtime: runtime,
    imdbRating,
    Plot: plot,
    Released: released,
    Actors: actors,
    Director: director,
    Genre: genre,
  } = movie;

  function handleAdd() {
    /*
        imdbID: "tt1375666",
    Title: "Inception",
    Year: "2010",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_SX300.jpg",
    runtime: 148,
    imdbRating: 8.8,
    userRating: 10,
     */
    const newWatchedMovie = {
      imdbID: selectedID,
      Title: title,
      Year: year,
      Poster: poster,
      runtime: runtime.split(" ").at(0),
      imdbRating: Number(imdbRating),
      userRating: externalRate,
      countRatingDecisions: countRef.current,
    };

    onAddWatched(newWatchedMovie);

    onCloseMovie();
  }

  useEffect(
    function () {
      if (userRating) countRef.current++;
    },
    [userRating],
  );

  // useEffect(
  //   function () {
  //     function callback(e) {
  //       if (e.code === "Escape") {
  //         onCloseMovie();
  //         console.log("Closing using escape key");
  //       }
  //     }
  //     document.addEventListener("keydown", callback);
  //     return function () {
  //       document.removeEventListener("keydown", callback);
  //     };
  //   },
  //   [onCloseMovie],
  // );

  useKey("escape", onCloseMovie);

  useEffect(
    function () {
      async function fecthMovieData() {
        setIsLoading(true);
        setError("");

        try {
          const res = await fetch(
            `https://www.omdbapi.com/?apikey=${KEY}&i=${selectedID}`,
          );

          if (!res.ok) throw new Error("failed to fetch");

          const data = await res.json();

          setMovie(data);
        } catch (err) {
          setError(err.message);
        } finally {
          setIsLoading(false);
        }
      }

      fecthMovieData();
    },
    [selectedID],
  );

  useEffect(
    function () {
      if (!title) return;
      document.title = `Movie | ${title}`;

      return function () {
        document.title = "usePopcorn";
        console.log(`Clean up for movie ${title}`);
      };
    },

    [title],
  );

  // if (!selectedID) return;

  return (
    (isLoading && <Loader />) ||
    (!isLoading && !error && (
      <div className="details">
        <header>
          <button className="btn-back" onClick={onCloseMovie}>
            &larr;
          </button>
          <img src={poster} alt={`Poster of ${title} movie`} />
          <div className="details-overview">
            <h2>{title}</h2>
            <p>
              {released} &bull; {runtime}
            </p>
            <p>{genre}</p>
            <p>
              <span>⭐</span>
              {imdbRating} IMDb rating
            </p>
          </div>
        </header>
        <section>
          <div className="rating">
            <StarRating
              maxRating={10}
              size={24}
              defaultRating={externalRate}
              setExternalRate={setExternalRate}
            />
            {(userRating > 0 && (
              <>
                <button className="btn-add" onClick={handleAdd}>
                  change Rate
                </button>
                <p>You watched this movie</p>
              </>
            )) ||
              (externalRate > 0 && (
                <button className="btn-add" onClick={handleAdd}>
                  Add to list
                </button>
              ))}
          </div>
          <p>
            <em>{plot}</em>
          </p>
          <p>Starring {actors}</p>
          <p>Directed by {director}</p>
        </section>
      </div>
    )) ||
    (error && <ErrorMessage message={error} />)
  );
}
