// authApi.js
import axiosInstance from './axiosConfig';

export const authApi = {
  // ==========================
  // CUSTOMER OTP LOGIN
  // ==========================
  sendOTP: async (phone) => {
    try {
      const response = await axiosInstance.post('/auth/send-otp', { phone });
      const data = response.data;

      if (!data || !data.success) {
        throw new Error(data?.message || 'Failed to send OTP');
      }

      return data; // { success: true, message: 'OTP sent' }
    } catch (error) {
      console.error('Error sending OTP:', error);
      throw new Error(error.response?.data?.message || error.message || 'Failed to send OTP');
    }
  },

  verifyOTP: async (phone, otp) => {
    try {
      const response = await axiosInstance.post('/auth/verify-otp', { phone, otp });
      let data = response.data;

      // Handle nested data if backend wraps response
      if (data.data) data = data.data;

      if (!data || !data.token || !data.user) {
        throw new Error(data?.message || 'Invalid OTP or server did not return token/user');
      }

      return data; // { token, user }
    } catch (error) {
      console.error('Error verifying OTP:', error.response?.data || error.message);
      throw new Error(error.response?.data?.message || error.message || 'Invalid OTP');
    }
  },

  // ==========================
  // REGISTER USER
  // ==========================
  register: async (userData) => {
    try {
      const response = await axiosInstance.post('/auth/register', userData);
      let data = response.data;

      if (data.data) data = data.data; // handle nested response

      if (!data || !data.token || !data.user) {
        throw new Error(data?.message || 'Server did not return token or user');
      }

      return data;
    } catch (error) {
      console.error('Error registering user:', error.response?.data || error.message);
      throw new Error(error.response?.data?.message || error.message || 'Registration failed');
    }
  },

  // ==========================
  // ADMIN LOGIN
  // ==========================
  adminLogin: async (email, password) => {
    try {
      const response = await axiosInstance.post('/auth/admin-login', { email, password });
      let data = response.data;

      if (data.data) data = data.data;

      if (!data || !data.token || !data.user) {
        throw new Error(data?.message || 'Server did not return token or user');
      }

      return data;
    } catch (error) {
      console.error('Error admin login:', error.response?.data || error.message);
      throw new Error(error.response?.data?.message || error.message || 'Admin login failed');
    }
  },

  // ==========================
  // LOGOUT
  // ==========================
  logout: () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
  },

  // ==========================
  // CURRENT USER
  // ==========================
  getCurrentUser: () => {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  },

  // ==========================
  // IS AUTHENTICATED
  // ==========================
  isAuthenticated: () => !!localStorage.getItem('authToken'),
};
