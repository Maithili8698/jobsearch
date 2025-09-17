import React, { createContext, useState, useContext, useEffect } from 'react';

// Create a context to hold the authentication state
const AuthContext = createContext();

// Custom hook to easily access the auth context from any component
export const useAuth = () => {
  return useContext(AuthContext);
};

// The provider component that will wrap your app and manage the auth state
export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(() => {
    // We use a different key here to keep the admin login separate from the main site
    const savedUser = localStorage.getItem('job-board-admin-user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  useEffect(() => {
    // Whenever the user state changes, update localStorage
    if (currentUser) {
      localStorage.setItem('job-board-admin-user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('job-board-admin-user');
    }
  }, [currentUser]);

  const login = (userData) => {
    setCurrentUser(userData);
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const value = {
    currentUser,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};