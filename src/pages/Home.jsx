import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import BookCard from "../components/BookCard";
import axios from "axios";

const Home = () => {
  const [books, setBooks] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [selectedBook, setSelectedBook] = useState(null);

  const genres = JSON.parse(localStorage.getItem("userGenres")) || [];

  const fetchBooks = async (query) => {
    setLoading(true);
    try {
      const res = await axios.get(
        `https://www.googleapis.com/books/v1/volumes?q=${query}&maxResults=20`
      );
      setBooks(res.data.items || []);
    } catch (err) {
      console.error("Error fetching books", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (genres.length) fetchBooks(genres.join("+"));
  }, []);

  const handleSearch = () => {
    if (searchQuery.trim()) fetchBooks(searchQuery);
  };

  const styles = {
    container: {
      minHeight: "100vh",
      backgroundColor: "#f3f4f6",
      fontFamily: "Inter, sans-serif",
    },
    content: {
      padding: "24px",
    },
    searchBox: {
      display: "flex",
      justifyContent: "center",
      gap: "12px",
      marginBottom: "24px",
    },
    input: {
      border: "1px solid #d1d5db",
      borderRadius: "8px",
      padding: "10px 16px",
      width: "320px",
      outline: "none",
      fontSize: "14px",
    },
    searchButton: {
      backgroundColor: "#2563eb",
      color: "white",
      padding: "10px 16px",
      borderRadius: "8px",
      fontWeight: 600,
      cursor: "pointer",
      border: "none",
      transition: "background-color 0.3s",
    },
    loading: {
      textAlign: "center",
      color: "#4b5563",
      marginTop: "40px",
    },
    grid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))",
      gap: "16px",
    },
    modalOverlay: {
      position: "fixed",
      inset: 0,
      backgroundColor: "rgba(0,0,0,0.5)",
      display: "flex",
      justifyContent: "center",
    alignItems: "flex-start", // 👈 shift modal downward
    paddingTop: "80px",       // 👈 space below navbar
    },
    modalContent: {
      backgroundColor: "white",
      borderRadius: "12px",
      padding: "24px",
      width: "85%",            // 🔹 smaller width
    maxWidth: "320px",       // 🔹 modal is narrower now
      boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
      overflowY: "auto",
  maxHeight: "80vh",
  scrollbarWidth: "thin",
    },
    bookImage: {
      width: "160px",
      height: "240px",
      borderRadius: "8px",
      display: "block",
      margin: "0 auto 16px",
    },
    bookTitle: {
      fontSize: "20px",
      fontWeight: "bold",
      textAlign: "center",
      marginBottom: "8px",
    },
    authorText: {
      color: "#4b5563",
      textAlign: "center",
      marginBottom: "12px",
    },
    description: {
      fontSize: "14px",
      color: "#374151",
      lineHeight: "1.5",
      maxHeight: "300px",
      overflowY: "auto",
    },
    closeButton: {
      marginTop: "16px",
      backgroundColor: "#2563eb",
      color: "white",
      padding: "10px 16px",
      borderRadius: "8px",
      width: "100%",
      border: "none",
      fontWeight: 600,
      cursor: "pointer",
    },
  };

  return (
    <div style={styles.container}>
      <Navbar />
      <div style={styles.content}>
        {/* Search Bar */}
        <div style={styles.searchBox}>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search for a book..."
            style={styles.input}
          />
          <button onClick={handleSearch} style={styles.searchButton}>
            Search
          </button>
        </div>

        {/* Book Grid */}
        {loading ? (
          <div style={styles.loading}>Loading books...</div>
        ) : (
          <div style={styles.grid}>
            {books.map((book) => (
              <BookCard key={book.id} book={book} onClick={setSelectedBook} />
            ))}
          </div>
        )}
      </div>

      {/* Modal */}
      {selectedBook && (
        <div
          style={styles.modalOverlay}
          onClick={() => setSelectedBook(null)}
        >
          <div
            style={styles.modalContent}
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={
                selectedBook.volumeInfo.imageLinks?.thumbnail ||
                "https://via.placeholder.com/150"
              }
              alt={selectedBook.volumeInfo.title}
              style={styles.bookImage}
            />
            <h2 style={styles.bookTitle}>
              {selectedBook.volumeInfo.title}
            </h2>
            <p style={styles.authorText}>
              {selectedBook.volumeInfo.authors?.join(", ") || "Unknown Author"}
            </p>
            <p style={styles.description}>
              {selectedBook.volumeInfo.description?.slice(0, 500) ||
                "No summary available."}
            </p>
            <button
              style={styles.closeButton}
              onClick={() => setSelectedBook(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;
