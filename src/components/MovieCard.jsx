import React from "react";
import "./styles/MovieCard.css";
const MovieCard = ({ movie, openModal }) => {
  const posterUrl =
    movie.poster || "https://via.placeholder.com/200x300?text=No+Image";

  return (
    <div className="movie-card" onClick={() => openModal(movie)}>
      <img src={posterUrl} alt={movie.title} />
      <h3>{movie.title}</h3>
      <p>Rating: {movie.rating}</p>
    </div>
  );
};

export default MovieCard;
