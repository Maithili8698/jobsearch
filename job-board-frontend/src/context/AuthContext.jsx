import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(() => {
    const savedUser = localStorage.getItem('job-board-user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('job-board-user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('job-board-user');
    }
  }, [currentUser]);

  const login = (userData) => {
    setCurrentUser(userData);
  };

  const logout = () => {
    setCurrentUser(null);
  };

  // NEW function to update user details
  const updateUser = (updatedData) => {
    setCurrentUser(prevUser => ({
      ...prevUser,
      ...updatedData
    }));
  };

  const value = {
    currentUser,
    login,
    logout,
    updateUser, 
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};