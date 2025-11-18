import api from '../api/axiosConfig';

class UserService {
  async getUserProfile() {
    try {
      const response = await api.get('/user/profile');
      return response.data;
    } catch (error) {
      console.error('Error fetching user profile:', error);
      throw new Error(error.response?.data?.message || 'Failed to fetch user profile');
    }
  }

  async updateProfile(profileData) {
    try {
      const response = await api.put('/user/profile', profileData);
      return response.data;
    } catch (error) {
      console.error('Error updating profile:', error);
      throw new Error(error.response?.data?.message || 'Failed to update profile');
    }
  }

  async getUserOrderStats() {
    try {
      const response = await api.get('/user/order-stats');
      return response.data;
    } catch (error) {
      console.error('Error fetching order stats:', error);
      throw new Error(error.response?.data?.message || 'Failed to fetch order stats');
    }
  }

  async changePassword(passwordData) {
    try {
      const response = await api.put('/user/change-password', passwordData);
      return response.data;
    } catch (error) {
      console.error('Error changing password:', error);
      throw new Error(error.response?.data?.message || 'Failed to change password');
    }
  }

  async deleteAccount() {
    try {
      const response = await api.delete('/user/account');
      return response.data;
    } catch (error) {
      console.error('Error deleting account:', error);
      throw new Error(error.response?.data?.message || 'Failed to delete account');
    }
  }
}

export const userService = new UserService();
