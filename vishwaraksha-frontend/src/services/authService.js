// services/authService.js
import { authApi } from '../api/authApi';

export const authService = {
  // ==========================
  // CUSTOMER OTP LOGIN
  // ==========================
  sendOTP: async (phone) => {
    try {
      const formattedPhone = phone.startsWith('+91') ? phone : '+91' + phone;
      const response = await authApi.sendOTP(formattedPhone);

      if (!response || !response.success) {
        throw new Error(response?.message || 'Failed to send OTP');
      }

      return response; // { success: true, message: 'OTP sent' }
    } catch (error) {
      console.error('[AuthService] OTP send error:', error);
      const msg = error.response?.data?.message || error.message || 'Failed to send OTP';
      throw new Error(msg);
    }
  },

  // ==========================
  // VERIFY OTP
  // ==========================
  verifyOTP: async (phone, otp) => {
    try {
      const formattedPhone = phone.startsWith('+91') ? phone : '+91' + phone;
      const response = await authApi.verifyOTP(formattedPhone, otp);

      if (!response || !response.token || !response.user) {
        throw new Error(response?.message || 'Invalid OTP. Please try again.');
      }

      // Save auth data in localStorage
      localStorage.setItem('authToken', response.token);
      localStorage.setItem('user', JSON.stringify(response.user));

      return response;
    } catch (error) {
      console.error('[AuthService] OTP verify error:', error);
      const msg = error.response?.data?.message || error.message || 'Invalid OTP. Please try again.';
      throw new Error(msg);
    }
  },

  // ==========================
  // REGISTER USER
  // ==========================
  register: async (userData) => {
    try {
      const response = await authApi.register(userData);

      if (!response || !response.token || !response.user) {
        throw new Error(response?.message || 'Invalid response from server during registration');
      }

      localStorage.setItem('authToken', response.token);
      localStorage.setItem('user', JSON.stringify(response.user));

      return response;
    } catch (error) {
      console.error('[AuthService] Registration error:', error);
      const msg = error.response?.data?.message || error.message || 'Registration failed';
      throw new Error(msg);
    }
  },

  // ==========================
  // ADMIN LOGIN (EMAIL + PASSWORD)
  // ==========================
  adminLogin: async (email, password) => {
    try {
      const response = await authApi.adminLogin(email, password);

      if (!response || !response.token || !response.user) {
        throw new Error(response?.message || 'Invalid email or password for admin login');
      }

      localStorage.setItem('authToken', response.token);
      localStorage.setItem('user', JSON.stringify(response.user));

      return response;
    } catch (error) {
      console.error('[AuthService] Admin login error:', error);
      const msg = error.response?.data?.message || error.message || 'Admin login failed';
      throw new Error(msg);
    }
  },

  // ==========================
  // LOGOUT
  // ==========================
  logout: () => {
    try {
      if (authApi.logout) authApi.logout(); // optional API call
    } catch (err) {
      console.warn('[AuthService] Logout API error:', err);
    }
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
    window.location.href = '/login';
  },

  // ==========================
  // GET CURRENT USER
  // ==========================
  getCurrentUser: () => {
    try {
      const userStr = localStorage.getItem('user');
      if (!userStr) return null;
      return JSON.parse(userStr);
    } catch (err) {
      console.error('[AuthService] Failed to parse user from localStorage', err);
      return null;
    }
  },

  // ==========================
  // IS AUTHENTICATED
  // ==========================
  isAuthenticated: () => {
    const token = localStorage.getItem('authToken');
    return !!token;
  },
};
