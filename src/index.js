import React from "react";
import ReactDOM from "react-dom/client";
// import StarRating from "./starrating/StarRating";
import "./index.css";
// import App from './App';
import App from "./AppV3";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    {/* <App /> */}
    {/* <StarRating maxRating={10} />
    <StarRating maxRating={5} defaultRating={3} color="green" />
    <StarRating maxRating={10} messages={["Bad", "Good", "Execellent"]} /> */}
    <App />
  </React.StrictMode>,
);
