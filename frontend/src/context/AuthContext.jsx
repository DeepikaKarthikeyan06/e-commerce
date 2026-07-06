import React, { createContext, useState, useEffect, useContext } from 'react';
import axios from 'axios';

const AuthContext = createContext();

const API_BASE = 'http://localhost:5000/api';

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Initialize Auth
  useEffect(() => {
    const initializeAuth = async () => {
      const token = localStorage.getItem('glowcart_token');
      if (token) {
        // Set Axios header
        axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        try {
          const response = await axios.get(`${API_BASE}/auth/profile`);
          if (response.data.success) {
            setUser(response.data.user);
          } else {
            // Token invalid
            logout();
          }
        } catch (err) {
          console.error('Error fetching profile:', err);
          logout();
        }
      }
      setLoading(false);
    };

    initializeAuth();
  }, []);

  // Register
  const register = async (name, email, password) => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.post(`${API_BASE}/auth/register`, { name, email, password });
      if (response.data.success) {
        const { token, ...userData } = response.data;
        // The register controller returns token directly along with name, email, role, etc.
        const userObj = {
          _id: userData._id,
          name: userData.name,
          email: userData.email,
          role: userData.role
        };
        localStorage.setItem('glowcart_token', token);
        axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        setUser(userObj);
        return { success: true };
      }
    } catch (err) {
      const errMsg = err.response?.data?.message || 'Registration failed';
      setError(errMsg);
      setLoading(false);
      return { success: false, message: errMsg };
    }
  };

  // Login
  const login = async (email, password) => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.post(`${API_BASE}/auth/login`, { email, password });
      if (response.data.success) {
        const { token, ...userData } = response.data;
        const userObj = {
          _id: userData._id,
          name: userData.name,
          email: userData.email,
          role: userData.role
        };
        localStorage.setItem('glowcart_token', token);
        axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        setUser(userObj);
        return { success: true };
      }
    } catch (err) {
      const errMsg = err.response?.data?.message || 'Login failed';
      setError(errMsg);
      setLoading(false);
      return { success: false, message: errMsg };
    }
  };

  // Logout
  const logout = () => {
    localStorage.removeItem('glowcart_token');
    delete axios.defaults.headers.common['Authorization'];
    setUser(null);
    setLoading(false);
  };

  // Update profile
  const updateProfile = async (profileData) => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.put(`${API_BASE}/auth/profile`, profileData);
      if (response.data.success) {
        const { token, ...userData } = response.data;
        const updatedUser = {
          _id: userData._id,
          name: userData.name,
          email: userData.email,
          role: userData.role,
          shippingAddress: userData.shippingAddress,
          contactDetails: userData.contactDetails,
        };
        if (token) {
          localStorage.setItem('glowcart_token', token);
          axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        }
        setUser(updatedUser);
        setLoading(false);
        return { success: true };
      }
    } catch (err) {
      const errMsg = err.response?.data?.message || 'Profile update failed';
      setError(errMsg);
      setLoading(false);
      return { success: false, message: errMsg };
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        error,
        register,
        login,
        logout,
        updateProfile,
        API_BASE,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
