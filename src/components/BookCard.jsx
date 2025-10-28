import React, { useState } from "react";

// Compact card used in the grid to display a book summary
const BookCard = ({ book, onClick }) => {
  const { title, author, coverUrl } = book;
  const hasImage = Boolean(coverUrl);
  const [imageLoaded, setImageLoaded] = useState(false);

  const styles = {
    card: {
      backgroundColor: "white",
      borderRadius: "10px",
      padding: "12px",
      boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
      cursor: "pointer",
      transition: "transform 0.2s ease, box-shadow 0.2s ease",
      textAlign: "center",
    },
    image: {
      width: "100%",
      height: "200px",
      objectFit: "cover",
      borderRadius: "8px",
      marginBottom: "10px",
    },
    imageShimmer: {
      width: "100%",
      height: "200px",
      borderRadius: "8px",
      marginBottom: "10px",
      background: "linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)",
      backgroundSize: "200% 100%",
      animation: "shimmer 1.5s infinite",
    },
    title: {
      fontWeight: "600",
      fontSize: "14px",
      color: hasImage ? "#1f2937" : "#000",
      marginBottom: "4px",
      // Limit title to 2 lines with ellipsis
      overflow: "hidden",
      textOverflow: "ellipsis",
      display: "-webkit-box",
      WebkitLineClamp: 2,
      WebkitBoxOrient: "vertical",
    },
    author: {
      fontSize: "12px",
      color: "#6b7280",
    },
  };

  return (
    <div
      style={styles.card}
      onClick={() => onClick(book)}
      onMouseEnter={(e) =>
        (e.currentTarget.style.transform = "scale(1.03)")
      }
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "scale(1)";
      }}
    >
      {hasImage ? (
        <>
          {!imageLoaded && <div style={styles.imageShimmer}></div>}
          <img
            src={coverUrl}
            alt={title}
            style={{ ...styles.image, display: imageLoaded ? "block" : "none" }}
            onLoad={() => setImageLoaded(true)}
            onError={(e) => {
              setImageLoaded(false);
              e.currentTarget.style.display = "none";
            }}
          />
        </>
      ) : (
        <div style={styles.imageShimmer}></div>
      )}
      <div style={styles.title}>{title}</div>
      <div style={styles.author}>{author}</div>
    </div>
  );
};

export default BookCard;