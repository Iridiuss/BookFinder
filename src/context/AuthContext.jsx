import React, { createContext, useContext, useEffect, useState } from "react";
import { GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged } from "firebase/auth";
import { auth } from "../firebase"; // Firebase client initialized in src/firebase.js

// React context for sharing auth state and actions across the app
export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  // `user` holds the currently signed-in Firebase user (or null)
  const [user, setUser] = useState(null);
  // `loading` is true until we resolve the initial auth state
  const [loading, setLoading] = useState(true);

  // Subscribe to auth state changes once on mount
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
    });
    // Clean up listener on unmount
    return () => unsubscribe();
  }, []);

  // Sign in with Google via a popup
  const loginWithGoogle = async () => {
    const provider = new GoogleAuthProvider();
    await signInWithPopup(auth, provider);
  };

  // Sign out the current user
  const logout = async () => {
    await signOut(auth);
  };

  return (
    <AuthContext.Provider value={{ user, loginWithGoogle, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

// Convenience hook for consuming the auth context
export const useAuth = () => useContext(AuthContext);
