import React, { useEffect, useState } from 'react';
import './App.css';

function MovieList({ onSelect }) {
  const [movies, setMovies] = useState([]);
  useEffect(() => {
    fetch('/api/movies').then(r => r.json()).then(setMovies);
  }, []);
  return (
    <div>
      <h1>Movies</h1>
      <div className="grid">
        {movies.map(m => (
          <div key={m.id} className="card" onClick={() => onSelect(m.id)}>
            <h3>{m.title}</h3>
            <p>{m.tagline}</p>
            <p>⭐ {m.vote_average} / 10</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function MovieDetail({ id, onBack }) {
  const [movie, setMovie] = useState(null);
  useEffect(() => {
    fetch(`/api/movies/${id}`).then(r => r.json()).then(setMovie);
  }, [id]);
  if (!movie) return <p>Loading...</p>;
  return (
    <div className="detail">
      <button onClick={onBack}>← Back to Movies</button>
      <h1>{movie.title}</h1>
      <p><b>Tagline:</b> {movie.tagline}</p>
      <p><b>Rating:</b> {movie.vote_average} / 10</p>
      <p><b>Release Date:</b> {new Date(movie.release_date).toLocaleDateString()}</p>
      <p><b>Runtime:</b> {movie.runtime} minutes</p>
      <p><b>Overview:</b> {movie.overview}</p>
    </div>
  );
}

export default function App() {
  const [selectedId, setSelectedId] = useState(null);
  return selectedId
    ? <MovieDetail id={selectedId} onBack={() => setSelectedId(null)} />
    : <MovieList onSelect={setSelectedId} />;
}