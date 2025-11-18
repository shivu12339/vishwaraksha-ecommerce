// src/context/AuthContext.jsx
import React, { createContext, useState, useEffect } from 'react';
import { authService } from '../services/authService';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // ============================================
  // Load User From LocalStorage on App Start
  // ============================================
  useEffect(() => {
    const currentUser = authService.getCurrentUser();
    const authenticated = authService.isAuthenticated();

    if (authenticated && currentUser) {
      setUser(currentUser);
      setIsAuthenticated(true);
    } else {
      setUser(null);
      setIsAuthenticated(false);
    }

    setLoading(false);
  }, []);

  // ============================================
  // REGISTER USER
  // ============================================
  const registerUser = async (userData) => {
    try {
      const response = await authService.register(userData);

      // Save user
      setUser(response.user);
      setIsAuthenticated(true);

      toast.success("Registration successful!");

      // Redirect based on role
      navigate(response.user.role === "ADMIN" ? "/admin" : "/");

      return response;
    } catch (error) {
      toast.error(error.message || "Registration failed");
      throw error;
    }
  };

  // ============================================
  // SEND OTP
  // ============================================
  const loginUser = async (phone) => {
    try {
      const response = await authService.sendOTP(phone);
      toast.success("OTP sent successfully!");
      return response;
    } catch (error) {
      toast.error(error.message || "Failed to send OTP");
      throw error;
    }
  };

  // ============================================
  // VERIFY OTP (USER LOGIN)
  // ============================================
  const verifyUserOTP = async (phone, otp) => {
    try {
      const response = await authService.verifyOTP(phone, otp);

      // Set user
      setUser(response.user);
      setIsAuthenticated(true);

      toast.success("Login successful!");
      navigate("/");

      return response;
    } catch (error) {
      toast.error(error.message || "OTP verification failed");
      throw error;
    }
  };

  // ============================================
  // ADMIN LOGIN
  // ============================================
  const loginAdmin = async (email, password) => {
    try {
      const response = await authService.adminLogin(email, password);

      setUser(response.user);
      setIsAuthenticated(true);

      toast.success("Admin login successful!");
      navigate("/admin");

      return response;
    } catch (error) {
      toast.error(error.message || "Admin login failed");
      throw error;
    }
  };

  // ============================================
  // LOGOUT
  // ============================================
  const logout = () => {
    authService.logout(); // Removes token + user from storage

    setUser(null);
    setIsAuthenticated(false);

    toast.success("Logged out successfully");

    navigate("/login");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated,
        registerUser,
        loginUser,
        verifyUserOTP,
        loginAdmin,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
