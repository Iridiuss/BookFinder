import React from "react";

const BookCard = ({ book, onClick }) => {
  const { title, authors, imageLinks } = book.volumeInfo;

  const cardStyle = {
    backgroundColor: "white",
    borderRadius: "12px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
    cursor: "pointer",
    transition: "all 0.2s ease-in-out",
    padding: "12px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  };

  const cardHoverStyle = {
    ...cardStyle,
    boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
    transform: "scale(1.02)",
  };

  const [hover, setHover] = React.useState(false);

  return (
    <div
      style={hover ? cardHoverStyle : cardStyle}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onClick={() => onClick(book)}
    >
      <img
        src={imageLinks?.thumbnail || "https://via.placeholder.com/150"}
        alt={title}
        style={{
          width: "100%",
          height: "220px",
          objectFit: "cover",
          borderRadius: "8px",
        }}
        loading="lazy"
      />
      <h3
        style={{
          fontSize: "1rem",
          fontWeight: "600",
          marginTop: "10px",
          textAlign: "center",
          overflow: "hidden",
          textOverflow: "ellipsis",
          whiteSpace: "nowrap",
          width: "100%",
        }}
      >
        {title}
      </h3>
      <p
        style={{
          fontSize: "0.9rem",
          color: "#555",
          textAlign: "center",
          overflow: "hidden",
          textOverflow: "ellipsis",
          whiteSpace: "nowrap",
          width: "100%",
        }}
      >
        {authors ? authors.join(", ") : "Unknown Author"}
      </p>
    </div>
  );
};

export default BookCard;
