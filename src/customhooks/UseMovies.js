import { useEffect, useState } from "react";

const KEY = "3d1a87d6";

export function useMovies(query) {
  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(
    function () {
      const controller = new AbortController();

      async function fetchMovies() {
        try {
          setIsLoading(true);
          setError("");

          const res = await fetch(
            `https://www.omdbapi.com/?apikey=${KEY}&s=${query}`,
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
          //   console.error(err.name);
          //   console.error(err.message);
          if (err.name !== "AbortError") {
            setError(err.message);
          }
        } finally {
          setIsLoading(false);
        }
      }

      if (query.length < 3) {
        setMovies([]);
        setError("");

        return;
      }

      //   handleCloseMovie();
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
  return { movies, isLoading, error };
}
