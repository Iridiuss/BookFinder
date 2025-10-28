import React from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "12px 24px",
        background: "#fff",
        boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
        position: "sticky",
        top: 0,
        zIndex: 100,
      }}
    >
      <div
        onClick={() => navigate("/home")}
        style={{
          fontSize: "1.5rem",
          fontWeight: "700",
          color: "#007bff",
          cursor: "pointer",
        }}
      >
        BookFinder
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
        {/* <button
          onClick={() => navigate("/liked")}
          style={{
            background: "none",
            border: "none",
            fontSize: "1rem",
            color: "#555",
            cursor: "pointer",
            transition: "color 0.2s ease",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = "#007bff")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "#555")}
        >
          Liked Books
        </button> */}

        {user && (
          <img
            src={user.photoURL}
            alt="Profile"
            onClick={logout}
            title="Logout"
            style={{
              width: "38px",
              height: "38px",
              borderRadius: "50%",
              border: "2px solid #ddd",
              cursor: "pointer",
              transition: "transform 0.2s ease",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
          />
        )}
      </div>
    </nav>
  );
}
