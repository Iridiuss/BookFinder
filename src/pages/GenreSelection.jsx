import React, { useState } from "react";
import GenreSelector from "../components/GenreSelector";
import { useNavigate } from "react-router-dom";

const GenreSelection = () => {
  const [selectedGenres, setSelectedGenres] = useState([]);
  const navigate = useNavigate();

  const handleContinue = () => {
    localStorage.setItem("userGenres", JSON.stringify(selectedGenres));
    navigate("/home");
  };

  const styles = {
    container: {
      minHeight: "100vh",
      backgroundColor: "#f9fafb",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      padding: "40px 0",
      fontFamily: "Inter, sans-serif",
    },
    heading: {
      fontSize: "2rem",
      fontWeight: "bold",
      marginBottom: "24px",
      color: "#1f2937",
    },
    genreContainer: {
      width: "90%",
      maxWidth: "720px",
    },
    button: (isActive) => ({
      marginTop: "40px",
      padding: "12px 24px",
      borderRadius: "8px",
      fontWeight: "600",
      color: "white",
      backgroundColor: isActive ? "#2563eb" : "#9ca3af",
      cursor: isActive ? "pointer" : "not-allowed",
      transition: "background-color 0.3s ease",
      border: "none",
    }),
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Choose Your Favorite Genres 🎯</h2>
      <div style={styles.genreContainer}>
        <GenreSelector
          selectedGenres={selectedGenres}
          setSelectedGenres={setSelectedGenres}
        />
      </div>
      <button
        onClick={handleContinue}
        disabled={selectedGenres.length === 0}
        style={styles.button(selectedGenres.length > 0)}
      >
        Continue
      </button>
    </div>
  );
};

export default GenreSelection;
