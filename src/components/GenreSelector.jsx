import React from "react";

const genres = [
  "Fiction", "Romance", "Fantasy", "Mystery",
  "Science Fiction", "Biography", "Thriller",
  "History", "Self Help", "Poetry"
];

export default function GenreSelector({ selectedGenres, setSelectedGenres }) {
  const toggleGenre = (genre) => {
    if (selectedGenres.includes(genre)) {
      setSelectedGenres(selectedGenres.filter((g) => g !== genre));
    } else {
      setSelectedGenres([...selectedGenres, genre]);
    }
  };

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))",
        gap: "12px",
        marginTop: "20px",
      }}
    >
      {genres.map((genre) => {
        const isSelected = selectedGenres.includes(genre);
        return (
          <button
            key={genre}
            onClick={() => toggleGenre(genre)}
            style={{
              padding: "10px 16px",
              borderRadius: "20px",
              border: isSelected ? "1px solid #007bff" : "1px solid #ccc",
              background: isSelected ? "#007bff" : "#fff",
              color: isSelected ? "#fff" : "#333",
              cursor: "pointer",
              fontWeight: "500",
              boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
              transition: "all 0.2s ease",
            }}
            onMouseEnter={(e) => {
              if (!isSelected) e.currentTarget.style.background = "#f0f8ff";
            }}
            onMouseLeave={(e) => {
              if (!isSelected) e.currentTarget.style.background = "#fff";
            }}
          >
            {genre}
          </button>
        );
      })}
    </div>
  );
}
