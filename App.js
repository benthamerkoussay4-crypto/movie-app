import React, { useState, useEffect } from "react";
import MovieList from "./MovieList";
import Filter from "./Filter";

function App() {
  // ✅ useState for movies
  const [movies, setMovies] = useState([
    {
      title: "Breaking Bad",
      description: "A chemistry teacher becomes a drug kingpin.",
      posterURL: "https://m.media-amazon.com/images/I/81p+xe8cbnL._AC_SY679_.jpg",
      rating: 5
    },
    {
      title: "Game of Thrones",
      description: "Fantasy drama series.",
      posterURL: "https://m.media-amazon.com/images/I/91dSMhdIzTL._AC_SY679_.jpg",
      rating: 4
    }
  ]);

  const [titleFilter, setTitleFilter] = useState("");
  const [rateFilter, setRateFilter] = useState(0);

  const [newMovie, setNewMovie] = useState({
    title: "",
    description: "",
    posterURL: "",
    rating: 0
  });

  // ✅ useEffect example
  useEffect(() => {
    console.log("Movies updated!");
  }, [movies]);

  const addMovie = () => {
    setMovies([...movies, newMovie]);
  };

  const filteredMovies = movies.filter(
    (movie) =>
      movie.title.toLowerCase().includes(titleFilter.toLowerCase()) &&
      movie.rating >= rateFilter
  );

  return (
    <div style={{ textAlign: "center" }}>
      <h1>Koussay Movie App 🎬</h1>

      <Filter setTitleFilter={setTitleFilter} setRateFilter={setRateFilter} />

      <h2>Add New Movie</h2>

      <input
        type="text"
        placeholder="Title"
        onChange={(e) => setNewMovie({ ...newMovie, title: e.target.value })}
      />

      <input
        type="text"
        placeholder="Description"
        onChange={(e) =>
          setNewMovie({ ...newMovie, description: e.target.value })
        }
      />

      <input
        type="text"
        placeholder="Poster URL"
        onChange={(e) =>
          setNewMovie({ ...newMovie, posterURL: e.target.value })
        }
      />

      <input
        type="number"
        placeholder="Rating"
        onChange={(e) =>
          setNewMovie({ ...newMovie, rating: Number(e.target.value) })
        }
      />

      <button onClick={addMovie}>Add Movie</button>

      <MovieList movies={filteredMovies} />
    </div>
  );
}

export default App;