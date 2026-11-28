import { useEffect, useRef } from "react";
import { useKey } from "../customhooks/UseKey";

export default function Search({ query, onChangeQuery }) {
  // const [query, setQuery] = useState("");
  // useEffect(function () {
  //   document.querySelector(".search").focus();
  // }, []);

  const inputElement = useRef(null);

  useKey("enter", function () {
    if (document.activeElement === inputElement.current) return;
    inputElement.current.focus();
    onChangeQuery("");
  });

  useEffect(() => inputElement.current.focus(), []);

  return (
    <input
      className="search"
      type="text"
      placeholder="Search movies..."
      value={query}
      onChange={(e) => onChangeQuery(e.target.value)}
      ref={inputElement}
    />
  );
}
