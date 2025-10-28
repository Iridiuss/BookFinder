import React, { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Login() {
  // Access auth API from context and current user state
  const { loginWithGoogle, user } = useContext(AuthContext);
  const navigate = useNavigate();

  // If the user is already logged in, send them to genre selection
  React.useEffect(() => {
    if (user) {
      navigate("/genres");
    }
  }, [user, navigate]);

  // Trigger Google OAuth sign-in via Firebase
  const handleGoogleLogin = async () => {
    try {
      await loginWithGoogle();
      // Navigation will happen via useEffect when user state updates
    } catch (error) {
      console.error("Login error:", error);
      alert("Failed to sign in. Please try again.");
    }
  };

  return (
    <div
      style={{
        // Center the login content and provide a subtle gradient backdrop
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #f0f4f8, #d9e4f5)",
        textAlign: "center",
      }}
    >
      <h1 style={{ fontSize: "2rem", marginBottom: "1rem" }}>📚 Welcome to BookFinder</h1>
      <p style={{ marginBottom: "2rem", color: "#555" }}>
        Find your next favorite book.
      </p>
      <button
        onClick={handleGoogleLogin}
        style={{
          // Prominent Google sign-in button
          background: "#0b043b",
          color: "white",
          border: "none",
          borderRadius: "8px",
          padding: "12px 24px",
          fontSize: "1rem",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          gap: "10px",
        }}
      >
        <img
          src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
          alt="Google Logo"
          style={{ width: "20px", height: "20px" }}
        />
        Continue with Google
      </button>
    </div>
  );
}
