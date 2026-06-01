const express = require('express');
const app = express();
const movies = require('./movies_metadata.json');

app.get('/api/movies', (req, res) => {
  res.json(movies);
});

app.get('/api/movies/:id', (req, res) => {
  const movie = movies.find(m => String(m.id) === req.params.id);
  if (!movie) return res.status(404).json({ error: 'Not found' });
  res.json(movie);
});

app.listen(3001, () => console.log('Server running on port 3001'));