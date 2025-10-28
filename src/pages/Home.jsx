import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import BookCard from "../components/BookCard";
import axios from "axios";

// Home page: shows a grid of books based on user's selected genres or search input
const Home = () => {
  // Local UI state
  const [books, setBooks] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [selectedBook, setSelectedBook] = useState(null);

  // Genres are chosen on the genre selection page and stored persistently
  const genres = JSON.parse(localStorage.getItem("userGenres")) || [];

  // Fetches books from Open Library, maps minimal data, then enriches with descriptions
  const fetchBooks = async (query) => {
    setLoading(true);
    try {
      const res = await axios.get(
        `https://openlibrary.org/search.json?title=${encodeURIComponent(query)}&limit=20`
      );

      const mappedBooks = res.data.docs.map((book) => ({
        key: book.key,
        title: book.title || "Untitled",
        author:
          book.author_name && book.author_name.length > 0
            ? book.author_name[0]
            : "Unknown Author",
        coverId: book.cover_i,
        coverUrl: book.cover_i
          ? `https://covers.openlibrary.org/b/id/${book.cover_i}-L.jpg`
          : "https://via.placeholder.com/150",
        description:
          book.first_sentence && typeof book.first_sentence === "object"
            ? book.first_sentence.value
            : book.first_sentence ||
              (book.subtitle ? book.subtitle : "No summary available."),
      }));

      // Fetch detailed summaries 
      const withSummaries = await Promise.all(
        mappedBooks.map(async (b) => {
          try {
            const details = await axios.get(`https://openlibrary.org${b.key}.json`);
            if (details.data.description) {
              const desc =
                typeof details.data.description === "object"
                  ? details.data.description.value
                  : details.data.description;
              return { ...b, description: desc };
            }
          } catch (err) {
            // ignore
          }
          return b;
        })
      );

      setBooks(withSummaries);
    } catch (err) {
      console.error("Error fetching books", err);
    } finally {
      setLoading(false);
    }
  };

  // On mount: if user has genres, auto-search using them
  useEffect(() => {
    if (genres.length) fetchBooks(genres.join(" "));
  }, []);

  // Handle manual search from the input
  const handleSearch = () => {
    if (searchQuery.trim()) fetchBooks(searchQuery);
  };

  // Inline styles for quick iteration; could be extracted later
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
      color: "#111827",
      backgroundColor: "white",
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
      alignItems: "flex-start",
      paddingTop: "80px",
    },
    modalContent: {
      backgroundColor: "white",
      borderRadius: "12px",
      padding: "24px",
      width: "85%",
      maxWidth: "320px",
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
      objectFit: "cover",
    },
    shimmer: {
      width: "160px",
      height: "240px",
      borderRadius: "8px",
      background:
        "linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)",
      backgroundSize: "200% 100%",
      animation: "shimmer 1.5s infinite",
      margin: "0 auto 16px",
    },
    bookTitle: {
      fontSize: "20px",
      fontWeight: "bold",
      textAlign: "center",
      marginBottom: "8px",
      // Limit title to 2 lines with ellipsis
      overflow: "hidden",
      textOverflow: "ellipsis",
      display: "-webkit-box",
      WebkitLineClamp: 2,
      WebkitBoxOrient: "vertical",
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
      {/* ✅ Placeholder color & shimmer keyframes */}
      <style>
        {`
          input::placeholder { color: #000; opacity: 1; }
          ::-webkit-input-placeholder { color: #000; }
          :-ms-input-placeholder { color: #000; }
          ::-ms-input-placeholder { color: #000; }
          @keyframes shimmer {
            0% { background-position: -200% 0; }
            100% { background-position: 200% 0; }
          }
        `}
      </style>

      <Navbar />
      <div style={styles.content}>
        {/* Search Bar */}
        <div style={styles.searchBox}>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search for a book..."
            className="search-input"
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
              <BookCard key={book.key} book={book} onClick={setSelectedBook} />
            ))}
          </div>
        )}
      </div>

      {/* Modal: shows selected book details */}
      {selectedBook && (
        <div style={styles.modalOverlay} onClick={() => setSelectedBook(null)}>
          <div style={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            {selectedBook.coverId ? (
              <img
                src={selectedBook.coverUrl}
                alt={selectedBook.title}
                style={styles.bookImage}
              />
            ) : (
              <div style={styles.shimmer}></div>
            )}
            <h2 style={styles.bookTitle}>{selectedBook.title}</h2>
            <p style={styles.authorText}>{selectedBook.author}</p>
            <p style={styles.description}>
              {selectedBook.description || "No summary available."}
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
