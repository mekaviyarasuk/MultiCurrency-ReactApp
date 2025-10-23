import React, { createContext, useContext, useState, useEffect } from 'react';

// Create the authentication context
const AuthContext = createContext(null);

/**
 * A custom hook to use the AuthContext, providing an easy way
 * to access authentication state and functions from any component.
 */
export const useAuth = () => {
 // alert("useAuth called");
  return useContext(AuthContext);
};

/**
 * The provider component that manages the authentication state.
 * It persists a minimal user object (and optional token) in localStorage
 * so that the user remains logged in across reloads.
 *
 * Value shape: { user: object|null, loading: boolean, login(userData), logout() }
 */
export const AuthProvider = ({ children }) => {
  // Use a state to store the authenticated user. Null if not logged in.
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // On mount, read any persisted user from localStorage
  useEffect(() => {
    try {
      const raw = localStorage.getItem('mc_user');
      if (raw) {
        const parsed = JSON.parse(raw);
        alert("User id---> "+parsed.id);
       // alert("Already logged in as "+parsed.username);
        setUser(parsed);
      }
    } catch (e) {
      // ignore parse errors
      console.error('AuthProvider: failed to read persisted user', e);
    } finally {
      setLoading(false);
    }
  }, []);

  // login: accepts a user object (and optional token) and persists it
  const login = (userData) => {
    setUser(userData);
    alert("User id---> "+userData.id);
    try {
      localStorage.setItem('mc_user', JSON.stringify(userData));
    } catch (e) {
      console.error('AuthProvider: failed to persist user', e);
    }
  };

  // logout: clear state and storage
  const logout = () => {
   // alert("You have been logged out!");
    setUser(null);
    try {
      localStorage.removeItem('mc_user');
    } catch (e) {
      // ignore
    }
  };

  // The value provided to the context.
  const value = { user, loading, login, logout };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
