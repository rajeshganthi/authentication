import React, { createContext, useState, useEffect } from 'react';
import api, { setLogoutHandler } from '../services/api';

export const AuthContext = createContext(null);

// Configuration for token persistence ('local' or 'session')
const PERSISTENCE_TYPE = 'local'; // Change to 'session' to use sessionStorage

const getStorage = () => {
  return PERSISTENCE_TYPE === 'session' ? sessionStorage : localStorage;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  // Initialize Auth state from storage on mount
  useEffect(() => {
    const initializeAuth = async () => {
      const storage = getStorage();
      const storedToken = storage.getItem('token');
      const storedUser = storage.getItem('user');

      if (storedToken && storedUser) {
        setToken(storedToken);
        setUser(JSON.parse(storedUser));
        
        // Verify token with backend profile API
        try {
          const response = await api.get('/api/users/profile', {
            headers: {
              Authorization: `Bearer ${storedToken}`
            }
          });
          setUser(response.data);
          storage.setItem('user', JSON.stringify(response.data));
        } catch (error) {
          console.error("Token verification failed:", error);
          handleLogout();
        }
      }
      setLoading(false);
    };

    initializeAuth();
  }, []);

  const handleLogout = () => {
    const storage = getStorage();
    storage.removeItem('token');
    storage.removeItem('user');
    setToken(null);
    setUser(null);
  };

  // Register the logout handler in the api interceptor
  useEffect(() => {
    setLogoutHandler(handleLogout);
  }, []);

  const login = (jwtToken, userData) => {
    const storage = getStorage();
    storage.setItem('token', jwtToken);
    storage.setItem('user', JSON.stringify(userData));
    setToken(jwtToken);
    setUser(userData);
  };

  const logout = () => {
    handleLogout();
  };

  const isAuthenticated = !!token;

  return (
    <AuthContext.Provider value={{ user, token, login, logout, loading, isAuthenticated, persistenceType: PERSISTENCE_TYPE }}>
      {children}
    </AuthContext.Provider>
  );
};
