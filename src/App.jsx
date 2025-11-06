import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import MovieCard from "./components/MovieCard";
import MovieModal from "./components/MoiveModal";
import mockMovies from "./data/mockMovies";
import "./App.css";

const MOVIES_INITIAL = 20;
const MOVIES_PER_LOAD = 10;

const App = () => {
  const [movies, setMovies] = useState([]);
  const [visibleCount, setVisibleCount] = useState(MOVIES_INITIAL);
  const [darkMode, setDarkMode] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [modalMovie, setModalMovie] = useState(null);
  const [sortYear, setSortYear] = useState(null);

  useEffect(() => {
    setMovies(mockMovies);
  }, []);

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + MOVIES_PER_LOAD);
  };

  // Filter movies by search
  let filteredMovies = movies.filter((movie) =>
    movie.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Sort by year if selected
  if (sortYear === "asc") {
    filteredMovies.sort((a, b) => a.year - b.year);
  } else if (sortYear === "desc") {
    filteredMovies.sort((a, b) => b.year - a.year);
  }

  // ✅ Display only visible movies
  const displayedMovies = filteredMovies.slice(0, visibleCount);

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <Header
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        sortYear={sortYear}
        setSortYear={setSortYear}
      />

      <div className="movie-list">
        {displayedMovies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} openModal={setModalMovie} />
        ))}
      </div>

      {visibleCount < filteredMovies.length && (
        <div className="load-more-container">
          <button className="load-more-btn" onClick={handleLoadMore}>
            Show More ⬇
          </button>
        </div>
      )}

      {modalMovie && (
        <MovieModal movie={modalMovie} closeModal={() => setModalMovie(null)} />
      )}
    </div>
  );
};

export default App;
