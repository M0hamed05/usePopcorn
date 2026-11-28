import { useState } from "react";
import Navbar from "./navbar/navbar";
import Main from "./main/main";
import NumResults from "./navbar/numresults";
import MoviesList from "./movieslist/movieslist";
import MoviesWatched from "./movieswatched/movieswatched";
import Box from "./box/box";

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

export default function App() {
  const [movies, setMovies] = useState(tempMovieData);

  return (
    <>
      <Navbar>
        <NumResults movies={movies} />
      </Navbar>
      <Main>
        <Box>
          <MoviesList movies={movies} />
        </Box>
        <Box>
          <MoviesWatched tempWatchedData={tempWatchedData} />
        </Box>
      </Main>
    </>
  );
}

//you can move the states from App(not send it as a prop) to reduce the responsibilities of
//App component <=!!!!!

//Better to sperate inner elements depending on the responsibilities to make it look better i guess
//Or even to make it resuable and readable

//Instead of just take it as a prop to send it all over the component, maybe put in a children
//to avoid something called Prop Drilling

//There is a Structural component used to compine component
//Stateless for component only to present a part at the screen
//Stateful for component that has a state

//Prop Drilling move a state accross many component (many levels) to the desirable component to receive it
//many component just pass the component with no need to it

//Component Composition compes to fix the prop drilling and make component more reusable by using children
//Pass the component where the state lives
//And didn't pass the prop all over the place, just directly to the wanted component
//Only one EXPORT IS ALLOWED BER COMPONENT(module)

//If there are two components do the same thing, it is prefered to make a reusable component that does it

//Prop drilling begins at 2 level deep!(as Ai said)

//Passing element as Prop <b>[children here]</b>
//<b element = {[children here]}/>
//and call element or any name instead of children
//BUT CHILDREN IS BETTER as i notice

//to create a reusable comopnent you might comment out the App tag html and index.css to create it
//{Array.from({ length: maxNumber }, (_, index) => ())}
//don't forget to add length here
//set a default value for a prop in a reusable component

//<span role="button"></span> might be useful

//Important when creating a reusable component, to consider it efficiency and flexibility with  other programmers(consumers) 
//can allow send ClassName as a test

//Some times it is not prefered to take initial values and put it in use state, but sometimes no problem
//Important to include case that if user want to access the inner state to display it where else

//Instead of proptypes to check the value, use TypeScript 
//StarRating.propTypes = {
//  maxRating: PropTypes.number,
//};
//can add isRequired