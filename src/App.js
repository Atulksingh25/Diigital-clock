import React, { useState } from "react";
import "./App.css";

const moviesList = [
  { id: 1, title: "Inception" },
  { id: 2, title: "Interstellar" },
  { id: 3, title: "The Dark Knight" },
];

function App() {
  const [ratings, setRatings] = useState({});

  const handleRating = (movieId, star) => {
    setRatings({ ...ratings, [movieId]: star });
  };

  return (
    <div className="app">
      <h1>🎬 Movie Rating App</h1>

      {moviesList.map((movie) => (
        <div key={movie.id} className="movie-card">
          <h2>{movie.title}</h2>

          {/* Stars */}
          <div className="stars">
            {[1, 2, 3, 4, 5].map((star) => (
              <span
                key={star}
                className={star <= (ratings[movie.id] || 0) ? "filled" : ""}
                onClick={() => handleRating(movie.id, star)}
              >
                ★
              </span>
            ))}
          </div>

          <p>Your Rating: {ratings[movie.id] || "Not Rated"}</p>
        </div>
      ))}
    </div>
  );
}

export default App;
