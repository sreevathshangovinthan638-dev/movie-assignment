import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [movies, setMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);

  useEffect(() => {
    fetch("/api/movies")
      .then((res) => res.json())
      .then((data) => setMovies(data))
      .catch((err) => console.log(err));
  }, []);

  const showMovie = (id) => {
    fetch(`/api/movies/${id}`)
      .then((res) => res.json())
      .then((data) => setSelectedMovie(data))
      .catch((err) => console.log(err));
  };

  if (selectedMovie) {
    return (
      <div className="container">
        <button
          onClick={() => setSelectedMovie(null)}
        >
          Back
        </button>

        <h1>{selectedMovie.title}</h1>

        <p>
          <b>Tagline:</b> {selectedMovie.tagline}
        </p>

        <p>
          <b>Release Date:</b>{" "}
          {new Date(
            selectedMovie.release_date
          ).toLocaleDateString()}
        </p>

        <p>
          <b>Runtime:</b>{" "}
          {selectedMovie.runtime} minutes
        </p>

        <p>
          <b>Vote Average:</b>{" "}
          {selectedMovie.vote_average}/10
        </p>

        <p>
          <b>Overview:</b>{" "}
          {selectedMovie.overview}
        </p>
      </div>
    );
  }

  return (
    <div className="container">
      <h1>Movies List</h1>

      <div className="grid">
        {movies.map((movie) => (
          <div
            className="card"
            key={movie.id}
            onClick={() => showMovie(movie.id)}
          >
            <h3>{movie.title}</h3>

            <p>{movie.tagline}</p>

            <p>
              ⭐ {movie.vote_average}/10
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;