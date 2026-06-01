const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3001;

const filePath = path.join(__dirname, "movies_metadata.json");
const movies = JSON.parse(
  fs.readFileSync(filePath, "utf8")
);

app.get("/api/movies", (req, res) => {
  res.json(movies);
});

app.get("/api/movies/:id", (req, res) => {
  const movie = movies.find(
    (item) => String(item.id) === req.params.id
  );

  if (!movie) {
    return res.status(404).json({
      message: "Movie not found",
    });
  }

  res.json(movie);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});